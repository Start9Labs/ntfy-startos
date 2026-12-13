import { settingsYaml } from '../fileModels/settings.yaml'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { attachmentExpiry, webAppDisabled } from '../utils'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  webApp: Value.toggle({
    name: i18n('Web App'),
    description: i18n(
      'Serve the NTFY web app at this address. The app keeps nothing on the server and every topic still needs a login, but anyone who reaches the address can load it and see that NTFY runs here. Turn it off if you use only the phone apps, scripts, and these actions; browser notifications, including the iOS Home Screen app, then stop working.',
    ),
    default: true,
    footnote: i18n('Default: enabled'),
  }),
  enableSignup: Value.toggle({
    name: i18n('Allow Self-Registration'),
    description: i18n(
      'When enabled, anyone reaching this server can register an account. New users have no topic access until the admin runs "Grant User Topic Access".',
    ),
    default: false,
    footnote: i18n('Default: disabled'),
  }),
  attachmentFileSizeLimit: Value.number({
    name: i18n('Max Attachment File Size'),
    description: i18n(
      'Larger attachments are rejected when published. Cannot be more than the total attachment storage limit.',
    ),
    required: false,
    default: null,
    min: 1,
    max: 4096,
    integer: true,
    units: 'MB',
    footnote: i18n('Default: 15 MB'),
  }),
  attachmentTotalSizeLimit: Value.number({
    name: i18n('Total Attachment Storage Limit'),
    description: i18n(
      'Server-wide cap on total attachment storage. New uploads are rejected when this limit is reached — regular notifications are not affected.',
    ),
    required: false,
    default: null,
    min: 100,
    max: 1000000,
    integer: true,
    units: 'MB',
    footnote: i18n('Default: 5000 MB (5 GB)'),
  }),
  visitorAttachmentLimit: Value.number({
    name: i18n('Per-User Attachment Quota'),
    description: i18n(
      'Maximum total attachment storage per user. Prevents any single user from consuming all attachment space.',
    ),
    required: false,
    default: null,
    min: 10,
    max: 100000,
    integer: true,
    units: 'MB',
    footnote: i18n('Default: 100 MB'),
  }),
  visitorDailyBandwidthLimit: Value.number({
    name: i18n('Per-User Daily Bandwidth'),
    description: i18n(
      'Daily traffic budget per user for attachment downloads and for cached messages replayed to a poll request. Requests past the budget are rejected until the next day.',
    ),
    required: false,
    default: null,
    min: 10,
    max: 1000000,
    integer: true,
    units: 'MB',
    footnote: i18n('Default: 500 MB'),
  }),
  cacheDuration: Value.number({
    name: i18n('Message Retention'),
    description: i18n(
      'How long messages, and the attachments they link to, are kept. Offline clients receive messages published within this window when they reconnect.',
    ),
    required: false,
    default: null,
    min: 1,
    max: 168,
    integer: true,
    units: 'hours',
    footnote: i18n('Default: 12 hours'),
  }),
  vapidEmail: Value.text({
    name: i18n('VAPID Contact Email'),
    description: i18n(
      'Contact identifier sent to browser push services with VAPID. Required by some push providers for reliable web push delivery.',
    ),
    required: false,
    default: null,
    placeholder: i18n('you@example.com'),
    maxLength: 254,
    patterns: [
      {
        regex: '^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$',
        description: i18n('Must be a valid email address'),
      },
    ],
    inputmode: 'email',
    footnote: i18n(
      'Default: a placeholder address (some push providers may rate-limit web push)',
    ),
  }),
  logLevel: Value.select({
    name: i18n('Log Level'),
    description: i18n(
      '- Trace: every internal step; very noisy, only while chasing a specific problem\n- Debug: detail on each request, for troubleshooting\n- Info: startup and notable events; right for everyday use\n- Warn: only problems that may need attention\n- Error: only failures',
    ),
    default: 'info',
    values: {
      trace: i18n('Trace'),
      debug: i18n('Debug'),
      info: i18n('Info'),
      warn: i18n('Warn'),
      error: i18n('Error'),
    },
    footnote: i18n('Default: info'),
  }),
})

