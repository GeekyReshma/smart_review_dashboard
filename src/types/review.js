/**
 * @typedef {'pending' | 'reviewed'} ReviewStatus
 * @typedef {'high' | 'medium' | 'low'} ReviewPriority
 * @typedef {'Slack' | 'Email' | 'Support' | 'Monitoring' | 'User Report'} ReviewSource
 */

/**
 * Raw review item from fixture / API.
 * @typedef {Object} ReviewItem
 * @property {string} id
 * @property {string} title
 * @property {string} summary
 * @property {string} description
 * @property {ReviewStatus} status
 * @property {ReviewPriority} priority
 * @property {ReviewSource} source
 * @property {string | null} owner
 * @property {string[]} tags
 * @property {string} createdAt
 * @property {number} score
 */

/**
 * @typedef {ReviewItem & { snoozed?: boolean, escalated?: boolean, note?: string }} ReviewItemState
 */

export {}
