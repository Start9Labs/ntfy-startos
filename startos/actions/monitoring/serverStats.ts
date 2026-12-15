import { i18n } from '../../i18n'
import { sdk } from '../../sdk'
import { isAnonymous, listUsers, metricsListen, uiPort } from '../../utils'

// A plain (unlabelled) Prometheus sample: `name value`.
function parseMetric(text: string, name: string): number | null {
  const match = text.match(new RegExp(`^${name}\\s+(\\S+)`, 'm'))
  const n = match ? parseFloat(match[1]) : NaN
  return Number.isFinite(n) ? n : null
}

function fmtBytes(n: number | null): string | null {
  if (n === null) return null
  if (n >= 1_073_741_824) return `${(n / 1_073_741_824).toFixed(2)} GB`
  if (n >= 1_048_576) return `${(n / 1_048_576).toFixed(2)} MB`
  if (n >= 1024) return `${(n / 1024).toFixed(2)} KB`
  return `${n} B`
}

export const serverStats = sdk.Action.withoutInput(
  'server-stats',

  async ({ effects }) => ({
    name: i18n('Server Stats'),
    description: i18n(
      'View message counts, open subscriptions, accounts, attachment storage, and UnifiedPush publishes.',
    ),
    warning: null,
    allowedStatuses: 'only-running',
    group: i18n('Monitoring'),
    visibility: 'enabled',
  }),

  async ({ effects }) => {
    // Message totals survive restarts; Prometheus counters do not.
    const [statsRes, metricsRes] = await Promise.all([
      fetch(`http://localhost:${uiPort}/v1/stats`),
      fetch(`http://${metricsListen}/metrics`),
    ])
    if (!statsRes.ok) {
      throw new Error(
        i18n('Failed to fetch stats: HTTP ${status}', {
          status: statsRes.status,
        }),
      )
    }
    if (!metricsRes.ok) {
      throw new Error(
        i18n('Failed to fetch metrics: HTTP ${status}', {
          status: metricsRes.status,
        }),
      )
    }
    const stats = (await statsRes.json()) as { messages?: number }
    const metrics = await metricsRes.text()
    const metric = (name: string) => parseMetric(metrics, name)

    // Missing admin credentials do not block the public counters.
    let humans: number | null = null
    let publishers: number | null = null
    try {
      const users = (await listUsers()).filter((user) => !isAnonymous(user))
      publishers = users.filter((u) => u.username.startsWith('pkg_')).length
      humans = users.length - publishers
    } catch {}

    const single = (name: string, value: number | string | null) => ({
      type: 'single' as const,
      name,
      description: null,
      value:
        value === null
          ? i18n('n/a')
          : typeof value === 'number'
            ? Math.round(value).toLocaleString('en-US')
            : value,
      masked: false,
      copyable: false,
      qr: false,
      launchable: null,
    })
    const group = (name: string, value: ReturnType<typeof single>[]) => ({
      type: 'group' as const,
      name,
      description: null,
      value,
    })

    return {
      version: '1',
      title: i18n('NTFY Server Stats'),
      message: null,
      result: {
        type: 'group',
        value: [
          group(i18n('Messages'), [
            single(i18n('Published (all time)'), stats.messages ?? null),
            single(i18n('Cached'), metric('ntfy_messages_cached_total')),
            single(
              i18n('Failed since NTFY started'),
              metric('ntfy_messages_published_failure'),
            ),
          ]),
          group(i18n('Active Connections'), [
            single(i18n('Subscribers'), metric('ntfy_subscribers_total')),
            single(i18n('Topics'), metric('ntfy_topics_total')),
          ]),
          group(i18n('Accounts'), [
            single(i18n('Users'), humans),
            single(i18n('Publishers'), publishers),
          ]),
          group(i18n('Attachments'), [
            single(
              i18n('Storage used'),
              fmtBytes(metric('ntfy_attachments_total_size')),
            ),
          ]),
          group(i18n('UnifiedPush'), [
            single(
              i18n('Publishes since NTFY started'),
              metric('ntfy_unifiedpush_published_success'),
            ),
          ]),
        ],
      },
    }
  },
)
