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

/** A new permission, or `remove` to delete the saved grant. */
export type GrantChoice = NtfyPermission | 'remove'

export const newPermissionSelect = (values: Record<NtfyPermission, string>) =>
  Value.select({
    name: i18n('New Permission'),
    description: i18n(
      'Choose a permission for this exact topic or pattern. Remove deletes the saved grant without setting a Deny. Other matching grants can still apply.',
    ),
    default: null,
    values: {
      ...values,
      remove: i18n('Remove — delete this saved grant'),
    } satisfies Record<GrantChoice, string>,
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

type GrantTarget = { username: string; topic: string }

type GrantMutation =
  | { method: 'PUT'; grant: GrantTarget & { permission: NtfyPermission } }
  | { method: 'DELETE'; grant: GrantTarget }

async function mutateTopicGrant({ method, grant }: GrantMutation) {
  const { baseUrl, authHeader } = await adminAuth()
  const res = await fetch(`${baseUrl}/v1/users/access`, {
    method,
    headers: { Authorization: authHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify(grant),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    const detail =
      typeof body?.error === 'string' ? body.error : `HTTP ${res.status}`
    throw new Error(
      i18n('Failed to update topic access: ${detail}', { detail }),
    )
  }
}

/** Removing a reservation's owner grant also removes its anonymous grant. */
async function removeTopicGrant(target: GrantTarget): Promise<void> {
  const { username, topic } = target
  const holder = (await listUsers()).find((user) => user.username === username)
  if (!holder?.grants.some((grant) => grant.topic === topic)) {
    throw new Error(
      i18n('There is no saved grant on "${topic}" to remove.', { topic }),
    )
  }
  await mutateTopicGrant({ method: 'DELETE', grant: target })
}

/** Applies a grant choice without resolving CLI username aliases. */
export async function applyTopicGrant(
  username: string,
  topic: string,
  choice: GrantChoice,
): Promise<void> {
  // An empty pattern would reset the entire principal's ACL on DELETE.
  if (!topic || topic === noTopic) {
    throw new Error(
      i18n('No existing topics available — switch to "Enter New".'),
    )
  }
  if (choice === 'remove') return removeTopicGrant({ username, topic })
  await mutateTopicGrant({
    method: 'PUT',
    grant: { username, topic, permission: choice },
  })
}
