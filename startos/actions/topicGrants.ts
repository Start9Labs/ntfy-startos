import { sdk } from '../sdk'
import { i18n } from '../i18n'
import {
  adminAuth,
  anonymousUsername,
  isAnonymous,
  listUsers,
  type NtfyPermission,
} from '../utils'

const { Value } = sdk
const noTopic = '(none)'

const permissionLabels: Record<NtfyPermission, string> = {
  'read-write': i18n('read & write'),
  'read-only': i18n('read-only'),
  'write-only': i18n('write-only'),
  deny: i18n('denied'),
}

export const permissionLabel = (permission: NtfyPermission): string =>
  permissionLabels[permission]

export const newPermissionSelect = (values: Record<NtfyPermission, string>) =>
  Value.select({
    name: i18n('New Permission'),
    description: i18n(
      'Choose the permission to set for this exact topic or pattern.',
    ),
    default: null,
    values,
  })

type TopicGrant = {
  holder: string
  anonymous: boolean
  permission: NtfyPermission
}

export const grantLabel = (grant: TopicGrant): string =>
  i18n('${holder}: ${perm}', {
    holder: grant.holder,
    perm: permissionLabel(grant.permission),
  })

/** Labels show saved grants for the exact pattern, not effective access. */
export const existingTopicSelect = (
  summarizeGrants: (grants: readonly TopicGrant[]) => string,
) =>
  Value.dynamicSelect(async () => {
    const name = i18n('Existing Topic')
    const users = await listUsers()
    users.sort(
      (a, b) =>
        Number(isAnonymous(a)) - Number(isAnonymous(b)) ||
        a.username.localeCompare(b.username),
    )
    const byTopic = new Map<string, TopicGrant[]>()
    for (const user of users) {
      const anonymous = isAnonymous(user)
      const holder = anonymous
        ? i18n('everyone (${username})', { username: anonymousUsername })
        : user.username
      for (const { topic, permission } of user.grants) {
        const grants = byTopic.get(topic) ?? []
        grants.push({ holder, anonymous, permission })
        byTopic.set(topic, grants)
      }
    }
    if (byTopic.size === 0) {
      return {
        name,
        warning: i18n(
          'No topics have been configured yet. Switch to "Enter New" to create the first grant.',
        ),
        default: noTopic,
        values: { [noTopic]: i18n('No topics') } as Record<string, string>,
        disabled: [noTopic],
      }
    }
    const topics = [...byTopic].sort(([a], [b]) => a.localeCompare(b))
    return {
      name,
      default: topics[0][0],
      values: Object.fromEntries(
        topics.map(([topic, grants]) => [
          topic,
          i18n('${topic} — ${grants}', {
            topic,
            grants: summarizeGrants(grants),
          }),
        ]),
      ),
    }
  })

/** Updates a grant without applying CLI username aliases. */
export const setTopicGrant = async (
  username: string,
  topic: string,
  permission: NtfyPermission,
): Promise<void> => {
  if (topic === noTopic) {
    throw new Error(
      i18n('No existing topics available — switch to "Enter New".'),
    )
  }

  const { baseUrl, authHeader } = await adminAuth()
  const res = await fetch(`${baseUrl}/v1/users/access`, {
    method: 'PUT',
    headers: { Authorization: authHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, topic, permission }),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    const detail =
      typeof body?.error === 'string' ? body.error : `HTTP ${res.status}`
    throw new Error(i18n('Failed to set topic access: ${detail}', { detail }))
  }
}
