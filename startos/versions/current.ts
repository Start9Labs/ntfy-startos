import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.38.4:1',
  releaseNotes: {
    en_US:
      'Fixed a possible hang during initial setup or user management. Stopping NTFY no longer waits for the web interface health check.',
    es_ES:
      'Se corrigió un posible bloqueo durante la configuración inicial o la gestión de usuarios. Al detenerse, NTFY ya no espera a que termine la comprobación del estado de la interfaz web.',
    de_DE:
      'Ein Fehler, durch den die Einrichtung oder die Benutzerverwaltung hängen bleiben konnte, wurde behoben. Beim Anhalten wartet NTFY nicht mehr auf die Statusprüfung der Weboberfläche.',
    pl_PL:
      'Naprawiono błąd, który mógł zawiesić konfigurację początkową lub zarządzanie użytkownikami. NTFY nie czeka już przy zatrzymywaniu na zakończenie sprawdzania stanu interfejsu WWW.',
    fr_FR:
      'Correction d’un blocage possible lors de la configuration initiale ou de la gestion des utilisateurs. NTFY s’arrête sans attendre la fin de la vérification de l’état de l’interface web.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
