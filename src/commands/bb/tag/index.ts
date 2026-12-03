import {type ApiResult, createProfileManager, formatAsToon} from '@hesed/plugin-lib'
import {Args, Flags} from '@oclif/core'

import {BaseCommand} from '../../../base-command.js'
import {clearClients, getTag} from '../../../bitbucket/bitbucket-client.js'

export default class TagGet extends BaseCommand {
  /* eslint-disable perfectionist/sort-objects -- Oclif parses args positionally, so declaration order is significant */
  static override args = {
    workspace: Args.string({description: 'Workspace slug or UUID', required: true}),
    repoSlug: Args.string({description: 'Repository slug', required: true}),
    tagname: Args.string({description: 'Tag name', required: true}),
  }

  /* eslint-enable perfectionist/sort-objects */
  static override description = 'Get details of a specific tag'
  static override examples = [
    '<%= config.bin %> <%= command.id %> my-workspace my-repo v1.2.3',
    '<%= config.bin %> <%= command.id %> my-workspace my-repo release/1.2.3',
  ]

  static override flags = {
    profile: Flags.string({char: 'p', description: 'Authentication profile name', required: false}),
    toon: Flags.boolean({description: 'Format output as toon', required: false}),
  }

  public async run(): Promise<ApiResult> {
    const {args, flags} = await this.parse(TagGet)
    const {loadAuthConfig} = createProfileManager(this.config, flags.profile, 'bb-config.json')
    const auth = await loadAuthConfig()
    if (!auth) {
      this.error(`Missing authentication config.`)
    }

    let result: ApiResult
    try {
      result = await getTag(auth, args.workspace, args.repoSlug, args.tagname)
    } finally {
      clearClients()
    }

    if (flags.toon) {
      this.log(formatAsToon(result))
    }

    return result
  }
}
