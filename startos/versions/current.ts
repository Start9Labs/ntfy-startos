import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.39.0:0',
  releaseNotes: {
    en_US: `Updated ntfy to 2.39.0, which includes security fixes.

**Security**

- A crafted message template can no longer crash the server.
- Changing the email address of an account now requires its current password.

**Features**

- Browser notifications show the icon of the message instead of the ntfy logo.

**Fixes**

- Topics load and new messages appear again in the web app on Firefox 163 and newer.
- A message of exactly 4,096 bytes arrives as text instead of as an attachment.

[Full release notes](https://github.com/binwiederhier/ntfy/releases/tag/v2.39.0)`,
    es_ES: `Actualiza ntfy a 2.39.0, que incluye correcciones de seguridad.

**Seguridad**

- Una plantilla de mensaje manipulada ya no puede bloquear el servidor.
- Cambiar la dirección de correo de una cuenta requiere ahora su contraseña actual.

**Novedades**

- Las notificaciones del navegador muestran el icono del mensaje en lugar del logotipo de ntfy.

**Correcciones**

- Los temas se cargan y los mensajes nuevos vuelven a aparecer en la aplicación web con Firefox 163 y posteriores.
- Un mensaje de exactamente 4096 bytes llega como texto en lugar de como adjunto.

[Notas de la versión completas](https://github.com/binwiederhier/ntfy/releases/tag/v2.39.0)`,
    de_DE: `Aktualisiert ntfy auf 2.39.0 mit Sicherheitskorrekturen.

**Sicherheit**

- Eine manipulierte Nachrichtenvorlage kann den Server nicht mehr zum Absturz bringen.
- Das Ändern der E-Mail-Adresse eines Kontos erfordert jetzt dessen aktuelles Passwort.

**Neuerungen**

- Browser-Benachrichtigungen zeigen das Symbol der Nachricht statt des ntfy-Logos.

**Fehlerbehebungen**

- In der Web-App werden Themen mit Firefox 163 und neuer wieder geladen und neue Nachrichten wieder angezeigt.
- Eine Nachricht von genau 4.096 Byte kommt als Text statt als Anhang an.

[Vollständige Versionshinweise](https://github.com/binwiederhier/ntfy/releases/tag/v2.39.0)`,
    pl_PL: `Aktualizuje ntfy do 2.39.0, wydania z poprawkami bezpieczeństwa.

**Bezpieczeństwo**

- Spreparowany szablon wiadomości nie może już spowodować awarii serwera.
- Zmiana adresu e-mail konta wymaga teraz jego aktualnego hasła.

**Nowości**

- Powiadomienia przeglądarki pokazują ikonę wiadomości zamiast logo ntfy.

**Poprawki**

- W aplikacji webowej w Firefoksie 163 i nowszych tematy znów się wczytują, a nowe wiadomości znów się pojawiają.
- Wiadomość o rozmiarze dokładnie 4096 bajtów dociera jako tekst, a nie jako załącznik.

[Pełne informacje o wydaniu](https://github.com/binwiederhier/ntfy/releases/tag/v2.39.0)`,
    fr_FR: `Met à jour ntfy vers 2.39.0, qui comprend des correctifs de sécurité.

**Sécurité**

- Un modèle de message malveillant ne peut plus faire planter le serveur.
- Changer l’adresse e-mail d’un compte exige désormais son mot de passe actuel.

**Nouveautés**

- Les notifications du navigateur affichent l’icône du message au lieu du logo ntfy.

**Corrections**

- Dans l’application web, les sujets se chargent et les nouveaux messages s’affichent à nouveau avec Firefox 163 et versions ultérieures.
- Un message d’exactement 4 096 octets arrive sous forme de texte et non de pièce jointe.

[Notes de version complètes](https://github.com/binwiederhier/ntfy/releases/tag/v2.39.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
