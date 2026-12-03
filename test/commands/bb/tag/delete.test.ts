/* eslint-disable @typescript-eslint/no-explicit-any */
import {expect} from 'chai'
import esmock from 'esmock'
import {type SinonStub, stub} from 'sinon'

describe('tag:delete', () => {
  let TagDelete: any
  let createProfileManagerStub: SinonStub
  let loadAuthConfigStub: SinonStub
  let deleteTagStub: SinonStub
  let clearClientsStub: SinonStub
  let formatAsToonStub: SinonStub

  const mockAuth = {
    apiToken: 'test-token',
    email: 'test@example.com',
    host: 'https://bitbucket.org',
  }

  const mockResult = {data: true, success: true}

  beforeEach(async () => {
    loadAuthConfigStub = stub().resolves(mockAuth)
    createProfileManagerStub = stub().returns({loadAuthConfig: loadAuthConfigStub})
    deleteTagStub = stub().resolves(mockResult)
    clearClientsStub = stub()
    formatAsToonStub = stub().returns('toon-output')

    const imported = await esmock('../../../../src/commands/bb/tag/delete.js', {
      '../../../../src/bitbucket/bitbucket-client.js': {
        clearClients: clearClientsStub,
        deleteTag: deleteTagStub,
      },
      '@hesed/plugin-lib': {createProfileManager: createProfileManagerStub, formatAsToon: formatAsToonStub},
    })
    TagDelete = imported.default
  })

  function makeCommand(argv: string[]): any {
    return new TagDelete(argv, {
      root: process.cwd(),
      runHook: stub().resolves({failures: [], successes: []}),
    } as any)
  }

  describe('force guard', () => {
    it('refuses without --force and touches no auth, client, or cleanup', async () => {
      const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3'])

      let caught: unknown
      try {
        await cmd.run()
        expect.fail('run() must throw without --force')
      } catch (error: unknown) {
        caught = error
      }

      expect(caught).to.be.instanceOf(Error)
      expect((caught as Error).message).to.include('--force')
      // The guard fires before any profile-manager creation, auth loading,
      // client call, or cleanup.
      expect(createProfileManagerStub.called).to.be.false
      expect(loadAuthConfigStub.called).to.be.false
      expect(deleteTagStub.called).to.be.false
      expect(clearClientsStub.called).to.be.false
    })

    it('the force guard wins even when no auth configuration exists', async () => {
      // The command must refuse before it ever looks at configuration, so the
      // error is the force error, not "Missing authentication config."
      loadAuthConfigStub.resolves(null)

      const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3'])

      let caught: unknown
      try {
        await cmd.run()
        expect.fail('run() must throw without --force')
      } catch (error: unknown) {
        caught = error
      }

      expect((caught as Error).message).to.include('--force')
      expect(createProfileManagerStub.called).to.be.false
      expect(loadAuthConfigStub.called).to.be.false
      expect(deleteTagStub.called).to.be.false
      expect(clearClientsStub.called).to.be.false
    })
  })

  describe('forced deletion', () => {
    it('deletes with positionally parsed args and outputs JSON', async () => {
      const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3', '--force'])
      const logStub = stub(cmd, 'log')

      const result = await cmd.run()

      expect(createProfileManagerStub.calledOnce).to.be.true
      expect(createProfileManagerStub.firstCall.args[1]).to.be.undefined
      expect(deleteTagStub.calledOnce).to.be.true
      expect(deleteTagStub.firstCall.args).to.deep.equal([mockAuth, 'my-ws', 'my-repo', 'v1.2.3'])
      expect(clearClientsStub.calledOnce).to.be.true
      expect(result).to.deep.equal(mockResult)
      // JSON mode serializes the return value; the command must not log it too.
      expect(logStub.called).to.be.false
    })

    it('passes a raw slash-containing tag name through unencoded', async () => {
      const cmd = makeCommand(['my-ws', 'my-repo', 'release/1.2.3', '--force'])

      await cmd.run()

      expect(deleteTagStub.firstCall.args[3]).to.equal('release/1.2.3')
    })

    it('passes a named profile through to the profile manager', async () => {
      const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3', '--force', '-p', 'work'])

      await cmd.run()

      expect(createProfileManagerStub.firstCall.args[1]).to.equal('work')
      expect(deleteTagStub.calledOnce).to.be.true
      expect(clearClientsStub.calledOnce).to.be.true
    })

    it('accepts the long --profile spelling', async () => {
      const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3', '--force', '--profile', 'work'])

      await cmd.run()

      expect(createProfileManagerStub.firstCall.args[1]).to.equal('work')
    })

    it('returns early when config is missing', async () => {
      createProfileManagerStub.returns({loadAuthConfig: stub().resolves(null)})

      const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3', '--force'])

      try {
        await cmd.run()
      } catch {
        // expected error when config is missing
      }

      expect(createProfileManagerStub.calledOnce).to.be.true
      expect(deleteTagStub.called).to.be.false
      expect(clearClientsStub.called).to.be.false
    })

    it('throws when the tagname argument is missing', async () => {
      const cmd = makeCommand(['my-ws', 'my-repo', '--force'])

      let caught: unknown
      try {
        await cmd.run()
      } catch (error: unknown) {
        caught = error
      }

      expect(caught).to.be.instanceOf(Error)
      expect(deleteTagStub.called).to.be.false
      expect(clearClientsStub.called).to.be.false
    })

    it('returns a failed result unchanged', async () => {
      const failure = {error: {error: {message: 'Not found'}}, success: false}
      deleteTagStub.resolves(failure)

      const cmd = makeCommand(['my-ws', 'my-repo', 'nope', '--force'])
      const result = await cmd.run()

      expect(result).to.deep.equal(failure)
      expect(clearClientsStub.calledOnce).to.be.true
    })

    it('outputs TOON format when --toon flag is used', async () => {
      const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3', '--force', '--toon'])
      const logStub = stub(cmd, 'log')

      await cmd.run()

      expect(deleteTagStub.calledOnce).to.be.true
      expect(clearClientsStub.calledOnce).to.be.true
      expect(formatAsToonStub.calledOnce).to.be.true
      expect(formatAsToonStub.firstCall.args[0]).to.deep.equal(mockResult)
      expect(logStub.calledWith('toon-output')).to.be.true
    })

    it('still clears clients when a mocked client throws unexpectedly', async () => {
      deleteTagStub.rejects(new Error('transport blew up'))

      const cmd = makeCommand(['my-ws', 'my-repo', 'v1.2.3', '--force'])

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
})
