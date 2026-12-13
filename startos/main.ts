import { settingsYaml } from './fileModels/settings.yaml'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { mainMounts, settingsFile, uiPort, webAppDisabled } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting NTFY!'))

  const settings = await settingsYaml.read().const(effects)
  const webApp = settings?.['web-root'] !== webAppDisabled

  const appSub = sdk.SubContainer.of(
    effects,
    { imageId: 'main' },
    mainMounts(),
    'ntfy-main-sub',
  )

  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: appSub,
    exec: {
      command: ['ntfy', 'serve', '--config', settingsFile],
    },
    ready: {
      display: webApp ? i18n('Web Interface') : i18n('API'),
      fn: (signal) =>
        sdk.healthCheck.checkWebUrl(
          effects,
          `http://localhost:${uiPort}/v1/health`,
          {
            signal,
            successMessage: webApp
              ? i18n('The web interface is ready')
              : i18n('The API is ready'),
            errorMessage: webApp
              ? i18n('The web interface is not ready')
              : i18n('The API is not ready'),
          },
        ),
    },
    requires: [],
  })
})