export const configure = sdk.Action.withInput(
  'configure',

  async ({ effects }) => ({
    name: i18n('Configure'),
    description: i18n(
      'Configure NTFY server settings. Leave a field blank to use the upstream ntfy default. The service will restart to apply changes.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: i18n('General'),
    visibility: 'enabled',
  }),

  inputSpec,

  async ({ effects }) => {
    const s = await settingsYaml.read((s) => s).once()
    return {
      webApp: s?.['web-root'] !== webAppDisabled,
      enableSignup: s?.['enable-signup'] === true,
      attachmentFileSizeLimit: parseMegabytes(
        s?.['attachment-file-size-limit'],
      ),
      attachmentTotalSizeLimit: parseMegabytes(
        s?.['attachment-total-size-limit'],
      ),
      visitorAttachmentLimit: parseMegabytes(
        s?.['visitor-attachment-total-size-limit'],
      ),
      visitorDailyBandwidthLimit: parseMegabytes(
        s?.['visitor-attachment-daily-bandwidth-limit'],
      ),
      cacheDuration: parseHours(s?.['cache-duration']),
      vapidEmail: s?.['web-push-email-address'] ?? null,
      logLevel: s?.['log-level'] ?? 'info',
    }
  },

  async ({ effects, input }) => {
    if (
      input.attachmentFileSizeLimit != null &&
      input.attachmentTotalSizeLimit != null &&
      input.attachmentFileSizeLimit > input.attachmentTotalSizeLimit
    ) {
      throw new Error(
        i18n(
          'Per-file limit (${perFile} MB) cannot exceed total storage limit (${total} MB).',
          {
            perFile: input.attachmentFileSizeLimit,
            total: input.attachmentTotalSizeLimit,
          },
        ),
      )
    }
    if (
      input.visitorAttachmentLimit != null &&
      input.attachmentTotalSizeLimit != null &&
      input.visitorAttachmentLimit > input.attachmentTotalSizeLimit
    ) {
      throw new Error(
        i18n(
          'Per-user quota (${perUser} MB) cannot exceed total storage limit (${total} MB).',
          {
            perUser: input.visitorAttachmentLimit,
            total: input.attachmentTotalSizeLimit,
          },
        ),
      )
    }

    // Turning the app back on keeps a hand-set web-root such as /app.
    const webRoot =
      (await settingsYaml.read((s) => s['web-root']).once()) ?? undefined
    const cacheDuration = formatHours(input.cacheDuration)

    await settingsYaml.merge(effects, {
      'web-root': input.webApp
        ? webRoot === webAppDisabled
          ? undefined
          : webRoot
        : webAppDisabled,
      // Off removes the key: ntfy's own default is off.
      'enable-signup': input.enableSignup || undefined,
      'attachment-file-size-limit': formatMegabytes(
        input.attachmentFileSizeLimit,
      ),
      'attachment-total-size-limit': formatMegabytes(
        input.attachmentTotalSizeLimit,
      ),
      'visitor-attachment-total-size-limit': formatMegabytes(
        input.visitorAttachmentLimit,
      ),
      'visitor-attachment-daily-bandwidth-limit': formatMegabytes(
        input.visitorDailyBandwidthLimit,
      ),
      'cache-duration': cacheDuration,
      'attachment-expiry-duration': attachmentExpiry(cacheDuration),
      'web-push-email-address': input.vapidEmail?.trim() || undefined,
      'log-level': input.logLevel,
    })

    return {
      version: '1',
      title: i18n('Settings Updated'),
      message: i18n(
        'Settings saved. The service will restart to apply changes.',
      ),
      result: null,
    }
  },
)

function parseMegabytes(value: string | undefined): number | null {
  if (!value) return null
  const n = parseInt(value, 10)
  return Number.isFinite(n) ? n : null
}

function parseHours(value: string | undefined): number | null {
  if (!value) return null
  const n = parseInt(value, 10)
  return Number.isFinite(n) ? n : null
}

function formatMegabytes(value: number | null): string | undefined {
  return value == null ? undefined : `${value}m`
}

function formatHours(value: number | null): string | undefined {
  return value == null ? undefined : `${value}h`
}
