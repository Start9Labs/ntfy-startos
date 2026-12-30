import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.41.0:0',
  releaseNotes: {
    en_US: `Updated ntfy to 2.41.0, which includes a security fix.

**Security**

- A crafted regular expression in a message template can no longer exhaust the server's memory.

**Features**

- The web app shows admins the ntfy version at the bottom of the sidebar.

**Fixes**

- Opening a protected topic by its URL in the web app asks for a login instead of showing a topic that never connects. If you are logged in without access to the topic, the web app says so.

[Full release notes](https://github.com/binwiederhier/ntfy/releases/tag/v2.41.0)`,
    es_ES: `Actualiza ntfy a 2.41.0, que incluye una corrección de seguridad.

**Seguridad**

- Una expresión regular manipulada en una plantilla de mensaje ya no puede agotar la memoria del servidor.

**Novedades**

- La aplicación web muestra a los administradores la versión de ntfy en la parte inferior de la barra lateral.

**Correcciones**

- Al abrir un tema protegido por su URL en la aplicación web, se pide iniciar sesión en lugar de mostrar un tema que nunca se conecta. Si has iniciado sesión sin acceso al tema, la aplicación web lo indica.

[Notas de la versión completas](https://github.com/binwiederhier/ntfy/releases/tag/v2.41.0)`,
    de_DE: `Aktualisiert ntfy auf 2.41.0 mit einer Sicherheitskorrektur.

**Sicherheit**

- Ein manipulierter regulärer Ausdruck in einer Nachrichtenvorlage kann den Arbeitsspeicher des Servers nicht mehr erschöpfen.

**Neuerungen**

- Die Web-App zeigt Administratoren die ntfy-Version unten in der Seitenleiste an.

**Fehlerbehebungen**

- Beim Öffnen eines geschützten Themas über seine URL fragt die Web-App nach einer Anmeldung, statt ein Thema anzuzeigen, das nie eine Verbindung herstellt. Wenn du angemeldet bist, aber keinen Zugriff auf das Thema hast, weist die Web-App darauf hin.

[Vollständige Versionshinweise](https://github.com/binwiederhier/ntfy/releases/tag/v2.41.0)`,
    pl_PL: `Aktualizuje ntfy do 2.41.0, wydania z poprawką bezpieczeństwa.

**Bezpieczeństwo**

- Spreparowane wyrażenie regularne w szablonie wiadomości nie może już wyczerpać pamięci serwera.

**Nowości**

- Aplikacja webowa pokazuje administratorom wersję ntfy na dole paska bocznego.

**Poprawki**

- Po otwarciu chronionego tematu przez jego URL aplikacja webowa prosi o zalogowanie, zamiast pokazywać temat, który nigdy się nie łączy. Jeśli zalogowany użytkownik nie ma dostępu do tematu, aplikacja o tym informuje.

[Pełne informacje o wydaniu](https://github.com/binwiederhier/ntfy/releases/tag/v2.41.0)`,
    fr_FR: `Met à jour ntfy vers 2.41.0, qui comprend un correctif de sécurité.

**Sécurité**

- Une expression régulière malveillante dans un modèle de message ne peut plus épuiser la mémoire du serveur.

**Nouveautés**

- L’application web affiche aux administrateurs la version de ntfy en bas de la barre latérale.

**Corrections**

- L’ouverture d’un sujet protégé par son URL dans l’application web demande une connexion au lieu d’afficher un sujet qui ne se connecte jamais. Si vous êtes connecté sans avoir accès au sujet, l’application web l’indique.

[Notes de version complètes](https://github.com/binwiederhier/ntfy/releases/tag/v2.41.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
