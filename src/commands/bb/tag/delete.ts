import {type ApiResult, createProfileManager, formatAsToon} from '@hesed/plugin-lib'
import {Args, Flags} from '@oclif/core'

import {BaseCommand} from '../../../base-command.js'
import {clearClients, deleteTag} from '../../../bitbucket/bitbucket-client.js'

export default class TagDelete extends BaseCommand {
  /* eslint-disable perfectionist/sort-objects -- Oclif parses args positionally, so declaration order is significant */
  static override args = {
    workspace: Args.string({description: 'Workspace slug or UUID', required: true}),
    repoSlug: Args.string({description: 'Repository slug', required: true}),
    tagname: Args.string({description: 'Tag name', required: true}),
  }

  /* eslint-enable perfectionist/sort-objects */
  static override description = 'Delete a tag'
  static override examples = [
    '<%= config.bin %> <%= command.id %> my-workspace my-repo v1.2.3 --force',
    '<%= config.bin %> <%= command.id %> my-workspace my-repo release/1.2.3 --force -p work',
  ]

  static override flags = {
    force: Flags.boolean({
      description: 'Required to confirm deletion; without it the command refuses to run',
      required: false,
    }),
    profile: Flags.string({char: 'p', description: 'Authentication profile name', required: false}),
    toon: Flags.boolean({description: 'Format output as toon', required: false}),
  }

  public async run(): Promise<ApiResult> {
    const {args, flags} = await this.parse(TagDelete)

    // Destructive guard: refuse before any auth or client work, so an
    // unforced invocation never loads configuration, touches credentials,
    // or issues an HTTP request.
    if (!flags.force) {
      this.error(`Refusing to delete a tag without --force.`)
    }

    const {loadAuthConfig} = createProfileManager(this.config, flags.profile, 'bb-config.json')
    const auth = await loadAuthConfig()
    if (!auth) {
      this.error(`Missing authentication config.`)
    }

    let result: ApiResult
    try {
      result = await deleteTag(auth, args.workspace, args.repoSlug, args.tagname)
    } finally {
      clearClients()
    }

    if (flags.toon) {
      this.log(formatAsToon(result))
    }

    return result
  }
}
