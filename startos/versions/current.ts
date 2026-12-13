import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.38.4:2',
  releaseNotes: {
    en_US:
      'Both topic-access actions show saved grants beside existing topics and patterns. You must choose a new permission before saving.',
    es_ES:
      'Las dos acciones de acceso a temas muestran los permisos guardados junto a los temas y patrones existentes. Debes elegir un permiso nuevo antes de guardar.',
    de_DE:
      'Beide Aktionen für den Themenzugriff zeigen gespeicherte Berechtigungen neben vorhandenen Themen und Mustern an. Vor dem Speichern musst du eine neue Berechtigung wählen.',
    pl_PL:
      'Obie akcje dostępu do tematów pokazują zapisane uprawnienia obok istniejących tematów i wzorców. Przed zapisaniem musisz wybrać nowe uprawnienie.',
    fr_FR:
      'Les deux actions d’accès aux sujets affichent les autorisations enregistrées à côté des sujets et modèles existants. Vous devez choisir une nouvelle autorisation avant d’enregistrer.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
