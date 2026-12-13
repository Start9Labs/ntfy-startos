import { sdk } from '../sdk'
import { i18n } from '../i18n'
import { isAnonymous, listUsers, type NtfyPermission } from '../utils'

const { Value } = sdk

export const permissionLabel = (permission: NtfyPermission): string =>
  ({
    'read-write': i18n('read & write'),
    'read-only': i18n('read-only'),
    'write-only': i18n('write-only'),
    deny: i18n('denied'),
  })[permission]

export type TopicGrant = {
  username: string
  anonymous: boolean
  permission: NtfyPermission
}

// "alice: read-only", or "everyone: …" for the anonymous user.
export const grantLabel = (g: TopicGrant): string =>
  i18n('${holder}: ${perm}', {
    holder: g.anonymous ? i18n('everyone') : g.username,
    perm: permissionLabel(g.permission),
  })

// The "Choose Existing" picker of the topic-access actions: every topic or
// pattern that already has a grant, labelled by `label` with the grants on it.
// A form can't load the current permission into its Permission field, because
// that depends on which user and topic get picked, and the form is computed
// once, when it opens. So the topic list carries the current permissions.
export const existingTopicSelect = (
  label: (topic: string, grants: TopicGrant[]) => string,
) =>
  Value.dynamicSelect(async () => {
    const byTopic = new Map<string, TopicGrant[]>()
    for (const u of await listUsers()) {
      const anonymous = isAnonymous(u)
      for (const g of u.grants) {
        const grants = byTopic.get(g.topic) ?? []
        grants.push({
          username: u.username,
          anonymous,
          permission: g.permission,
        })
        byTopic.set(g.topic, grants)
      }
    }
    if (byTopic.size === 0) {
      return {
        name: i18n('Existing Topic'),
        warning: i18n(
          'No topics have been configured yet. Switch to "Enter New" to create the first grant.',
        ),
        default: '_none',
        values: { _none: i18n('No topics') } as Record<string, string>,
        disabled: ['_none'],
      }
    }
    const sorted = Array.from(byTopic.keys()).sort()
    const values: Record<string, string> = {}
    for (const topic of sorted) {
      // Named users alphabetically, then everyone.
      const grants = byTopic
        .get(topic)!
        .sort(
          (a, b) =>
            Number(a.anonymous) - Number(b.anonymous) ||
            a.username.localeCompare(b.username),
        )
      values[topic] = label(topic, grants)
    }
    return {
      name: i18n('Existing Topic'),
      default: sorted[0],
      values,
    }
  })
