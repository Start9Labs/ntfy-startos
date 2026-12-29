import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.40.0:0',
  releaseNotes: {
    en_US: `Updated ntfy to 2.40.0, which includes security fixes.

**Security**

- Emailed password reset links stop working once the account's password or recovery email address changes.
- If you use the ntfy command-line client on another computer, update it there too: \`ntfy subscribe --poll --from-config\` could send one subscription's credentials to the others, including topics on other servers.

**Features**

- Search notifications by title, message and tags in the web app, with the search icon or Ctrl+F.

**Fixes**

- Web push notifications arrive in Firefox for Android.
- A long message no longer unsubscribes a topic's browsers from web push. Its text is shortened in the notification.
- Publishing a message over the size limit as JSON delivers it as an attachment instead of failing.
- Durations with uppercase units, such as \`2D\`, are accepted.

[Full release notes](https://github.com/binwiederhier/ntfy/releases/tag/v2.40.0)`,
    es_ES: `Actualiza ntfy a 2.40.0, que incluye correcciones de seguridad.

**Seguridad**

- Los enlaces para restablecer la contraseña enviados por correo dejan de funcionar cuando cambia la contraseña o la dirección de correo de recuperación de la cuenta.
- Si usas el cliente de línea de comandos de ntfy en otro equipo, actualízalo también allí: \`ntfy subscribe --poll --from-config\` podía enviar las credenciales de una suscripción a las demás, incluidos temas de otros servidores.

**Novedades**

- Busca notificaciones por título, mensaje y etiquetas en la aplicación web, con el icono de búsqueda o Ctrl+F.

**Correcciones**

- Las notificaciones push web llegan a Firefox para Android.
- Un mensaje largo ya no cancela la suscripción push web de los navegadores de un tema. Su texto se acorta en la notificación.
- Publicar como JSON un mensaje que supera el límite de tamaño lo entrega como adjunto en lugar de fallar.
- Se aceptan duraciones con unidades en mayúsculas, como \`2D\`.

[Notas de la versión completas](https://github.com/binwiederhier/ntfy/releases/tag/v2.40.0)`,
    de_DE: `Aktualisiert ntfy auf 2.40.0 mit Sicherheitskorrekturen.

**Sicherheit**

- Per E-Mail verschickte Links zum Zurücksetzen des Passworts funktionieren nicht mehr, sobald sich das Passwort oder die Wiederherstellungs-E-Mail-Adresse des Kontos ändert.
- Wenn du den ntfy-Kommandozeilen-Client auf einem anderen Computer verwendest, aktualisiere ihn auch dort: \`ntfy subscribe --poll --from-config\` konnte die Zugangsdaten eines Abonnements an die anderen senden, auch an Themen auf anderen Servern.

**Neuerungen**

- Durchsuche Benachrichtigungen in der Web-App nach Titel, Nachricht und Tags, über das Suchsymbol oder mit Strg+F.

**Fehlerbehebungen**

- Web-Push-Benachrichtigungen kommen in Firefox für Android an.
- Eine lange Nachricht meldet die Browser eines Themas nicht mehr von Web-Push ab. Ihr Text wird in der Benachrichtigung gekürzt.
- Eine als JSON veröffentlichte Nachricht über der Größenbegrenzung kommt als Anhang an, statt fehlzuschlagen.
- Zeitangaben mit großgeschriebenen Einheiten wie \`2D\` werden akzeptiert.

[Vollständige Versionshinweise](https://github.com/binwiederhier/ntfy/releases/tag/v2.40.0)`,
    pl_PL: `Aktualizuje ntfy do 2.40.0, wydania z poprawkami bezpieczeństwa.

**Bezpieczeństwo**

- Wysłane e-mailem linki do resetowania hasła przestają działać po zmianie hasła lub adresu e-mail do odzyskiwania konta.
- Jeśli używasz klienta wiersza poleceń ntfy na innym komputerze, zaktualizuj go także tam: \`ntfy subscribe --poll --from-config\` mógł wysyłać dane logowania jednej subskrypcji do pozostałych, w tym do tematów na innych serwerach.

**Nowości**

- Wyszukuj powiadomienia w aplikacji webowej po tytule, treści i tagach, za pomocą ikony wyszukiwania lub Ctrl+F.

**Poprawki**

- Powiadomienia web push docierają do Firefoksa na Androida.
- Długa wiadomość nie usuwa już subskrypcji web push przeglądarek w danym temacie. Jej treść jest skracana w powiadomieniu.
- Wiadomość przekraczająca limit rozmiaru, opublikowana jako JSON, dociera jako załącznik zamiast kończyć się błędem.
- Akceptowane są czasy z jednostkami zapisanymi wielką literą, np. \`2D\`.

[Pełne informacje o wydaniu](https://github.com/binwiederhier/ntfy/releases/tag/v2.40.0)`,
    fr_FR: `Met à jour ntfy vers 2.40.0, qui comprend des correctifs de sécurité.

**Sécurité**

- Les liens de réinitialisation de mot de passe envoyés par e-mail cessent de fonctionner dès que le mot de passe ou l’adresse e-mail de récupération du compte change.
- Si vous utilisez le client en ligne de commande ntfy sur un autre ordinateur, mettez-le aussi à jour : \`ntfy subscribe --poll --from-config\` pouvait envoyer les identifiants d’un abonnement aux autres, y compris à des sujets sur d’autres serveurs.

**Nouveautés**

- Recherchez des notifications par titre, message et étiquettes dans l’application web, avec l’icône de recherche ou Ctrl+F.

**Corrections**

- Les notifications web push arrivent dans Firefox pour Android.
- Un message long ne désabonne plus les navigateurs d’un sujet du web push. Son texte est raccourci dans la notification.
- Un message dépassant la limite de taille publié en JSON arrive sous forme de pièce jointe au lieu d’échouer.
- Les durées avec des unités en majuscules, comme \`2D\`, sont acceptées.

[Notes de version complètes](https://github.com/binwiederhier/ntfy/releases/tag/v2.40.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
