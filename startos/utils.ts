import { SubContainer, T, utils } from '@start9labs/start-sdk'
import { sdk } from './sdk'
import { storeJson } from './fileModels/store.json'

export const uiPort = 80
export const metricsListen = '127.0.0.1:9090'
export const dataDir = '/data'

// Host id (the `sdk.MultiHost.of` group) vs. the interface id exported on it —
// distinct ids, both needed for `sdk.host.getOwn` lookups.
export const uiHostId = 'ui-multi'
export const uiInterfaceId = 'ui'

export const authFile = `${dataDir}/auth.db`
export const cacheFile = `${dataDir}/cache.db`
export const webPushFile = `${dataDir}/webpush.db`
export const attachmentDir = `${dataDir}/attachments`
export const settingsFile = `${dataDir}/settings.yaml`

// The `web-root` value that turns ntfy's web app off.
export const webAppDisabled = 'disable'

// Attachments live as long as the messages that link them: ntfy deletes an
// attachment at whichever of the two durations is shorter. Blank retention
// means ntfy's own 12h default.
export const attachmentExpiry = (cacheDuration: string | undefined): string =>
  cacheDuration ?? '12h'

export const randomPassword = {
  charset: 'a-z,A-Z,1-9',
  len: 22,
}

export function generateAdminPassword(): string {
  return utils.getDefaultString(randomPassword)
}

export const mainMounts = (readonly = false) =>
  sdk.Mounts.of().mountVolume({
    volume: sdk.volumes.main,
    subpath: null,
    mountpoint: dataDir,
    readonly,
  })

export const withMainSub = <R>(
  effects: T.Effects,
  name: string,
  readonly: boolean,
  fn: (sub: SubContainer<typeof sdk.manifest>) => Promise<R>,
): Promise<R> =>
  sdk.SubContainer.withTemp(
    effects,
    { imageId: 'main' },
    mainMounts(readonly),
    name,
    fn,
  )

export const adminAuth = async (): Promise<{
  baseUrl: string
  authHeader: string
}> => {
  const token = await storeJson.read((s) => s.adminToken).once()
  if (!token) {
    throw new Error('Admin token not found. Run "Set Admin Password" first.')
  }
  return {
    baseUrl: `http://localhost:${uiPort}`,
    authHeader: `Bearer ${token}`,
  }
}

export const anonymousUsername = '*'

export type NtfyPermission = 'read-write' | 'read-only' | 'write-only' | 'deny'
type NtfyApiPermission = Exclude<NtfyPermission, 'deny'> | 'deny-all'

export type NtfyUser = {
  username: string
  role: 'admin' | 'user' | 'anonymous'
  tier: string
  grants: Array<{ topic: string; permission: NtfyPermission }>
}

export const listUsers = async (): Promise<NtfyUser[]> => {
  const { baseUrl, authHeader } = await adminAuth()
  const res = await fetch(`${baseUrl}/v1/users`, {
    headers: { Authorization: authHeader },
  })
  if (!res.ok) {
    throw new Error(`Failed to list users: HTTP ${res.status}`)
  }
  const raw = (await res.json()) as Array<
    Partial<Omit<NtfyUser, 'grants'>> & {
      grants?: Array<{ topic: string; permission: NtfyApiPermission }>
    }
  >
  return raw.map((u) => ({
    username: u.username ?? '',
    role: u.role ?? 'user',
    tier: u.tier ?? '',
    grants: (u.grants ?? []).map((g) => ({
      topic: g.topic,
      permission: g.permission === 'deny-all' ? 'deny' : g.permission,
    })),
  }))
}

export const isAnonymous = (u: NtfyUser): boolean =>
  u.role === 'anonymous' || u.username === anonymousUsername
