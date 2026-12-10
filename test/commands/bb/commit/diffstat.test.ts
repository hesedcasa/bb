/* eslint-disable @typescript-eslint/no-explicit-any */
import {expect} from 'chai'
import esmock from 'esmock'
import {type SinonStub, stub} from 'sinon'

describe('commit:diffstat', () => {
  let CommitDiffstat: any
  let createProfileManagerStub: SinonStub
  let getDiffstatStub: SinonStub
  let clearClientsStub: SinonStub
  let formatAsToonStub: SinonStub

  const mockAuth = {
    apiToken: 'test-token',
    email: 'test@example.com',
    host: 'https://bitbucket.org',
  }

  const mockResult = {
    data: {values: [{lines_added: 3, lines_removed: 1, new: {path: 'app/Foo.php'}, status: 'modified'}]},
    success: true,
  }

  const runOptions = () =>
    ({
      root: process.cwd(),
      runHook: stub().resolves({failures: [], successes: []}),
    }) as any

  beforeEach(async () => {
    createProfileManagerStub = stub().returns({loadAuthConfig: stub().resolves(mockAuth)})
    getDiffstatStub = stub().resolves(mockResult)
    clearClientsStub = stub()
    formatAsToonStub = stub().returns('toon-output')

    const imported = await esmock('../../../../src/commands/bb/commit/diffstat.js', {
      '../../../../src/bitbucket/bitbucket-client.js': {
        clearClients: clearClientsStub,
        getDiffstat: getDiffstatStub,
      },
      '@hesed/plugin-lib': {createProfileManager: createProfileManagerStub, formatAsToon: formatAsToonStub},
    })
    CommitDiffstat = imported.default
  })

  it('calls getDiffstat with default pagination and returns the result', async () => {
    const cmd = new CommitDiffstat(['my-ws', 'my-repo', 'abc123'], runOptions())

    const result = await cmd.run()

    expect(getDiffstatStub.firstCall.args).to.deep.equal([mockAuth, 'my-ws', 'my-repo', 'abc123', 1, 500])
    expect(clearClientsStub.calledOnce).to.be.true
    expect(result).to.deep.equal(mockResult)
  })

  it('passes page and pagelen through', async () => {
    const cmd = new CommitDiffstat(['my-ws', 'my-repo', 'abc123', '--page', '2', '--pagelen', '50'], runOptions())

    await cmd.run()

    expect(getDiffstatStub.firstCall.args).to.deep.equal([mockAuth, 'my-ws', 'my-repo', 'abc123', 2, 50])
  })

  it('logs toon output when --toon is set', async () => {
    const cmd = new CommitDiffstat(['my-ws', 'my-repo', 'abc123', '--toon'], runOptions())
    const logStub = stub(cmd, 'log')

    await cmd.run()

    expect(formatAsToonStub.calledOnceWith(mockResult)).to.be.true
    expect(logStub.calledOnceWith('toon-output')).to.be.true
  })

  it('errors when the spec argument is missing', async () => {
    const cmd = new CommitDiffstat(['my-ws', 'my-repo'], runOptions())

    try {
      await cmd.run()
      expect.fail('expected run() to throw')
    } catch (error: any) {
      expect(error.message).to.include('Missing 1 required arg')
    }

    expect(getDiffstatStub.called).to.be.false
  })

  it('errors when the auth config is missing', async () => {
    createProfileManagerStub.returns({loadAuthConfig: stub().resolves(null)})
    const cmd = new CommitDiffstat(['my-ws', 'my-repo', 'abc123'], runOptions())

    try {
      await cmd.run()
      expect.fail('expected run() to throw')
    } catch (error: any) {
      expect(error.message).to.include('Missing authentication config')
    }

    expect(getDiffstatStub.called).to.be.false
  })
})
