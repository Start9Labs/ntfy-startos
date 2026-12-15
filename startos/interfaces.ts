import { settingsYaml, webAppEnabled } from './fileModels/settings.yaml'
import { i18n } from './i18n'
import { primaryUrl } from './primaryUrl'
import { sdk } from './sdk'
import { uiHostId, uiInterfaceId, uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const webApp = (await settingsYaml.read(webAppEnabled).const(effects)) ?? true

  const uiMulti = sdk.MultiHost.of(effects, uiHostId)
  const uiMultiOrigin = await uiMulti.bindPort(uiPort, {
    protocol: 'http',
  })
  const ui = sdk.createInterface(effects, {
    name: webApp ? i18n('Web UI') : i18n('API'),
    id: uiInterfaceId,
    description: webApp
      ? i18n('The web interface of NTFY')
      : i18n(
          'The NTFY API, for the phone apps and scripts. The web app is turned off in Configure.',
        ),
    type: webApp ? 'ui' : 'api',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
    preferredLauncherAddress: await primaryUrl.bestUsable(effects).const(),
  })

  const uiReceipt = await uiMultiOrigin.export([ui])

  return [uiReceipt]
})
