import {expect} from 'chai'

import {deleteRepo, refHttpStatus, repoHttpStatus, seedBranch, seedRepo, seedTag, tagHttpStatus} from './fixtures.js'
import {createConfigDir, removeConfigDir, runCli, runCliJson} from './helpers.js'

type Tag = {name: string; target: {hash: string}}
type TagPayload = {data: Tag; error?: unknown; success: boolean}
type DeletePayload = {data: unknown; error?: unknown; success: boolean}
type ListPayload = {data: {next?: string; values: Tag[]}; success: boolean}

/** The tag the acceptance criteria name, created with no --target. */
const DEFAULT_TARGET_TAG = 'release/1.0'
/** A slash-containing source branch, seeded raw at the feature commit. */
const SOURCE_BRANCH = 'e2e-source/one'
const FROM_SOURCE_TAG = 'from/source-branch'
const FROM_SHA_TAG = 'from-sha'
/** Raw-seeded padding so the sorted pagination below spans more than one page. */
const PADDING_TAGS = ['zz-pad-one', 'zz-pad-two', 'zz-pad-three']

// The e2e runner (scripts/e2e.sh) demands credentials before mocha starts,
// but it is not itself optional: pointing mocha straight at this file with no
// credentials would otherwise fail inside credentialed setup rather than
// skip. All three variables gate the suite, setup and teardown alike.
const hasCredentials = Boolean(
  process.env.BITBUCKET_EMAIL && process.env.BITBUCKET_API_TOKEN && process.env.E2E_WORKSPACE,
)

const describeTagLifecycle = hasCredentials ? describe : describe.skip

