import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.38.4:0',
  releaseNotes: {
    en_US:
      'Updated NTFY to 2.38.4, a security release. A web push subscription stops receiving messages as soon as read access to its topic is revoked, and only its own browser or user can change or delete it. If an NTFY tab was open during the update, reload it before turning off web push while signed out. Full notes: https://github.com/binwiederhier/ntfy/releases/tag/v2.38.4',
    es_ES:
      'NTFY actualizado a 2.38.4, una versión de seguridad. Una suscripción web push deja de recibir mensajes en cuanto se revoca el acceso de lectura a su tema, y solo su propio navegador o usuario puede modificarla o eliminarla. Si dejaste una pestaña de NTFY abierta durante la actualización, recárgala antes de desactivar las notificaciones web push sin iniciar sesión. Notas completas: https://github.com/binwiederhier/ntfy/releases/tag/v2.38.4',
    de_DE:
      'NTFY auf 2.38.4 aktualisiert, ein Sicherheitsrelease. Ein Web-Push-Abonnement erhält keine Nachrichten mehr, sobald der Lesezugriff auf sein Thema entzogen wird, und nur der eigene Browser oder Benutzer kann es ändern oder löschen. Wenn ein NTFY-Tab während des Updates geöffnet war, muss er neu geladen werden, bevor sich Web-Push ohne Anmeldung deaktivieren lässt. Vollständige Hinweise: https://github.com/binwiederhier/ntfy/releases/tag/v2.38.4',
    pl_PL:
      'Zaktualizowano NTFY do wersji 2.38.4, wydania z poprawkami bezpieczeństwa. Subskrypcja web push przestaje otrzymywać wiadomości, gdy tylko zostanie cofnięty dostęp do odczytu jej tematu, a zmienić lub usunąć ją może tylko jej własna przeglądarka lub użytkownik. Jeśli karta NTFY była otwarta podczas aktualizacji, odśwież ją przed wyłączeniem powiadomień web push bez logowania. Pełne informacje: https://github.com/binwiederhier/ntfy/releases/tag/v2.38.4',
    fr_FR:
      "Mise à jour de NTFY vers 2.38.4, une version de sécurité. Un abonnement web push cesse de recevoir des messages dès que l'accès en lecture à son sujet est révoqué, et seuls son propre navigateur ou son utilisateur peuvent le modifier ou le supprimer. Si un onglet NTFY est resté ouvert pendant la mise à jour, rechargez-le avant de désactiver les notifications web push sans être connecté. Notes complètes : https://github.com/binwiederhier/ntfy/releases/tag/v2.38.4",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
