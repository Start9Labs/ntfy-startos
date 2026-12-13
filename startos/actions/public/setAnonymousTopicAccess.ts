import { sdk } from '../../sdk'
import { i18n } from '../../i18n'
import { anonymousUsername, isAnonymous, listUsers } from '../../utils'
import {
  applyTopicGrant,
  existingTopicSelect,
  grantLabel,
  newPermissionSelect,
  permissionLabel,
} from '../topicGrants'

const { InputSpec, Value, Variants } = sdk

const inputSpec = InputSpec.of({
  topic: Value.union({
    name: i18n('Topic'),
    description: i18n(
      '- Choose Existing: a topic or pattern with at least one saved grant, showing any anonymous grant for that exact entry\n- Enter New: any topic or pattern; * is a wildcard, so public_* matches every topic beginning with public_',
    ),
    default: 'existing',
    variants: Variants.of({
      existing: {
        name: i18n('Choose Existing'),
        spec: InputSpec.of({
          pattern: existingTopicSelect((grants) => {
            const anon = grants.find((grant) => grant.anonymous)
            return anon ? grantLabel(anon) : i18n('no explicit anonymous grant')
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
  permission: newPermissionSelect({
    'read-write': i18n('Read & Write — anyone can subscribe and publish'),
    'read-only': i18n('Read Only — anyone can subscribe'),
    'write-only': i18n('Write Only — anyone can publish'),
    deny: i18n('Deny — no anonymous access'),
  }),
})

export const setAnonymousTopicAccess = sdk.Action.withInput(
  'set-anonymous-topic-access',

  async ({ effects }) => ({
    name: i18n('Set Anonymous Topic Access'),
    description: i18n(
      'Set or remove a saved grant for unauthenticated clients. Removing an entry can leave access through another matching grant. After applying, saved anonymous grants are shown, including denials.',
    ),
    warning: null,
    allowedStatuses: 'only-running',
    group: i18n('Public Access'),
    visibility: 'enabled',
  }),

  inputSpec,

  async () => ({}),

  async ({ input }) => {
    const { permission } = input
    const topic = input.topic.value.pattern

    await applyTopicGrant(anonymousUsername, topic, permission)

    const anon = (await listUsers()).find(isAnonymous)
    const grants = anon?.grants ?? []
    grants.sort((a, b) => a.topic.localeCompare(b.topic))

    return {
      version: '1',
      title: i18n('Anonymous Access Updated'),
      message:
        permission === 'remove'
          ? i18n('Removed the anonymous grant on "${topic}".', { topic })
          : i18n('"${topic}": ${perm} for unauthenticated clients.', {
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
                  ? i18n('1 grant.')
                  : i18n('${count} grants.', {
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
