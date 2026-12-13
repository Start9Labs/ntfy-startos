import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import {
  attachmentDir,
  authFile,
  cacheFile,
  metricsListen,
  uiPort,
  webPushFile,
} from '../utils'

export const webAppDisabled = 'disable'

// ntfy refuses to start with partial web-push config, so a blank Configure
// field falls back to this placeholder.
export const placeholderVapidEmail = 'admin@ntfy.local'

export const webAppEnabled = (settings: { 'web-root'?: string } | null) =>
  settings?.['web-root'] !== webAppDisabled

const defaultCacheDuration = '12h'
const defaultAttachmentWindow = '12h'
const secondsPerUnit: Record<string, number> = {
  d: 86400,
  h: 3600,
  m: 60,
  s: 1,
  ms: 1e-3,
  us: 1e-6,
  µs: 1e-6,
  μs: 1e-6,
  ns: 1e-9,
}

/** Converts an ntfy duration to hours; does not validate it. */
export function durationHours(value: string): number {
  let seconds = 0
  for (const [, quantity, unit] of value
    .toLowerCase()
    .matchAll(/(\d+(?:\.\d*)?|\.\d+)\s*(ns|[uµμ]s|ms|[dhms])[a-z]*/g)) {
    seconds += Number(quantity) * secondsPerUnit[unit]
  }
  return (value.startsWith('-') ? -seconds : seconds) / secondsPerUnit.h
}

const optionalDuration = z
  .union([z.string(), z.literal(0).transform(() => '0')])
  .optional()
  .catch(undefined)

const rawSettings = z.looseObject({
  // --- Tier 1: enforced by the package ---
  'listen-http': z.literal(`:${uiPort}`).catch(`:${uiPort}`),
  'cache-file': z.literal(cacheFile).catch(cacheFile),
  'auth-file': z.literal(authFile).catch(authFile),
  'auth-default-access': z.literal('deny-all').catch('deny-all'),
  'behind-proxy': z.literal(true).catch(true),
  'enable-login': z.literal(true).catch(true),
  'enable-metrics': z.literal(true).catch(true),
  'metrics-listen-http': z.literal(metricsListen).catch(metricsListen),
  'attachment-cache-dir': z.literal(attachmentDir).catch(attachmentDir),
  'web-push-file': z.literal(webPushFile).catch(webPushFile),

  // --- Package-generated secrets (required; seeded on install) ---
  'web-push-public-key': z.string(),
  'web-push-private-key': z.string(),

  // --- Tier 2: we override upstream (seeded on install) ---
  'attachment-expiry-duration': z.string().catch(defaultAttachmentWindow),
  attachment_expiry_duration: optionalDuration,
  X: optionalDuration,
  // Upstream default: none. ntfy refuses to start with partial web-push config,
  // so we provide a placeholder email to satisfy it — users override via Configure.
  'web-push-email-address': z.string().catch(placeholderVapidEmail),

  // --- Tier 3: upstream defaults kept (absent in file → ntfy uses its own) ---
  'base-url': z.string().optional().catch(undefined),
  'web-root': z.string().optional().catch(undefined),
  web_root: z.string().optional().catch(undefined),
  'enable-signup': z.boolean().optional().catch(undefined),
  enable_signup: z.boolean().optional().catch(undefined),
  'attachment-file-size-limit': z.string().optional().catch(undefined),
  'attachment-total-size-limit': z.string().optional().catch(undefined),
  'visitor-attachment-total-size-limit': z.string().optional().catch(undefined),
  'visitor-attachment-daily-bandwidth-limit': z
    .string()
    .optional()
    .catch(undefined),
  'cache-duration': optionalDuration,
  cache_duration: optionalDuration,
  b: optionalDuration,
  'log-level': z
    .enum(['trace', 'debug', 'info', 'warn', 'error'])
    .optional()
    .catch(undefined),
})

// ntfy applies YAML aliases after their canonical keys.
const shape = rawSettings.transform(
  ({
    web_root,
    enable_signup,
    cache_duration,
    b,
    attachment_expiry_duration,
    X,
    ...settings
  }) => ({
    ...settings,
    'web-root': web_root ?? settings['web-root'],
    'enable-signup': enable_signup ?? settings['enable-signup'],
    'cache-duration': b ?? cache_duration ?? settings['cache-duration'],
    'attachment-expiry-duration':
      X ?? attachment_expiry_duration ?? settings['attachment-expiry-duration'],
  }),
)

/** Preserves the upload window when message retention is shorter. */
export function effectiveAttachmentExpiry(
  settings: z.output<typeof shape> | null,
): string {
  const retention = settings?.['cache-duration'] ?? defaultCacheDuration
  const window =
    settings?.['attachment-expiry-duration'] ?? defaultAttachmentWindow
  return durationHours(retention) > durationHours(window) ? retention : window
}

export const settingsYaml = FileHelper.yaml(
  { base: sdk.volumes.main, subpath: 'settings.yaml' },
  shape,
)
