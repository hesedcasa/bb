import {expect} from 'chai'
import {type SinonStub, stub} from 'sinon'

import {BitbucketApi} from '../../src/bitbucket/bitbucket-api.js'

// Tag transport tests live in their own file because the shared BitbucketApi
// suite is already at the lint max-lines limit. Same harness, same contract.
describe('BitbucketApi tags', () => {
  const config = {
    apiToken: 'test-token',
    email: 'test@example.com',
    host: 'https://bitbucket.org',
  }
  let api: BitbucketApi
  let fetchStub: SinonStub

  beforeEach(() => {
    api = new BitbucketApi(config)
    fetchStub = stub(globalThis, 'fetch')
  })

  afterEach(() => {
    fetchStub.restore()
  })

  describe('getTag', () => {
    it('calls GET /repositories/:workspace/:repoSlug/refs/tags/:name', async () => {
      fetchStub.resolves(Response.json({name: 'v1.0.0'}, {status: 200}))

      await api.getTag('ws', 'repo', 'v1.0.0')

      const [url, options] = fetchStub.firstCall.args
      expect(url).to.equal('https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags/v1.0.0')
      expect(options.method).to.equal('GET')
    })

    it('returns the tag payload unchanged, metadata fields included', async () => {
      const tag = {
        name: 'v1.0.0',
        tagger: {date: '2026-01-02T03:04:05+00:00', name: 'Release Bot', type: 'author'},
        target: {hash: 'abc123', type: 'commit'},
      }
      fetchStub.resolves(Response.json(tag, {status: 200}))

      const result = await api.getTag('ws', 'repo', 'v1.0.0')

      expect(result.success).to.be.true
      expect(result.data).to.deep.equal(tag)
    })

    it('encodes a slash in the tag name exactly once', async () => {
      fetchStub.resolves(Response.json({name: 'release/1.0'}, {status: 200}))

      await api.getTag('ws', 'repo', 'release/1.0')

      const [url] = fetchStub.firstCall.args
      expect(url).to.equal('https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags/release%2F1.0')
    })

    it('encodes spaces, percent, question mark and hash in the tag name', async () => {
      fetchStub.resolves(Response.json({}, {status: 200}))

      await api.getTag('ws', 'repo', 'v1.0 beta')
      expect(fetchStub.firstCall.args[0]).to.equal(
        'https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags/v1.0%20beta',
      )

      await api.getTag('ws', 'repo', '50%off')
      expect(fetchStub.secondCall.args[0]).to.equal(
        'https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags/50%25off',
      )

      await api.getTag('ws', 'repo', 'v1?draft')
      expect(fetchStub.thirdCall.args[0]).to.equal(
        'https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags/v1%3Fdraft',
      )

      await api.getTag('ws', 'repo', 'v#1')
      expect(fetchStub.lastCall.args[0]).to.equal(
        'https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags/v%231',
      )
    })

    it('reports failure without throwing when the tag is missing', async () => {
      fetchStub.resolves(Response.json({error: {message: 'Not found'}}, {status: 404}))

      const result = await api.getTag('ws', 'repo', 'nope')

      expect(result.success).to.be.false
      expect(result.data).to.be.undefined
      expect(result.error).to.deep.equal({error: {message: 'Not found'}})
    })

    it('reports network failures as failed results', async () => {
      fetchStub.rejects(new Error('Network timeout'))

      const result = await api.getTag('ws', 'repo', 'v1.0.0')

      expect(result.success).to.be.false
      expect(result.error).to.equal('Network timeout')
    })
  })

  describe('listTags', () => {
    it('calls GET /repositories/:workspace/:repoSlug/refs/tags with default pagination', async () => {
      fetchStub.resolves(Response.json({values: []}, {status: 200}))

      await api.listTags('ws', 'repo')

      const [url, options] = fetchStub.firstCall.args
      expect(url).to.equal('https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags?page=1&pagelen=10')
      expect(options.method).to.equal('GET')
    })

    it('passes explicit page and pagelen through', async () => {
      fetchStub.resolves(Response.json({values: []}, {status: 200}))

      await api.listTags('ws', 'repo', {page: 3, pagelen: 25})

      const [url] = fetchStub.firstCall.args
      const params = new URL(url).searchParams
      expect(params.get('page')).to.equal('3')
      expect(params.get('pagelen')).to.equal('25')
    })

    it('includes q when provided', async () => {
      fetchStub.resolves(Response.json({values: []}, {status: 200}))

      await api.listTags('ws', 'repo', {q: 'name ~ "v1.2"'})

      const [url] = fetchStub.firstCall.args
      const params = new URL(url).searchParams
      expect(params.get('q')).to.equal('name ~ "v1.2"')
      expect(params.get('sort')).to.be.null
    })

    it('includes sort when provided', async () => {
      fetchStub.resolves(Response.json({values: []}, {status: 200}))

      await api.listTags('ws', 'repo', {sort: '-name'})

      const [url] = fetchStub.firstCall.args
      const params = new URL(url).searchParams
      expect(params.get('sort')).to.equal('-name')
      expect(params.get('q')).to.be.null
    })

    it('includes q and sort together', async () => {
      fetchStub.resolves(Response.json({values: []}, {status: 200}))

      await api.listTags('ws', 'repo', {page: 2, pagelen: 5, q: 'name ~ "v1"', sort: 'name'})

      const [url] = fetchStub.firstCall.args
      const params = new URL(url).searchParams
      expect(params.get('page')).to.equal('2')
      expect(params.get('pagelen')).to.equal('5')
      expect(params.get('q')).to.equal('name ~ "v1"')
      expect(params.get('sort')).to.equal('name')
    })

    it('omits q and sort when not provided', async () => {
      fetchStub.resolves(Response.json({values: []}, {status: 200}))

      await api.listTags('ws', 'repo')

      const [url] = fetchStub.firstCall.args
      const params = new URL(url).searchParams
      expect(params.get('q')).to.be.null
      expect(params.get('sort')).to.be.null
    })

    it('returns the collection page unchanged, pagination metadata included', async () => {
      const page = {
        next: 'https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags?page=2',
        page: 1,
        pagelen: 10,
        values: [{name: 'v1.0.0', target: {hash: 'abc123'}}],
      }
      fetchStub.resolves(Response.json(page, {status: 200}))

      const result = await api.listTags('ws', 'repo')

      expect(result.success).to.be.true
      expect(result.data).to.deep.equal(page)
    })

    it('reports failure without throwing on an HTTP error', async () => {
      fetchStub.resolves(Response.json({error: {message: 'Repository not found'}}, {status: 404}))

      const result = await api.listTags('ws', 'repo')

      expect(result.success).to.be.false
      expect(result.error).to.deep.equal({error: {message: 'Repository not found'}})
    })

    it('reports network failures as failed results', async () => {
      fetchStub.rejects(new Error('Network timeout'))

      const result = await api.listTags('ws', 'repo')

      expect(result.success).to.be.false
      expect(result.error).to.equal('Network timeout')
    })
  })

  describe('createTag', () => {
    it('calls POST /repositories/:workspace/:repoSlug/refs/tags', async () => {
      fetchStub.resolves(Response.json({name: 'v1.0.0'}, {status: 201}))

      await api.createTag('ws', 'repo', {name: 'v1.0.0', targetHash: 'abc123'})

      const [url, options] = fetchStub.firstCall.args
      expect(url).to.equal('https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags')
      expect(options.method).to.equal('POST')
    })

    it('sends a JSON content type', async () => {
      fetchStub.resolves(Response.json({name: 'v1.0.0'}, {status: 201}))

      await api.createTag('ws', 'repo', {name: 'v1.0.0', targetHash: 'abc123'})

      const [, options] = fetchStub.firstCall.args
      expect(options.headers['Content-Type']).to.equal('application/json')
    })

    it('sends the exact name/target body', async () => {
      fetchStub.resolves(Response.json({name: 'v1.0.0'}, {status: 201}))

      await api.createTag('ws', 'repo', {name: 'v1.0.0', targetHash: 'abc123'})

      const [, options] = fetchStub.firstCall.args
      expect(JSON.parse(options.body)).to.deep.equal({name: 'v1.0.0', target: {hash: 'abc123'}})
    })

    it('keeps a slash-containing tag name literal in the JSON body', async () => {
      fetchStub.resolves(Response.json({name: 'release/1.0'}, {status: 201}))

      await api.createTag('ws', 'repo', {name: 'release/1.0', targetHash: 'abc123'})

      const [, options] = fetchStub.firstCall.args
      expect(options.body).to.equal('{"name":"release/1.0","target":{"hash":"abc123"}}')
      expect(options.body).to.not.include('%2F')
    })

    it('succeeds on both 200 and 201 responses', async () => {
      fetchStub.resolves(Response.json({name: 'v1.0.0'}, {status: 200}))
      const updated = await api.createTag('ws', 'repo', {name: 'v1.0.0', targetHash: 'abc123'})
      expect(updated.success).to.be.true

      fetchStub.resetHistory()
      fetchStub.resolves(Response.json({name: 'v1.0.0'}, {status: 201}))
      const created = await api.createTag('ws', 'repo', {name: 'v1.0.0', targetHash: 'abc123'})
      expect(created.success).to.be.true
    })

    it('reports rejection without throwing', async () => {
      fetchStub.resolves(Response.json({error: {message: 'You are not permitted'}}, {status: 403}))

      const result = await api.createTag('ws', 'repo', {name: 'v1.0.0', targetHash: 'abc123'})

      expect(result.success).to.be.false
      expect(result.error).to.deep.equal({error: {message: 'You are not permitted'}})
    })

    it('reports network failures as failed results', async () => {
      fetchStub.rejects(new Error('Network timeout'))

      const result = await api.createTag('ws', 'repo', {name: 'v1.0.0', targetHash: 'abc123'})

      expect(result.success).to.be.false
      expect(result.error).to.equal('Network timeout')
    })
  })

  describe('deleteTag', () => {
    it('calls DELETE /repositories/:workspace/:repoSlug/refs/tags/:name', async () => {
      fetchStub.resolves(new Response(null, {status: 204}))

      await api.deleteTag('ws', 'repo', 'v1.0.0')

      const [url, options] = fetchStub.firstCall.args
      expect(url).to.equal('https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags/v1.0.0')
      expect(options.method).to.equal('DELETE')
    })

    it('sends no request body', async () => {
      fetchStub.resolves(new Response(null, {status: 204}))

      await api.deleteTag('ws', 'repo', 'v1.0.0')

      const [, options] = fetchStub.firstCall.args
      expect(options.body).to.be.undefined
      expect(options.headers['Content-Type']).to.be.undefined
    })

    it('encodes a slash in the tag name exactly once', async () => {
      fetchStub.resolves(new Response(null, {status: 204}))

      await api.deleteTag('ws', 'repo', 'release/1.0')

      const [url] = fetchStub.firstCall.args
      expect(url).to.equal('https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags/release%2F1.0')
    })

    it('encodes percent characters in the tag name', async () => {
      fetchStub.resolves(new Response(null, {status: 204}))

      await api.deleteTag('ws', 'repo', '50%off')

      const [url] = fetchStub.firstCall.args
      expect(url).to.equal('https://api.bitbucket.org/2.0/repositories/ws/repo/refs/tags/50%25off')
    })

    it('returns success with data=true on 204 No Content', async () => {
      fetchStub.resolves(new Response(null, {status: 204}))

      const result = await api.deleteTag('ws', 'repo', 'v1.0.0')

      expect(result.success).to.be.true
      expect(result.data).to.equal(true)
    })

    it('reports failure without throwing when the tag is missing', async () => {
      fetchStub.resolves(Response.json({error: {message: 'Not found'}}, {status: 404}))

      const result = await api.deleteTag('ws', 'repo', 'nope')

      expect(result.success).to.be.false
      expect(result.data).to.be.undefined
      expect(result.error).to.deep.equal({error: {message: 'Not found'}})
    })

    it('reports network failures as failed results', async () => {
      fetchStub.rejects(new Error('Network timeout'))

      const result = await api.deleteTag('ws', 'repo', 'v1.0.0')

      expect(result.success).to.be.false
      expect(result.error).to.equal('Network timeout')
    })
  })
})
