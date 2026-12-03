/* eslint-disable @typescript-eslint/no-explicit-any */
import {expect} from 'chai'
import esmock from 'esmock'
import {type SinonStub, stub} from 'sinon'

describe('tag:get', () => {
  let TagGet: any
  let createProfileManagerStub: SinonStub
  let getTagStub: SinonStub
  let clearClientsStub: SinonStub
  let formatAsToonStub: SinonStub

  const mockAuth = {
    apiToken: 'test-token',
    email: 'test@example.com',
    host: 'https://bitbucket.org',
  }

  const mockResult = {
    data: {name: 'v1.2.3', tagger: {date: '2026-01-02T03:04:05+00:00'}, target: {hash: 'abc123'}},
    success: true,
  }

  beforeEach(async () => {
    createProfileManagerStub = stub().returns({loadAuthConfig: stub().resolves(mockAuth)})
    getTagStub = stub().resolves(mockResult)
    clearClientsStub = stub()
    formatAsToonStub = stub().returns('toon-output')

    const imported = await esmock('../../../../src/commands/bb/tag/index.js', {
      '../../../../src/bitbucket/bitbucket-client.js': {
        clearClients: clearClientsStub,
        getTag: getTagStub,
      },
      '@hesed/plugin-lib': {createProfileManager: createProfileManagerStub, formatAsToon: formatAsToonStub},
    })
    TagGet = imported.default
  })

  function makeCommand(argv: string[]): any {
    return new TagGet(argv, {
      root: process.cwd(),
      runHook: stub().resolves({failures: [], successes: []}),
    } as any)
  }

  it('calls getTag with positionally parsed args and outputs JSON', async () => {
    const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3'])
    const logStub = stub(cmd, 'log')

    const result = await cmd.run()

    expect(createProfileManagerStub.calledOnce).to.be.true
    expect(createProfileManagerStub.firstCall.args[1]).to.be.undefined
    expect(getTagStub.calledOnce).to.be.true
    expect(getTagStub.firstCall.args).to.deep.equal([mockAuth, 'my-ws', 'my-repo', 'v1.2.3'])
    expect(clearClientsStub.calledOnce).to.be.true
    expect(result).to.deep.equal(mockResult)
    // JSON mode serializes the return value; the command must not log it too.
    expect(logStub.called).to.be.false
  })

  it('passes a raw slash-containing tag name through unencoded', async () => {
    const cmd = makeCommand(['my-ws', 'my-repo', 'release/1.2.3'])

    await cmd.run()

    expect(getTagStub.firstCall.args[3]).to.equal('release/1.2.3')
  })

  it('passes a named profile through to the profile manager', async () => {
    const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3', '-p', 'work'])

    await cmd.run()

    expect(createProfileManagerStub.firstCall.args[1]).to.equal('work')
    expect(getTagStub.calledOnce).to.be.true
    expect(clearClientsStub.calledOnce).to.be.true
  })

  it('accepts the long --profile spelling', async () => {
    const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3', '--profile', 'work'])

    await cmd.run()

    expect(createProfileManagerStub.firstCall.args[1]).to.equal('work')
  })

  it('returns early when config is missing', async () => {
    createProfileManagerStub.returns({loadAuthConfig: stub().resolves(null)})

    const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3'])

    try {
      await cmd.run()
    } catch {
      // expected error when config is missing
    }

    expect(createProfileManagerStub.calledOnce).to.be.true
    expect(getTagStub.called).to.be.false
    expect(clearClientsStub.called).to.be.false
  })

  it('throws when the tagname argument is missing', async () => {
    const cmd = makeCommand(['my-ws', 'my-repo'])

    let caught: unknown
    try {
      await cmd.run()
    } catch (error: unknown) {
      caught = error
    }

    expect(caught).to.be.instanceOf(Error)
    expect(getTagStub.called).to.be.false
    expect(clearClientsStub.called).to.be.false
  })

  it('returns a failed result unchanged', async () => {
    const failure = {error: {error: {message: 'Not found'}}, success: false}
    getTagStub.resolves(failure)

    const cmd = makeCommand(['my-ws', 'my-repo', 'nope'])
    const result = await cmd.run()

    expect(result).to.deep.equal(failure)
    expect(clearClientsStub.calledOnce).to.be.true
  })

  it('outputs TOON format when --toon flag is used', async () => {
    const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3', '--toon'])
    const logStub = stub(cmd, 'log')

    await cmd.run()

    expect(getTagStub.calledOnce).to.be.true
    expect(clearClientsStub.calledOnce).to.be.true
    expect(formatAsToonStub.calledOnce).to.be.true
    expect(formatAsToonStub.firstCall.args[0]).to.deep.equal(mockResult)
    expect(logStub.calledWith('toon-output')).to.be.true
  })

  it('still clears clients when a mocked client throws unexpectedly', async () => {
    getTagStub.rejects(new Error('transport blew up'))

    const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3'])

    let caught: unknown
    try {
      await cmd.run()
    } catch (error: unknown) {
      caught = error
    }

    expect(caught).to.be.instanceOf(Error)
    expect((caught as Error).message).to.equal('transport blew up')
    expect(clearClientsStub.calledOnce).to.be.true
  })
})
