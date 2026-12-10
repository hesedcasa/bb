import {type ApiResult, createProfileManager, formatAsToon} from '@hesed/plugin-lib'
import {Args, Flags} from '@oclif/core'

import {BaseCommand} from '../../../base-command.js'
import {clearClients, getDiffstat} from '../../../bitbucket/bitbucket-client.js'

export default class CommitDiffstat extends BaseCommand {
  /* eslint-disable perfectionist/sort-objects -- Oclif parses args positionally, so declaration order is significant */
  static override args = {
    workspace: Args.string({description: 'Workspace slug or UUID', required: true}),
    repoSlug: Args.string({description: 'Repository slug', required: true}),
    spec: Args.string({
      description: 'Commit SHA (compared against its first parent), or a <source>..<destination> spec',
      required: true,
    }),
  }

  /* eslint-enable perfectionist/sort-objects */
  static override description = 'List the files a commit changed, with lines added and removed per file'
  static override examples = [
    '<%= config.bin %> <%= command.id %> my-workspace my-repo a1b2c3d',
    '<%= config.bin %> <%= command.id %> my-workspace my-repo feature-branch..main',
  ]

  static override flags = {
    page: Flags.integer({default: 1, description: 'Page number', required: false}),
    pagelen: Flags.integer({default: 500, description: 'Number of files per page', required: false}),
    profile: Flags.string({char: 'p', description: 'Authentication profile name', required: false}),
    toon: Flags.boolean({description: 'Format output as toon', required: false}),
  }

  public async run(): Promise<ApiResult> {
    const {args, flags} = await this.parse(CommitDiffstat)
    const {loadAuthConfig} = createProfileManager(this.config, flags.profile, 'bb-config.json')
    const auth = await loadAuthConfig()
    if (!auth) {
      this.error(`Missing authentication config.`)
    }

    const result = await getDiffstat(auth, args.workspace, args.repoSlug, args.spec, flags.page, flags.pagelen)
    clearClients()

    if (flags.toon) {
      this.log(formatAsToon(result))
    }

    return result
  }
}
