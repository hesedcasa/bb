import {type ApiResult, type AuthConfig, createApiClient} from '@hesed/plugin-lib'

import {BitbucketApi} from './bitbucket-api.js'

const {clearClients, getClient} = createApiClient('Bitbucket', (config: AuthConfig) => new BitbucketApi(config))

export {clearClients}

export async function testConnection(config: AuthConfig): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.testConnection()
}

export async function listWorkspaces(config: AuthConfig, page = 1, pagelen = 10): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listWorkspaces(page, pagelen)
}

export async function getWorkspace(config: AuthConfig, workspace: string): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getWorkspace(workspace)
}

// eslint-disable-next-line max-params
export async function listRepositories(
  config: AuthConfig,
  workspace: string,
  page = 1,
  pagelen = 10,
  role?: string,
  q?: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listRepositories(workspace, page, pagelen, role, q)
}

/**
 * Get repository details
 *
 * `config` may be undefined for anonymous lookup (used by the profile-less
 * `repo clone` fallback). The anonymous client is instantiated directly so it
 * never touches the profile-client cache — an undefined config must not evict
 * or reuse the cached authenticated client.
 */
export async function getRepository(config: AuthConfig | undefined, workspace: string, repoSlug: string): Promise<ApiResult> {
  const bb = config ? await getClient(config) : new BitbucketApi()
  return bb.getRepository(workspace, repoSlug)
}

/**
 * Get the authenticated user
 *
 * Used by `repo clone` to resolve the Bitbucket account name for git
 * authentication: the git endpoint rejects the profile email as username,
 * while the API accepts it, so the account name is resolved with this
 * endpoint (which works with email + API token) before cloning.
 */
export async function getCurrentUser(config: AuthConfig): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getCurrentUser()
}

export async function getCommit(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  commitSha: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getCommit(workspace, repoSlug, commitSha)
}

// eslint-disable-next-line max-params
export async function getDiffstat(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  spec: string,
  page = 1,
  pagelen = 500,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getDiffstat(workspace, repoSlug, spec, page, pagelen)
}

export async function getBranch(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  branch: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getBranch(workspace, repoSlug, branch)
}

export async function listBranches(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  options: {page?: number; pagelen?: number; q?: string; sort?: string} = {},
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listBranches(workspace, repoSlug, options)
}

export async function createBranch(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  options: {name: string; targetHash: string},
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.createBranch(workspace, repoSlug, options)
}

export async function getTag(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  name: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getTag(workspace, repoSlug, name)
}

export async function listTags(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  options: {page?: number; pagelen?: number; q?: string; sort?: string} = {},
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listTags(workspace, repoSlug, options)
}

export async function createTag(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  options: {name: string; targetHash: string},
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.createTag(workspace, repoSlug, options)
}

export async function deleteTag(config: AuthConfig, workspace: string, repoSlug: string, name: string): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.deleteTag(workspace, repoSlug, name)
}

// eslint-disable-next-line max-params
export async function listCommits(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  page = 1,
  pagelen = 10,
  include?: string[],
  exclude?: string[],
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listCommits(workspace, repoSlug, page, pagelen, include, exclude)
}

export async function createRepository(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  options?: {description?: string; isPrivate?: boolean; language?: string; projectKey?: string},
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.createRepository(workspace, repoSlug, options)
}

// eslint-disable-next-line max-params
export async function deletePullRequestComment(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  commentId: number,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.deletePullRequestComment(workspace, repoSlug, pullRequestId, commentId)
}

export async function deleteRepository(config: AuthConfig, workspace: string, repoSlug: string): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.deleteRepository(workspace, repoSlug)
}

// eslint-disable-next-line max-params
export async function listPullRequests(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  state?: string,
  page = 1,
  pagelen = 10,
  q?: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listPullRequests(workspace, repoSlug, state, page, pagelen, q)
}

export async function getPullRequest(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getPullRequest(workspace, repoSlug, pullRequestId)
}

