import { sdk } from '../../sdk'
import { i18n } from '../../i18n'
import { listUsers } from '../../utils'
import {
  applyTopicGrant,
  existingTopicSelect,
  grantLabel,
  newPermissionSelect,
  permissionLabel,
} from '../topicGrants'

const { InputSpec, Value, Variants } = sdk

const inputSpec = InputSpec.of({
  username: Value.dynamicSelect(async () => {
    const users = (await listUsers()).filter(
      (u) => u.role === 'user' && !u.username.startsWith('pkg_'),
    )
    if (users.length === 0) {
      return {
        name: i18n('User'),
        warning: i18n(
          'No regular users exist. Create one with "Create User" first. For anonymous (public) access, use "Set Anonymous Topic Access".',
        ),
        default: '_none',
        values: { _none: i18n('No users') } as Record<string, string>,
        disabled: ['_none'],
      }
    }
    users.sort((a, b) => a.username.localeCompare(b.username))
    const values: Record<string, string> = {}
    for (const u of users) values[u.username] = u.username
    return {
      name: i18n('User'),
      description: i18n(
        'The user this grant applies to. For anonymous (public) access, use "Set Anonymous Topic Access" instead.',
      ),
      default: users[0].username,
      values,
    }
  }),
  topic: Value.union({
    name: i18n('Topic'),
    description: i18n(
      "- Choose Existing: a topic or pattern with at least one saved grant, showing all grants for that exact entry\n- Enter New: any topic or pattern; * is a wildcard, so alerts_* matches every topic beginning with alerts_\n- Personal Namespace: every topic beginning with the user's name and an underscore",
    ),
    default: 'existing',
    variants: Variants.of({
      existing: {
        name: i18n('Choose Existing'),
        spec: InputSpec.of({
          pattern: existingTopicSelect((grants) =>
            grants.map(grantLabel).join(', '),
          ),
        }),
      },
      new: {
        name: i18n('Enter New'),
        spec: InputSpec.of({
          pattern: Value.text({
            name: i18n('New Topic'),
            description: i18n(
              'A new topic or pattern to grant access to. Use "*" as a wildcard.',
            ),
            required: true,
            default: null,
            placeholder: i18n('e.g. alerts_* or announcements'),
            minLength: 1,
            maxLength: 64,
            patterns: [
              {
                regex: '^[a-zA-Z0-9_*-]+$',
                description: i18n(
                  'Topic may only contain letters, numbers, underscores, hyphens, and the wildcard "*".',
                ),
              },
            ],
            inputmode: 'text',
          }),
        }),
      },
      personal: {
        name: i18n('Personal Namespace ({username}_*)'),
        description: i18n(
          'Shortcut: grants access to the pattern "{username}_*" — any topic prefixed with the selected username followed by an underscore (e.g. alice_alerts, alice_reminders).',
        ),
        spec: InputSpec.of({}),
      },
    }),
  }),
  permission: newPermissionSelect({
    'read-write': i18n('Read & Write — subscribe and publish'),
    'read-only': i18n('Read Only — subscribe only'),
    'write-only': i18n('Write Only — publish only'),
    deny: i18n('Deny — no access'),
  }),
})

export const grantUserTopicAccess = sdk.Action.withInput(
  'grant-user-topic-access',

  async ({ effects }) => ({
    name: i18n('Grant User Topic Access'),
    description: i18n(
      "Grant, deny, or remove a user's permission on a topic or pattern. Removing a reservation owner's grant also removes its associated anonymous grant. After applying, the user's saved grants are shown.",
    ),
    warning: null,
    allowedStatuses: 'only-running',
    group: i18n('Users'),
    visibility: 'enabled',
  }),

  inputSpec,

  async () => ({}),

  async ({ input }) => {
    const { username, permission } = input

    if (username === '_none') {
      throw new Error(i18n('No users available.'))
    }

    const topic =
      input.topic.selection === 'personal'
        ? `${username}_*`
        : input.topic.value.pattern

    await applyTopicGrant(username, topic, permission)

    const updated = (await listUsers()).find((u) => u.username === username)
    const grants = updated?.grants ?? []
    grants.sort((a, b) => a.topic.localeCompare(b.topic))

    return {
      version: '1',
      title: i18n('Topic Access Updated'),
      message:
        permission === 'remove'
          ? i18n('Removed the grant for user "${username}" on "${topic}".', {
              username,
              topic,
            })
          : i18n('user "${username}": ${perm} on "${topic}".', {
              username,
              perm: permissionLabel(permission),
              topic,
            }),
      result: {
        type: 'group',
        value: [
          {
            type: 'group',
            name: i18n('Current grants for "${username}"', { username }),
            description:
              grants.length === 0
                ? i18n('No grants configured.')
                : grants.length === 1
                  ? i18n('1 grant.')
                  : i18n('${count} grants.', { count: grants.length }),
            value: grants.map((g) => ({
              type: 'single' as const,
              name: g.topic,
              description: null,
              value: permissionLabel(g.permission),
              masked: false,
              copyable: false,
              qr: false,
              launchable: null,
            })),
          },
        ],
      },
    }
  },
)
