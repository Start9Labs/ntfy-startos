import { sdk } from '../../sdk'
import { i18n } from '../../i18n'
import {
  isAnonymous,
  listUsers,
  settingsFile,
  withMainSub,
  type NtfyPermission,
} from '../../utils'
import {
  existingTopicSelect,
  grantLabel,
  permissionLabel,
} from '../topicGrants'

const { InputSpec, Value, Variants } = sdk

const EVERYONE = 'everyone' // the name `ntfy access` takes for the anonymous user

const inputSpec = InputSpec.of({
  topic: Value.union({
    name: i18n('Topic'),
    description: i18n(
      '- Choose Existing: a topic or pattern that already has a grant, listed with its current anonymous permission\n- Enter New: any topic or pattern; * is a wildcard, so public_* matches every topic beginning with public_',
    ),
    default: 'existing',
    variants: Variants.of({
      existing: {
        name: i18n('Choose Existing'),
        spec: InputSpec.of({
          // "announcements — everyone: read-only"; only the anonymous grant,
          // since that is the one this action changes.
          pattern: existingTopicSelect((topic, grants) => {
            const anon = grants.find((g) => g.anonymous)
            return anon
              ? i18n('${topic} — ${grants}', {
                  topic,
                  grants: grantLabel(anon),
                })
              : i18n('${topic} — no anonymous grant', { topic })
          }),
        }),
      },
      new: {
        name: i18n('Enter New'),
        spec: InputSpec.of({
          pattern: Value.text({
            name: i18n('New Topic'),
            description: i18n(
              'A new topic or pattern to set anonymous access on. Use "*" as a wildcard.',
            ),
            required: true,
            default: null,
            placeholder: i18n('e.g. announcements or public_*'),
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
    }),
  }),
  permission: Value.select({
    name: i18n('New Permission'),
    description: i18n(
      'Replaces the current anonymous permission on the topic. This field always opens on Read Only, whatever is set now: Choose Existing lists the current permissions.\n- Read & Write: anyone can subscribe to the topic and publish to it\n- Read Only: anyone can subscribe; publishing needs a user with access\n- Write Only: anyone can publish; subscribing needs a user with access\n- Deny: no anonymous access, even where a broader wildcard grant allows it',
    ),
    default: 'read-only',
    values: {
      'read-write': i18n('Read & Write — anyone can subscribe and publish'),
      'read-only': i18n('Read Only — anyone can subscribe'),
      'write-only': i18n('Write Only — anyone can publish'),
      deny: i18n('Deny — no anonymous access'),
    },
  }),
})

export const setAnonymousTopicAccess = sdk.Action.withInput(
  'set-anonymous-topic-access',

  async ({ effects }) => ({
    name: i18n('Set Anonymous Topic Access'),
    description: i18n(
      'Grant or deny unauthenticated ("everyone") access to a topic. Use this to make a topic publicly readable, publicly writable, or to explicitly block anonymous access. After applying, the full list of topics with anonymous access is shown.',
    ),
    warning: null,
    allowedStatuses: 'only-running',
    group: i18n('Public Access'),
    visibility: 'enabled',
  }),

  inputSpec,

  async () => ({}),

  async ({ effects, input }) => {
    const { permission } = input

    const topic = input.topic.value.pattern

    if (topic === '_none') {
      throw new Error(
        i18n('No existing topics available — switch to "Enter New".'),
      )
    }

    await withMainSub(
      effects,
      'ntfy-set-anonymous-topic-access-sub',
      false,
      async (sub) => {
        const result = await sub.exec([
          'ntfy',
          'access',
          '--config',
          settingsFile,
          EVERYONE,
          topic,
          permission satisfies NtfyPermission,
        ])
        if (result.exitCode !== 0) {
          const detail = String(
            result.stderr || result.stdout || 'unknown error',
          )
          throw new Error(
            i18n('Failed to set anonymous access: ${detail}', { detail }),
          )
        }
      },
    )

    // Show all current anonymous grants so admins see the public-access picture.
    const users = await listUsers()
    const anon = users.find(isAnonymous)
    const grants = (anon?.grants ?? []).slice()
    grants.sort((a, b) => a.topic.localeCompare(b.topic))

    return {
      version: '1',
      title: i18n('Anonymous Access Updated'),
      message: i18n('"${topic}": ${perm} for everyone.', {
        topic,
        perm: permissionLabel(permission),
      }),
      result: {
        type: 'group',
        value: [
          {
            type: 'group',
            name: i18n('Current anonymous grants'),
            description:
              grants.length === 0
                ? i18n('No anonymous grants configured.')
                : grants.length === 1
                  ? i18n('1 topic with anonymous access.')
                  : i18n('${count} topics with anonymous access.', {
                      count: grants.length,
                    }),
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