// eslint-disable-next-line max-params
export async function createPullRequest(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  title: string,
  sourceBranch: string,
  destinationBranch: string,
  description?: string,
  reviewers?: string[],
  shouldAutoAddReviewers = true,
  isDraft = false,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.createPullRequest(
    workspace,
    repoSlug,
    title,
    sourceBranch,
    destinationBranch,
    description,
    reviewers,
    shouldAutoAddReviewers,
    isDraft,
  )
}

// eslint-disable-next-line max-params
export async function updatePullRequest(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  fields: Record<string, unknown>,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.updatePullRequest(workspace, repoSlug, pullRequestId, fields)
}

// eslint-disable-next-line max-params
export async function updatePullRequestComment(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  commentId: number,
  content: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.updatePullRequestComment(workspace, repoSlug, pullRequestId, commentId, content)
}

// eslint-disable-next-line max-params
export async function resolvePullRequestComment(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  commentId: number,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.resolvePullRequestComment(workspace, repoSlug, pullRequestId, commentId)
}

// eslint-disable-next-line max-params
export async function mergePullRequest(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  mergeStrategy?: string,
  shouldCloseSrcBranch?: boolean,
  message?: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.mergePullRequest(workspace, repoSlug, pullRequestId, mergeStrategy, shouldCloseSrcBranch, message)
}

// eslint-disable-next-line max-params
export async function createPullRequestComment(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  content: string,
  inline?: {line: number; path: string},
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.createPullRequestComment(workspace, repoSlug, pullRequestId, content, inline)
}

export async function declinePullRequest(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.declinePullRequest(workspace, repoSlug, pullRequestId)
}

export async function approvePullRequest(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.approvePullRequest(workspace, repoSlug, pullRequestId)
}

export async function getPullRequestDiff(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getPullRequestDiff(workspace, repoSlug, pullRequestId)
}

export async function unapprovePullRequest(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.unapprovePullRequest(workspace, repoSlug, pullRequestId)
}

// eslint-disable-next-line max-params
export async function listPullRequestComments(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  page = 1,
  pagelen = 10,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listPullRequestComments(workspace, repoSlug, pullRequestId, page, pagelen)
}

// eslint-disable-next-line max-params
export async function listPullRequestCommits(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  pagelen = 10,
  page?: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listPullRequestCommits(workspace, repoSlug, pullRequestId, pagelen, page)
}

// eslint-disable-next-line max-params
export async function listPullRequestActivity(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  page = 1,
  pagelen = 10,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listPullRequestActivity(workspace, repoSlug, pullRequestId, page, pagelen)
}

// eslint-disable-next-line max-params
export async function replyToPullRequestComment(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pullRequestId: number,
  commentId: number,
  content: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.replyToPullRequestComment(workspace, repoSlug, pullRequestId, commentId, content)
}

// eslint-disable-next-line max-params
export async function listPipelines(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  page = 1,
  pagelen = 10,
  sort?: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listPipelines(workspace, repoSlug, page, pagelen, sort)
}

export async function getPipeline(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pipelineUuid: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getPipeline(workspace, repoSlug, pipelineUuid)
}

/**
 * List the steps of a pipeline
 *
 * Returns a single page of the collection, pagination metadata included.
 */
// eslint-disable-next-line max-params
export async function listPipelineSteps(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pipelineUuid: string,
  page = 1,
  pagelen = 10,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.listPipelineSteps(workspace, repoSlug, pipelineUuid, page, pagelen)
}

/**
 * Get a pipeline step's build log
 *
 * The log is plain text and is returned unmodified in `ApiResult.data`.
 */
// eslint-disable-next-line max-params
export async function getPipelineStepLog(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  pipelineUuid: string,
  stepUuid: string,
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.getPipelineStepLog(workspace, repoSlug, pipelineUuid, stepUuid)
}

export async function triggerPipeline(
  config: AuthConfig,
  workspace: string,
  repoSlug: string,
  target: {refName: string; refType: string; selector?: {pattern?: string; type?: string}},
): Promise<ApiResult> {
  const bb = await getClient(config)
  return bb.triggerPipeline(workspace, repoSlug, target)
}