describeTagLifecycle('e2e: tag lifecycle', () => {
  let configDir: string | undefined
  let slug: string | undefined
  let mainSha: string
  let featureSha: string

  // eslint-disable-next-line mocha/no-top-level-hooks -- conditional describe alias
  before(async () => {
    configDir = await createConfigDir()
    const seeded = await seedRepo('tag')
    slug = seeded.slug
    // Distinct tips by construction: the seeded repo carries a README commit
    // on the default branch and a second commit on e2e-feature. If these ever
    // matched, the target assertions below would prove nothing.
    mainSha = seeded.mainSha
    featureSha = seeded.featureSha
    expect(featureSha).to.not.equal(mainSha)

    await seedBranch(slug, featureSha, SOURCE_BRANCH)
    for (const name of PADDING_TAGS) {
      // eslint-disable-next-line no-await-in-loop -- sequential raw seeding keeps failure messages ordered
      await seedTag(slug, mainSha, name)
    }
  })

  // The final test deletes the repo explicitly; this guard still runs (and
  // tolerates an already-gone repo) when an earlier assertion dies first.
  // Deleting the repository removes every tag created against it, so tag
  // cleanup never depends on the CLI under test. Both teardown steps tolerate
  // a partially completed setup: the repo is deleted only if a slug was
  // assigned, and the config dir is always removed.
  // The mocha plugin cannot see through the conditional describe/describe.skip
  // alias above and misreads these hooks as top-level.
  // eslint-disable-next-line mocha/no-top-level-hooks -- conditional describe alias
  after(async () => {
    try {
      if (slug) {
        await deleteRepo(slug)
      }
    } finally {
      if (configDir) {
        await removeConfigDir(configDir)
      }
    }
  })

  it('creates a slash-named tag at the default-branch tip without --target', async () => {
    const created = await runCliJson<TagPayload>(
      ['bb', 'tag', 'create', process.env.E2E_WORKSPACE!, slug!, '--name', DEFAULT_TARGET_TAG],
      configDir!,
    )
    expect(created.success, JSON.stringify(created)).to.be.true
    expect(created.data.name).to.equal(DEFAULT_TARGET_TAG)
    expect(created.data.target.hash).to.equal(mainSha)
  })

  it('fetches the created tag back through the canonical route', async () => {
    // Raw oracle first: the ref exists and the CLI read matches it.
    expect(await tagHttpStatus(slug!, DEFAULT_TARGET_TAG)).to.equal(200)

    const payload = await runCliJson<TagPayload>(
      ['bb', 'tag', process.env.E2E_WORKSPACE!, slug!, DEFAULT_TARGET_TAG],
      configDir!,
    )
    expect(payload.success, JSON.stringify(payload)).to.be.true
    expect(payload.data.name).to.equal(DEFAULT_TARGET_TAG)
    expect(payload.data.target.hash).to.equal(mainSha)
  })

  it('creates tags from a slash-containing branch and from a raw sha', async () => {
    const fromBranch = await runCliJson<TagPayload>(
      ['bb', 'tag', 'create', process.env.E2E_WORKSPACE!, slug!, '--name', FROM_SOURCE_TAG, '--target', SOURCE_BRANCH],
      configDir!,
    )
    expect(fromBranch.success, JSON.stringify(fromBranch)).to.be.true
    expect(fromBranch.data.target.hash).to.equal(featureSha)

    const fromSha = await runCliJson<TagPayload>(
      ['bb', 'tag', 'create', process.env.E2E_WORKSPACE!, slug!, '--name', FROM_SHA_TAG, '--target', featureSha],
      configDir!,
    )
    expect(fromSha.success, JSON.stringify(fromSha)).to.be.true
    expect(fromSha.data.target.hash).to.equal(featureSha)

    // Neither targets the default commit.
    expect(fromBranch.data.target.hash).to.not.equal(mainSha)
    expect(fromSha.data.target.hash).to.not.equal(mainSha)
  })

  it('lists the tags with default flags', async () => {
    const payload = await runCliJson<ListPayload>(['bb', 'tag', 'list', process.env.E2E_WORKSPACE!, slug!], configDir!)
    expect(payload.success, JSON.stringify(payload)).to.be.true

    const names = payload.data.values.map((tag) => tag.name)
    expect(names).to.include.members([DEFAULT_TARGET_TAG, FROM_SOURCE_TAG, FROM_SHA_TAG, ...PADDING_TAGS])
  })

  it('follows next-page information through explicit numeric --page flags', async () => {
    const seen: string[] = []
    let page: number | undefined

    for (;;) {
      const args = [
        'bb',
        'tag',
        'list',
        process.env.E2E_WORKSPACE!,
        slug!,
        '--sort',
        'name',
        '--pagelen',
        '2',
      ]
      if (page !== undefined) {
        args.push('--page', String(page))
      }

      // eslint-disable-next-line no-await-in-loop -- the next page is only known from the previous response
      const payload = await runCliJson<ListPayload>(args, configDir!)
      expect(payload.success, JSON.stringify(payload)).to.be.true

      // Full pages carry exactly pagelen entries; only the last is short.
      if (payload.data.next) {
        expect(payload.data.values).to.have.lengthOf(2)
      }

      seen.push(...payload.data.values.map((tag) => tag.name))

      if (!payload.data.next) break
      page = Number(new URL(payload.data.next).searchParams.get('page'))
      expect(Number.isNaN(page), 'next link must carry a numeric page').to.be.false
    }

    // More than one page was actually traversed.
    expect(seen.length).to.be.greaterThan(2)
    expect(seen).to.include.members([DEFAULT_TARGET_TAG, FROM_SOURCE_TAG, FROM_SHA_TAG])
    // --sort name yields a stable, ascending traversal.
    // Array#toSorted needs lib es2023; this repo targets es2022 (cf. the
    // require-unicode-regexp note in CLAUDE.md), so sort a copy instead.
    // eslint-disable-next-line unicorn/no-array-sort -- no toSorted on es2022 lib
    expect(seen).to.deep.equal([...seen].sort())
  })

  it('isolates one tag with a q filter applied alongside sort', async () => {
    const payload = await runCliJson<ListPayload>(
      ['bb', 'tag', 'list', process.env.E2E_WORKSPACE!, slug!, '--q', `name ~ "${FROM_SHA_TAG}"`, '--sort', 'name'],
      configDir!,
    )
    expect(payload.success, JSON.stringify(payload)).to.be.true
    expect(payload.data.values.map((tag) => tag.name)).to.deep.equal([FROM_SHA_TAG])
  })

  it('sorts descending when --sort carries the reverse prefix', async () => {
    const payload = await runCliJson<ListPayload>(
      ['bb', 'tag', 'list', process.env.E2E_WORKSPACE!, slug!, '--sort', '-name'],
      configDir!,
    )
    expect(payload.success, JSON.stringify(payload)).to.be.true
    // Descending name order puts the lexicographically greatest padding tag first.
    // eslint-disable-next-line unicorn/no-array-sort -- no toSorted on es2022 lib
    expect(payload.data.values[0].name).to.equal([...PADDING_TAGS].sort().at(-1))
  })

  it('renders a tag as TOON text, not a second JSON document', async () => {
    const {code, stdout} = await runCli(
      ['bb', 'tag', process.env.E2E_WORKSPACE!, slug!, DEFAULT_TARGET_TAG, '--toon'],
      configDir!,
    )
    expect(code, stdout).to.equal(0)
    expect(stdout).to.contain('success: true')
    expect(stdout).to.contain(DEFAULT_TARGET_TAG)
    expect(() => JSON.parse(stdout), 'TOON output must not be a JSON document').to.throw()
  })

  it('refuses to delete without --force, and leaves the tag in place', async () => {
    const {code, stderr, stdout} = await runCli(
      ['bb', 'tag', 'delete', process.env.E2E_WORKSPACE!, slug!, DEFAULT_TARGET_TAG],
      configDir!,
    )
    expect(code, `expected nonzero exit:\n${stdout}\n${stderr}`).to.not.equal(0)
    expect(`${stdout}\n${stderr}`).to.contain('--force')

    // The refused command must not have touched the tag.
    expect(await tagHttpStatus(slug!, DEFAULT_TARGET_TAG)).to.equal(200)
  })

  it('force-deletes the tag, and reports success', async () => {
    const deleted = await runCliJson<DeletePayload>(
      ['bb', 'tag', 'delete', process.env.E2E_WORKSPACE!, slug!, DEFAULT_TARGET_TAG, '--force'],
      configDir!,
    )
    expect(deleted.success, JSON.stringify(deleted)).to.be.true
    expect(deleted.data).to.equal(true)

    // Raw oracle: the tag is gone right now.
    expect(await tagHttpStatus(slug!, DEFAULT_TARGET_TAG)).to.equal(404)
  })

  it('returns structured failures for get and force-delete of a missing tag', async () => {
    expect(await refHttpStatus(slug!, SOURCE_BRANCH)).to.equal(200)

    const read = await runCliJson<TagPayload>(
      ['bb', 'tag', process.env.E2E_WORKSPACE!, slug!, DEFAULT_TARGET_TAG],
      configDir!,
    )
    expect(read.success, JSON.stringify(read)).to.be.false
    expect(read.error).to.exist

    const deleted = await runCliJson<DeletePayload>(
      ['bb', 'tag', 'delete', process.env.E2E_WORKSPACE!, slug!, DEFAULT_TARGET_TAG, '--force'],
      configDir!,
    )
    expect(deleted.success, JSON.stringify(deleted)).to.be.false
    expect(deleted.error).to.exist

    // The repository is still healthy after the failed reads.
    expect(await repoHttpStatus(slug!)).to.equal(200)
  })

  it('deletes the fixture repository, and every tag with it', async () => {
    await deleteRepo(slug!)
    expect(await repoHttpStatus(slug!)).to.equal(404)
    expect(await tagHttpStatus(slug!, DEFAULT_TARGET_TAG)).to.equal(404)
  })
})
