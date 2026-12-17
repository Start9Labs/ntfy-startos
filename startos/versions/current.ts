import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.38.4:3',
  releaseNotes: {
    en_US:
      'Provision Publisher now returns a `startos.internal` URL for publishing from other services on the same server.',
    es_ES:
      'Aprovisionar publicador devuelve ahora una URL `startos.internal` para publicar desde otros servicios del mismo servidor.',
    de_DE:
      '„Publisher bereitstellen“ gibt jetzt eine `startos.internal`-URL zum Veröffentlichen von anderen Diensten auf demselben Server zurück.',
    pl_PL:
      'Akcja „Utwórz publikującego” zwraca teraz adres URL `startos.internal` do publikowania z usług na tym samym serwerze.',
    fr_FR:
      'L’action « Provisionner un éditeur » renvoie désormais une URL `startos.internal` pour publier depuis d’autres services sur le même serveur.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
