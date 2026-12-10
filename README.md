# bb

CLI for Bitbucket API interaction

[![Version](https://img.shields.io/npm/v/@hesed/bb.svg)](https://npmjs.org/package/@hesed/bb)
[![Downloads/week](https://img.shields.io/npm/dw/@hesed/bb.svg)](https://npmjs.org/package/@hesed/bb)

# Install

```bash
sdkck plugins install @hesed/bb
```

<!-- toc -->
* [bb](#bb)
* [Install](#install)
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->

# Usage

<!-- usage -->
```sh-session
$ npm install -g @hesed/bb
$ bb COMMAND
running command...
$ bb (--version)
@hesed/bb/0.19.0 linux-x64 node-v24.22.3
$ bb --help [COMMAND]
USAGE
  $ bb COMMAND
...
```
<!-- usagestop -->

# Commands

<!-- commands -->
* [`bb bb auth add`](#bb-bb-auth-add)
* [`bb bb auth delete`](#bb-bb-auth-delete)
* [`bb bb auth list`](#bb-bb-auth-list)
* [`bb bb auth profile`](#bb-bb-auth-profile)
* [`bb bb auth test`](#bb-bb-auth-test)
* [`bb bb auth update`](#bb-bb-auth-update)
* [`bb bb branch WORKSPACE REPOSLUG BRANCH`](#bb-bb-branch-workspace-reposlug-branch)
* [`bb bb branch create WORKSPACE REPOSLUG`](#bb-bb-branch-create-workspace-reposlug)
* [`bb bb branch list WORKSPACE REPOSLUG`](#bb-bb-branch-list-workspace-reposlug)
* [`bb bb commit WORKSPACE REPOSLUG COMMITSHA`](#bb-bb-commit-workspace-reposlug-commitsha)
* [`bb bb commit diffstat WORKSPACE REPOSLUG SPEC`](#bb-bb-commit-diffstat-workspace-reposlug-spec)
* [`bb bb commit list WORKSPACE REPOSLUG`](#bb-bb-commit-list-workspace-reposlug)
* [`bb bb pipeline WORKSPACE REPOSLUG`](#bb-bb-pipeline-workspace-reposlug)
* [`bb bb pipeline get WORKSPACE REPOSLUG PIPELINEUUID`](#bb-bb-pipeline-get-workspace-reposlug-pipelineuuid)
* [`bb bb pipeline step list WORKSPACE REPOSLUG PIPELINEUUID`](#bb-bb-pipeline-step-list-workspace-reposlug-pipelineuuid)
* [`bb bb pipeline step log WORKSPACE REPOSLUG PIPELINEUUID STEPUUID`](#bb-bb-pipeline-step-log-workspace-reposlug-pipelineuuid-stepuuid)
* [`bb bb pipeline trigger WORKSPACE REPOSLUG`](#bb-bb-pipeline-trigger-workspace-reposlug)
* [`bb bb pr WORKSPACE REPOSLUG PULLREQUESTID`](#bb-bb-pr-workspace-reposlug-pullrequestid)
* [`bb bb pr activity WORKSPACE REPOSLUG PRID`](#bb-bb-pr-activity-workspace-reposlug-prid)
* [`bb bb pr approve WORKSPACE REPOSLUG PULLREQUESTID`](#bb-bb-pr-approve-workspace-reposlug-pullrequestid)
* [`bb bb pr comment WORKSPACE REPOSLUG PRID`](#bb-bb-pr-comment-workspace-reposlug-prid)
* [`bb bb pr comment-delete WORKSPACE REPOSLUG PRID COMMENTID`](#bb-bb-pr-comment-delete-workspace-reposlug-prid-commentid)
* [`bb bb pr comment-reply WORKSPACE REPOSLUG PRID COMMENTID`](#bb-bb-pr-comment-reply-workspace-reposlug-prid-commentid)
* [`bb bb pr comment-resolve WORKSPACE REPOSLUG PRID COMMENTID`](#bb-bb-pr-comment-resolve-workspace-reposlug-prid-commentid)
* [`bb bb pr comment-update WORKSPACE REPOSLUG PRID COMMENTID`](#bb-bb-pr-comment-update-workspace-reposlug-prid-commentid)
* [`bb bb pr comments WORKSPACE REPOSLUG PRID`](#bb-bb-pr-comments-workspace-reposlug-prid)
* [`bb bb pr commits WORKSPACE REPOSLUG PRID`](#bb-bb-pr-commits-workspace-reposlug-prid)
* [`bb bb pr create WORKSPACE REPOSLUG`](#bb-bb-pr-create-workspace-reposlug)
* [`bb bb pr decline WORKSPACE REPOSLUG PULLREQUESTID`](#bb-bb-pr-decline-workspace-reposlug-pullrequestid)
* [`bb bb pr diff WORKSPACE REPOSLUG PULLREQUESTID`](#bb-bb-pr-diff-workspace-reposlug-pullrequestid)
* [`bb bb pr list WORKSPACE REPOSLUG`](#bb-bb-pr-list-workspace-reposlug)
* [`bb bb pr merge WORKSPACE REPOSLUG PULLREQUESTID`](#bb-bb-pr-merge-workspace-reposlug-pullrequestid)
* [`bb bb pr unapprove WORKSPACE REPOSLUG PULLREQUESTID`](#bb-bb-pr-unapprove-workspace-reposlug-pullrequestid)
* [`bb bb pr update WORKSPACE REPOSLUG PULLREQUESTID`](#bb-bb-pr-update-workspace-reposlug-pullrequestid)
* [`bb bb repo WORKSPACE REPOSLUG`](#bb-bb-repo-workspace-reposlug)
* [`bb bb repo clone WORKSPACE REPOSLUG [DESTINATION]`](#bb-bb-repo-clone-workspace-reposlug-destination)
* [`bb bb repo create WORKSPACE REPOSLUG`](#bb-bb-repo-create-workspace-reposlug)
* [`bb bb repo delete WORKSPACE REPOSLUG`](#bb-bb-repo-delete-workspace-reposlug)
* [`bb bb repo list WORKSPACE`](#bb-bb-repo-list-workspace)
* [`bb bb tag WORKSPACE REPOSLUG TAGNAME`](#bb-bb-tag-workspace-reposlug-tagname)
* [`bb bb tag create WORKSPACE REPOSLUG`](#bb-bb-tag-create-workspace-reposlug)
* [`bb bb tag delete WORKSPACE REPOSLUG TAGNAME`](#bb-bb-tag-delete-workspace-reposlug-tagname)
* [`bb bb tag list WORKSPACE REPOSLUG`](#bb-bb-tag-list-workspace-reposlug)
* [`bb bb workspace WORKSPACE`](#bb-bb-workspace-workspace)
* [`bb bb workspace list`](#bb-bb-workspace-list)

## `bb bb auth add`

Add Bitbucket authentication

```
USAGE
  $ bb bb auth add -p <value> -t <value> -e <value> [--json] [-u <value>]

FLAGS
  -e, --email=<value>     (required) Account email
  -p, --profile=<value>   (required) Profile name
  -t, --apiToken=<value>  (required) API Token
  -u, --host=<value>      Bitbucket instance URL

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Add Bitbucket authentication

EXAMPLES
  $ bb bb auth add

  $ bb bb auth add -p prod
```

_See code: [src/commands/bb/auth/add.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/auth/add.ts)_

## `bb bb auth delete`

Delete an authentication profile

```
USAGE
  $ bb bb auth delete [--json] [-p <value>]

FLAGS
  -p, --profile=<value>  Profile to delete

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Delete an authentication profile

EXAMPLES
  $ bb bb auth delete

  $ bb bb auth delete -p prod
```

_See code: [src/commands/bb/auth/delete.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/auth/delete.ts)_

## `bb bb auth list`

List authentication profiles

```
USAGE
  $ bb bb auth list [--json]

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  List authentication profiles

EXAMPLES
  $ bb bb auth list
```

_See code: [src/commands/bb/auth/list.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/auth/list.ts)_

## `bb bb auth profile`

Set or show the default authentication profile

```
USAGE
  $ bb bb auth profile [--json] [--default <value>]

FLAGS
  --default=<value>  Profile to set as default

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Set or show the default authentication profile

EXAMPLES
  $ bb bb auth profile

  $ bb bb auth profile --default test
```

_See code: [src/commands/bb/auth/profile.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/auth/profile.ts)_

## `bb bb auth test`

Test authentication and connection

```
USAGE
  $ bb bb auth test [--json] [-p <value>]

FLAGS
  -p, --profile=<value>  Authentication profile name

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Test authentication and connection

EXAMPLES
  $ bb bb auth test

  $ bb bb auth test -p prod
```

_See code: [src/commands/bb/auth/test.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/auth/test.ts)_

## `bb bb auth update`

Update Bitbucket authentication

```
USAGE
  $ bb bb auth update -p <value> -t <value> -e <value> [--json] [-u <value>]

FLAGS
  -e, --email=<value>     (required) Account email
  -p, --profile=<value>   (required) Profile name
  -t, --apiToken=<value>  (required) API Token
  -u, --host=<value>      Bitbucket instance URL

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Update Bitbucket authentication

EXAMPLES
  $ bb bb auth update

  $ bb bb auth update -p test
```

_See code: [src/commands/bb/auth/update.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/auth/update.ts)_

## `bb bb branch WORKSPACE REPOSLUG BRANCH`

Get details of a specific branch

```
USAGE
  $ bb bb branch WORKSPACE REPOSLUG BRANCH [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  BRANCH     Branch name

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Get details of a specific branch

EXAMPLES
  $ bb bb branch my-workspace my-repo main

  $ bb bb branch my-workspace my-repo feature/x
```

_See code: [src/commands/bb/branch/index.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/branch/index.ts)_

## `bb bb branch create WORKSPACE REPOSLUG`

Create a new branch, from a commit hash, another branch, or the repository's default branch by default

```
USAGE
  $ bb bb branch create WORKSPACE REPOSLUG --name <value> [-p <value>] [--target <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>  Authentication profile name
      --name=<value>     (required) New branch name
      --target=<value>   Commit hash or branch name to branch from; hexadecimal strings up to 40 characters are resolved
                         as commits (defaults to the repository's default branch)
      --toon             Format output as toon

DESCRIPTION
  Create a new branch, from a commit hash, another branch, or the repository's default branch by default

EXAMPLES
  $ bb bb branch create my-workspace my-repo --name feature/x

  $ bb bb branch create my-workspace my-repo --name feature/y --target feature/x

  $ bb bb branch create my-workspace my-repo --name feature/z --target a1b2c3d4 -p work
```

_See code: [src/commands/bb/branch/create.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/branch/create.ts)_

## `bb bb branch list WORKSPACE REPOSLUG`

List a repository's branches

```
USAGE
  $ bb bb branch list WORKSPACE REPOSLUG [--page <value>] [--pagelen <value>] [-p <value>] [--q <value>] [--sort
    <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 10] Number of items per page
      --q=<value>        Bitbucket query string to filter branches, e.g. name ~ "feature/x"
      --sort=<value>     Field to sort by, e.g. name (prefix with - to reverse)
      --toon             Format output as toon

DESCRIPTION
  List a repository's branches

EXAMPLES
  $ bb bb branch list my-workspace my-repo

  $ bb bb branch list my-workspace my-repo --pagelen 25 --page 2

  $ bb bb branch list my-workspace my-repo --sort name --q 'name ~ "feature/x"'
```

_See code: [src/commands/bb/branch/list.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/branch/list.ts)_

## `bb bb commit WORKSPACE REPOSLUG COMMITSHA`

Get details of a specific commit

```
USAGE
  $ bb bb commit WORKSPACE REPOSLUG COMMITSHA [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  COMMITSHA  Commit SHA

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Get details of a specific commit

EXAMPLES
  $ bb bb commit my-workspace my-repo a1b2c3d
```

_See code: [src/commands/bb/commit/index.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/commit/index.ts)_

## `bb bb commit diffstat WORKSPACE REPOSLUG SPEC`

List the files a commit changed, with lines added and removed per file

```
USAGE
  $ bb bb commit diffstat WORKSPACE REPOSLUG SPEC [--page <value>] [--pagelen <value>] [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  SPEC       Commit SHA (compared against its first parent), or a <source>..<destination> spec

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 500] Number of files per page
      --toon             Format output as toon

DESCRIPTION
  List the files a commit changed, with lines added and removed per file

EXAMPLES
  $ bb bb commit diffstat my-workspace my-repo a1b2c3d

  $ bb bb commit diffstat my-workspace my-repo feature-branch..main
```

_See code: [src/commands/bb/commit/diffstat.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/commit/diffstat.ts)_

## `bb bb commit list WORKSPACE REPOSLUG`

List commits for a repository, optionally restricted to a range

```
USAGE
  $ bb bb commit list WORKSPACE REPOSLUG [--exclude <value>...] [--include <value>...] [--page <value>] [--pagelen
    <value>] [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>     Authentication profile name
      --exclude=<value>...  Exclude commits reachable from this SHA or branch (repeatable)
      --include=<value>...  Include commits reachable from this SHA or branch (repeatable)
      --page=<value>        [default: 1] Page number
      --pagelen=<value>     [default: 10] Number of items per page
      --toon                Format output as toon

DESCRIPTION
  List commits for a repository, optionally restricted to a range

EXAMPLES
  $ bb bb commit list my-workspace my-repo

  $ bb bb commit list my-workspace my-repo --include feature-branch --exclude main
```

_See code: [src/commands/bb/commit/list.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/commit/list.ts)_

## `bb bb pipeline WORKSPACE REPOSLUG`

List pipelines for a repository

```
USAGE
  $ bb bb pipeline WORKSPACE REPOSLUG [--page <value>] [--pagelen <value>] [-p <value>] [--sort <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 10] Number of items per page
      --sort=<value>     Sort field (e.g., created_on)
      --toon             Format output as toon

DESCRIPTION
  List pipelines for a repository

EXAMPLES
  $ bb bb pipeline my-workspace my-repo
```

_See code: [src/commands/bb/pipeline/index.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pipeline/index.ts)_

## `bb bb pipeline get WORKSPACE REPOSLUG PIPELINEUUID`

Get details of a specific pipeline

```
USAGE
  $ bb bb pipeline get WORKSPACE REPOSLUG PIPELINEUUID [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE     Workspace slug or UUID
  REPOSLUG      Repository slug
  PIPELINEUUID  Pipeline UUID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Get details of a specific pipeline

EXAMPLES
  $ bb bb pipeline get my-workspace my-repo {uuid}
```

_See code: [src/commands/bb/pipeline/get.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pipeline/get.ts)_

## `bb bb pipeline step list WORKSPACE REPOSLUG PIPELINEUUID`

List the steps of a specific pipeline

```
USAGE
  $ bb bb pipeline step list WORKSPACE REPOSLUG PIPELINEUUID [--page <value>] [--pagelen <value>] [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE     Workspace slug or UUID
  REPOSLUG      Repository slug
  PIPELINEUUID  Pipeline UUID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 10] Number of items per page
      --toon             Format output as toon

DESCRIPTION
  List the steps of a specific pipeline

EXAMPLES
  $ bb bb pipeline step list my-workspace my-repo {pipeline-uuid}
```

_See code: [src/commands/bb/pipeline/step/list.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pipeline/step/list.ts)_

## `bb bb pipeline step log WORKSPACE REPOSLUG PIPELINEUUID STEPUUID`

Get a pipeline step's build log as plain text

```
USAGE
  $ bb bb pipeline step log WORKSPACE REPOSLUG PIPELINEUUID STEPUUID [-p <value>]

ARGUMENTS
  WORKSPACE     Workspace slug or UUID
  REPOSLUG      Repository slug
  PIPELINEUUID  Pipeline UUID
  STEPUUID      Step UUID

FLAGS
  -p, --profile=<value>  Authentication profile name

DESCRIPTION
  Get a pipeline step's build log as plain text

EXAMPLES
  $ bb bb pipeline step log my-workspace my-repo {pipeline-uuid} {step-uuid}
```

_See code: [src/commands/bb/pipeline/step/log.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pipeline/step/log.ts)_

## `bb bb pipeline trigger WORKSPACE REPOSLUG`

Trigger a pipeline run

```
USAGE
  $ bb bb pipeline trigger WORKSPACE REPOSLUG --branch <value> [--custom <value>] [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>  Authentication profile name
      --branch=<value>   (required) Branch name to run pipeline on
      --custom=<value>   Custom pipeline pattern name
      --toon             Format output as toon

DESCRIPTION
  Trigger a pipeline run

EXAMPLES
  $ bb bb pipeline trigger my-workspace my-repo --branch main

  $ bb bb pipeline trigger my-workspace my-repo --branch main --custom my-pipeline
```

_See code: [src/commands/bb/pipeline/trigger.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pipeline/trigger.ts)_

## `bb bb pr WORKSPACE REPOSLUG PULLREQUESTID`

Get details of a specific pull request

```
USAGE
  $ bb bb pr WORKSPACE REPOSLUG PULLREQUESTID [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE      Workspace slug or UUID
  REPOSLUG       Repository slug
  PULLREQUESTID  Pull request ID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Get details of a specific pull request

EXAMPLES
  $ bb bb pr my-workspace my-repo 123
```

_See code: [src/commands/bb/pr/index.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/index.ts)_

## `bb bb pr activity WORKSPACE REPOSLUG PRID`

List activity events on a pull request

```
USAGE
  $ bb bb pr activity WORKSPACE REPOSLUG PRID [--page <value>] [--pagelen <value>] [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  PRID       Pull request ID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 10] Number of items per page
      --toon             Format output as toon

DESCRIPTION
  List activity events on a pull request

EXAMPLES
  $ bb bb pr activity my-workspace my-repo 42
```

_See code: [src/commands/bb/pr/activity.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/activity.ts)_

## `bb bb pr approve WORKSPACE REPOSLUG PULLREQUESTID`

Approve a pull request

```
USAGE
  $ bb bb pr approve WORKSPACE REPOSLUG PULLREQUESTID [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE      Workspace slug or UUID
  REPOSLUG       Repository slug
  PULLREQUESTID  Pull request ID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Approve a pull request

EXAMPLES
  $ bb bb pr approve my-workspace my-repo 123
```

_See code: [src/commands/bb/pr/approve.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/approve.ts)_

## `bb bb pr comment WORKSPACE REPOSLUG PRID`

Add a comment to a pull request, optionally on a specific file and line

```
USAGE
  $ bb bb pr comment WORKSPACE REPOSLUG PRID --body <value> [--file <value>] [--line <value>] [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  PRID       Pull request ID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --body=<value>     (required) Comment text. @<path> reads it from that file (@- for stdin; @@ for a literal @)
      --file=<value>     File path for inline comment
      --line=<value>     Line number for inline comment
      --toon             Format output as toon

DESCRIPTION
  Add a comment to a pull request, optionally on a specific file and line

EXAMPLES
  $ bb bb pr comment my-workspace my-repo 42 --body "Looks good!"

  $ bb bb pr comment my-workspace my-repo 42 --body "Fix this" --file src/foo.ts --line 15

  $ bb bb pr comment my-workspace my-repo 42 --body @review.md
```

_See code: [src/commands/bb/pr/comment.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/comment.ts)_

## `bb bb pr comment-delete WORKSPACE REPOSLUG PRID COMMENTID`

Delete a comment on a pull request

```
USAGE
  $ bb bb pr comment-delete WORKSPACE REPOSLUG PRID COMMENTID [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  PRID       Pull request ID
  COMMENTID  Comment ID to delete

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Delete a comment on a pull request

EXAMPLES
  $ bb bb pr comment-delete my-workspace my-repo 42 100
```

_See code: [src/commands/bb/pr/comment-delete.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/comment-delete.ts)_

## `bb bb pr comment-reply WORKSPACE REPOSLUG PRID COMMENTID`

Reply to a comment on a pull request

```
USAGE
  $ bb bb pr comment-reply WORKSPACE REPOSLUG PRID COMMENTID --body <value> [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  PRID       Pull request ID
  COMMENTID  Comment ID to reply to

FLAGS
  -p, --profile=<value>  Authentication profile name
      --body=<value>     (required) Reply text. @<path> reads it from that file (@- for stdin; @@ for a literal @)
      --toon             Format output as toon

DESCRIPTION
  Reply to a comment on a pull request

EXAMPLES
  $ bb bb pr comment-reply my-workspace my-repo 42 100 --body "Thanks for the feedback!"
```

_See code: [src/commands/bb/pr/comment-reply.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/comment-reply.ts)_

## `bb bb pr comment-resolve WORKSPACE REPOSLUG PRID COMMENTID`

Resolve a comment on a pull request

```
USAGE
  $ bb bb pr comment-resolve WORKSPACE REPOSLUG PRID COMMENTID [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  PRID       Pull request ID
  COMMENTID  Comment ID to resolve

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Resolve a comment on a pull request

EXAMPLES
  $ bb bb pr comment-resolve my-workspace my-repo 42 100
```

_See code: [src/commands/bb/pr/comment-resolve.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/comment-resolve.ts)_

## `bb bb pr comment-update WORKSPACE REPOSLUG PRID COMMENTID`

Update a comment on a pull request

```
USAGE
  $ bb bb pr comment-update WORKSPACE REPOSLUG PRID COMMENTID --body <value> [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  PRID       Pull request ID
  COMMENTID  Comment ID to update

FLAGS
  -p, --profile=<value>  Authentication profile name
      --body=<value>     (required) New comment text. @<path> reads it from that file (@- for stdin; @@ for a literal @)
      --toon             Format output as toon

DESCRIPTION
  Update a comment on a pull request

EXAMPLES
  $ bb bb pr comment-update my-workspace my-repo 42 100 --body "Updated comment text"
```

_See code: [src/commands/bb/pr/comment-update.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/comment-update.ts)_

## `bb bb pr comments WORKSPACE REPOSLUG PRID`

List comments on a pull request

```
USAGE
  $ bb bb pr comments WORKSPACE REPOSLUG PRID [--page <value>] [--pagelen <value>] [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  PRID       Pull request ID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 10] Number of items per page
      --toon             Format output as toon

DESCRIPTION
  List comments on a pull request

EXAMPLES
  $ bb bb pr comments my-workspace my-repo 42
```

_See code: [src/commands/bb/pr/comments.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/comments.ts)_

## `bb bb pr commits WORKSPACE REPOSLUG PRID`

List commits on a pull request

```
USAGE
  $ bb bb pr commits WORKSPACE REPOSLUG PRID [--page <value>] [--pagelen <value>] [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  PRID       Pull request ID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     Opaque page token from a previous response next link
      --pagelen=<value>  [default: 10] Number of items per page
      --toon             Format output as toon

DESCRIPTION
  List commits on a pull request

EXAMPLES
  $ bb bb pr commits my-workspace my-repo 42

  $ bb bb pr commits my-workspace my-repo 42 --page 67Fg
```

_See code: [src/commands/bb/pr/commits.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/commits.ts)_

## `bb bb pr create WORKSPACE REPOSLUG`

Create a new pull request

```
USAGE
  $ bb bb pr create WORKSPACE REPOSLUG --destination <value> --source <value> --title <value> [--description
    <value>] [--draft] [-p <value>] [--reviewers <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>      Authentication profile name
      --description=<value>  Pull request description. @<path> reads it from that file (@- for stdin; @@ for a literal
                             @)
      --destination=<value>  (required) Destination branch name
      --draft                Create the pull request as a draft
      --reviewers=<value>    Comma-separated list of reviewer UUIDs
      --source=<value>       (required) Source branch name
      --title=<value>        (required) Pull request title
      --toon                 Format output as toon

DESCRIPTION
  Create a new pull request

EXAMPLES
  $ bb bb pr create my-workspace my-repo --title "My PR" --source feature-branch --destination main

  $ bb bb pr create my-workspace my-repo --title "My PR" --source feature-branch --destination main --description @pr.md
```

_See code: [src/commands/bb/pr/create.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/create.ts)_

## `bb bb pr decline WORKSPACE REPOSLUG PULLREQUESTID`

Decline a pull request

```
USAGE
  $ bb bb pr decline WORKSPACE REPOSLUG PULLREQUESTID [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE      Workspace slug or UUID
  REPOSLUG       Repository slug
  PULLREQUESTID  Pull request ID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Decline a pull request

EXAMPLES
  $ bb bb pr decline my-workspace my-repo 123
```

_See code: [src/commands/bb/pr/decline.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/decline.ts)_

## `bb bb pr diff WORKSPACE REPOSLUG PULLREQUESTID`

Get the diff for a pull request

```
USAGE
  $ bb bb pr diff WORKSPACE REPOSLUG PULLREQUESTID [-p <value>]

ARGUMENTS
  WORKSPACE      Workspace slug or UUID
  REPOSLUG       Repository slug
  PULLREQUESTID  Pull request ID

FLAGS
  -p, --profile=<value>  Authentication profile name

DESCRIPTION
  Get the diff for a pull request

EXAMPLES
  $ bb bb pr diff my-workspace my-repo 123
```

_See code: [src/commands/bb/pr/diff.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/diff.ts)_

## `bb bb pr list WORKSPACE REPOSLUG`

List pull requests for a repository

```
USAGE
  $ bb bb pr list WORKSPACE REPOSLUG [--page <value>] [--pagelen <value>] [-p <value>] [--q <value>] [--state
    <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 10] Number of items per page
      --q=<value>        Query string filter (e.g. created_on>="2026-04-01")
      --state=<value>    Filter by state (OPEN, MERGED, DECLINED, SUPERSEDED)
      --toon             Format output as toon

DESCRIPTION
  List pull requests for a repository

EXAMPLES
  $ bb bb pr list my-workspace my-repo
```

_See code: [src/commands/bb/pr/list.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/list.ts)_

## `bb bb pr merge WORKSPACE REPOSLUG PULLREQUESTID`

Merge a pull request

```
USAGE
  $ bb bb pr merge WORKSPACE REPOSLUG PULLREQUESTID [--close-source-branch] [-m <value>] [-p <value>] [--strategy
    merge_commit|squash|fast_forward] [--toon]

ARGUMENTS
  WORKSPACE      Workspace slug or UUID
  REPOSLUG       Repository slug
  PULLREQUESTID  Pull request ID

FLAGS
  -m, --message=<value>      Merge commit message
  -p, --profile=<value>      Authentication profile name
      --close-source-branch  Close source branch after merge
      --strategy=<option>    Merge strategy (merge_commit, squash, fast_forward)
                             <options: merge_commit|squash|fast_forward>
      --toon                 Format output as toon

DESCRIPTION
  Merge a pull request

EXAMPLES
  $ bb bb pr merge my-workspace my-repo 123
```

_See code: [src/commands/bb/pr/merge.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/merge.ts)_

## `bb bb pr unapprove WORKSPACE REPOSLUG PULLREQUESTID`

Remove approval from a pull request

```
USAGE
  $ bb bb pr unapprove WORKSPACE REPOSLUG PULLREQUESTID [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE      Workspace slug or UUID
  REPOSLUG       Repository slug
  PULLREQUESTID  Pull request ID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Remove approval from a pull request

EXAMPLES
  $ bb bb pr unapprove my-workspace my-repo 123
```

_See code: [src/commands/bb/pr/unapprove.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/unapprove.ts)_

## `bb bb pr update WORKSPACE REPOSLUG PULLREQUESTID`

Update a pull request

```
USAGE
  $ bb bb pr update WORKSPACE REPOSLUG PULLREQUESTID [--description <value>] [--draft] [-p <value>] [--title
    <value>] [--toon]

ARGUMENTS
  WORKSPACE      Workspace slug or UUID
  REPOSLUG       Repository slug
  PULLREQUESTID  Pull request ID

FLAGS
  -p, --profile=<value>      Authentication profile name
      --description=<value>  Pull request description. @<path> reads it from that file (@- for stdin; @@ for a literal
                             @)
      --[no-]draft           Mark the PR as draft (--draft) or ready for review (--no-draft)
      --title=<value>        Pull request title
      --toon                 Format output as toon

DESCRIPTION
  Update a pull request

EXAMPLES
  $ bb bb pr update my-workspace my-repo 1 --title "Updated title"

  $ bb bb pr update my-workspace my-repo 1 --description @pr.md
```

_See code: [src/commands/bb/pr/update.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/pr/update.ts)_

## `bb bb repo WORKSPACE REPOSLUG`

Get details of a specific repository

```
USAGE
  $ bb bb repo WORKSPACE REPOSLUG [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Get details of a specific repository

EXAMPLES
  $ bb bb repo my-workspace my-repo
```

_See code: [src/commands/bb/repo/index.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/repo/index.ts)_

## `bb bb repo clone WORKSPACE REPOSLUG [DESTINATION]`

Clone a repository with non-interactive, profile-based authentication

```
USAGE
  $ bb bb repo clone WORKSPACE REPOSLUG [DESTINATION] [-p <value>] [--protocol https|ssh]

ARGUMENTS
  WORKSPACE      Workspace slug or UUID
  REPOSLUG       Repository slug
  [DESTINATION]  Destination directory (defaults to the repository slug)

FLAGS
  -p, --profile=<value>    Authentication profile name
      --protocol=<option>  [default: https] Clone protocol (uses the API-declared clone URL for the protocol)
                           <options: https|ssh>

DESCRIPTION
  Clone a repository with non-interactive, profile-based authentication

  Uses the repository's API-declared clone URL and shells out to the local git binary. With a configured profile
  (default for https), the profile's API token authenticates the clone: the Bitbucket account name is resolved with GET
  /2.0/user (the git endpoint does not accept the profile email as a username) and the credentials are handed to the
  spawned git process only — never to argv, output, or the persisted remote URL. Requires Git 2.31 or newer for
  authenticated https clones.

  --protocol ssh performs no credential injection: your ssh agent and keys apply. Without any configured profile, an
  anonymous API lookup is attempted (works for publicly discoverable repositories only) and, for https, a plain git
  clone runs with git's own authentication.

EXAMPLES
  $ bb bb repo clone my-workspace my-repo

  $ bb bb repo clone my-workspace my-repo ~/src/my-repo

  $ bb bb repo clone my-workspace my-repo --protocol ssh

  $ bb bb repo clone my-workspace my-repo -p work
```

_See code: [src/commands/bb/repo/clone.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/repo/clone.ts)_

## `bb bb repo create WORKSPACE REPOSLUG`

Create a new repository

```
USAGE
  $ bb bb repo create WORKSPACE REPOSLUG [--description <value>] [--language <value>] [--private] [-p <value>]
    [--project-key <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>      Authentication profile name
      --description=<value>  Repository description
      --language=<value>     Repository language
      --private              Make repository private
      --project-key=<value>  Project key
      --toon                 Format output as toon

DESCRIPTION
  Create a new repository

EXAMPLES
  $ bb bb repo create my-workspace my-repo

  $ bb bb repo create my-workspace my-repo --private --description "My new repo"
```

_See code: [src/commands/bb/repo/create.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/repo/create.ts)_

## `bb bb repo delete WORKSPACE REPOSLUG`

Delete a repository

```
USAGE
  $ bb bb repo delete WORKSPACE REPOSLUG [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Delete a repository

EXAMPLES
  $ bb bb repo delete my-workspace my-repo
```

_See code: [src/commands/bb/repo/delete.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/repo/delete.ts)_

## `bb bb repo list WORKSPACE`

List repositories in a workspace

```
USAGE
  $ bb bb repo list WORKSPACE [--page <value>] [--pagelen <value>] [-p <value>] [--q <value>] [--role <value>]
    [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 10] Number of items per page
      --q=<value>        Query string to filter repositories
      --role=<value>     Filter by role (admin, contributor, member, owner)
      --toon             Format output as toon

DESCRIPTION
  List repositories in a workspace

EXAMPLES
  $ bb bb repo list my-workspace
```

_See code: [src/commands/bb/repo/list.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/repo/list.ts)_

## `bb bb tag WORKSPACE REPOSLUG TAGNAME`

Get details of a specific tag

```
USAGE
  $ bb bb tag WORKSPACE REPOSLUG TAGNAME [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  TAGNAME    Tag name

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Get details of a specific tag

EXAMPLES
  $ bb bb tag my-workspace my-repo v1.2.3

  $ bb bb tag my-workspace my-repo release/1.2.3
```

_See code: [src/commands/bb/tag/index.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/tag/index.ts)_

## `bb bb tag create WORKSPACE REPOSLUG`

Create a new lightweight tag, at a commit hash, on another branch, or at the repository's default branch by default

```
USAGE
  $ bb bb tag create WORKSPACE REPOSLUG --name <value> [-p <value>] [--target <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>  Authentication profile name
      --name=<value>     (required) New tag name
      --target=<value>   Commit hash or branch name to tag; hexadecimal strings up to 40 characters are resolved as
                         commits (defaults to the repository's default branch)
      --toon             Format output as toon

DESCRIPTION
  Create a new lightweight tag, at a commit hash, on another branch, or at the repository's default branch by default

EXAMPLES
  $ bb bb tag create my-workspace my-repo --name v1.2.3

  $ bb bb tag create my-workspace my-repo --name v1.2.3 --target feature/x

  $ bb bb tag create my-workspace my-repo --name v1.2.3 --target a1b2c3d4 -p work
```

_See code: [src/commands/bb/tag/create.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/tag/create.ts)_

## `bb bb tag delete WORKSPACE REPOSLUG TAGNAME`

Delete a tag

```
USAGE
  $ bb bb tag delete WORKSPACE REPOSLUG TAGNAME [--force] [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug
  TAGNAME    Tag name

FLAGS
  -p, --profile=<value>  Authentication profile name
      --force            Required to confirm deletion; without it the command refuses to run
      --toon             Format output as toon

DESCRIPTION
  Delete a tag

EXAMPLES
  $ bb bb tag delete my-workspace my-repo v1.2.3 --force

  $ bb bb tag delete my-workspace my-repo release/1.2.3 --force -p work
```

_See code: [src/commands/bb/tag/delete.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/tag/delete.ts)_

## `bb bb tag list WORKSPACE REPOSLUG`

List a repository's tags

```
USAGE
  $ bb bb tag list WORKSPACE REPOSLUG [--page <value>] [--pagelen <value>] [-p <value>] [--q <value>] [--sort
    <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID
  REPOSLUG   Repository slug

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 10] Number of items per page
      --q=<value>        Bitbucket query string to filter tags, e.g. name ~ "v1.2"
      --sort=<value>     Field to sort by, e.g. name (prefix with - to reverse)
      --toon             Format output as toon

DESCRIPTION
  List a repository's tags

EXAMPLES
  $ bb bb tag list my-workspace my-repo

  $ bb bb tag list my-workspace my-repo --pagelen 25 --page 2

  $ bb bb tag list my-workspace my-repo --sort name --q 'name ~ "v1"'
```

_See code: [src/commands/bb/tag/list.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/tag/list.ts)_

## `bb bb workspace WORKSPACE`

Get details of a specific workspace

```
USAGE
  $ bb bb workspace WORKSPACE [-p <value>] [--toon]

ARGUMENTS
  WORKSPACE  Workspace slug or UUID

FLAGS
  -p, --profile=<value>  Authentication profile name
      --toon             Format output as toon

DESCRIPTION
  Get details of a specific workspace

EXAMPLES
  $ bb bb workspace my-workspace
```

_See code: [src/commands/bb/workspace/index.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/workspace/index.ts)_

## `bb bb workspace list`

List all accessible workspaces

```
USAGE
  $ bb bb workspace list [--page <value>] [--pagelen <value>] [-p <value>] [--toon]

FLAGS
  -p, --profile=<value>  Authentication profile name
      --page=<value>     [default: 1] Page number
      --pagelen=<value>  [default: 10] Number of items per page
      --toon             Format output as toon

DESCRIPTION
  List all accessible workspaces

EXAMPLES
  $ bb bb workspace list
```

_See code: [src/commands/bb/workspace/list.ts](https://github.com/hesedcasa/bb/blob/v0.19.0/src/commands/bb/workspace/list.ts)_
<!-- commandsstop -->
