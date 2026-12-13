import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.38.4:2',
  releaseNotes: {
    en_US:
      'Both topic-access actions show saved grants beside existing topics and patterns. You must choose a new permission before saving. Configure can now turn off the web app, for servers used only through the phone apps, scripts, and actions. Server Stats and Server Metrics are merged into one Server Stats action, which now labels its message count correctly as all-time publishes. Attachments are now kept as long as messages, so they no longer expire before the messages that link to them. The topic-access actions can now remove a saved grant. Allow Self-Registration is now a plain switch, off by default.',
    es_ES:
      'Las dos acciones de acceso a temas muestran los permisos guardados junto a los temas y patrones existentes. Debes elegir un permiso nuevo antes de guardar. Configurar ahora puede desactivar la aplicación web, para servidores que solo se usan con las aplicaciones móviles, scripts y acciones. Estadísticas del servidor y Métricas del servidor se unen en una sola acción, Estadísticas del servidor, que ahora presenta correctamente su recuento de mensajes como el total de publicaciones. Los adjuntos se conservan ahora tanto como los mensajes, así que ya no caducan antes que los mensajes que los enlazan. Las acciones de acceso a temas ahora pueden eliminar un permiso guardado. Permitir autorregistro es ahora un interruptor simple, desactivado por defecto.',
    de_DE:
      'Beide Aktionen für den Themenzugriff zeigen gespeicherte Berechtigungen neben vorhandenen Themen und Mustern an. Vor dem Speichern musst du eine neue Berechtigung wählen. Unter Konfigurieren lässt sich die Web-App jetzt ausschalten, für Server, die nur über die Handy-Apps, Skripte und Aktionen genutzt werden. Server-Statistiken und Server-Metriken sind zu einer Aktion Server-Statistiken zusammengeführt, deren Nachrichtenzahl jetzt korrekt als Gesamtzahl der Veröffentlichungen ausgewiesen ist. Anhänge werden jetzt so lange aufbewahrt wie Nachrichten und laufen nicht mehr vor den Nachrichten ab, die auf sie verweisen. Die Aktionen für den Themenzugriff können jetzt eine gespeicherte Berechtigung entfernen. Selbstregistrierung erlauben ist jetzt ein einfacher Schalter, standardmäßig aus.',
    pl_PL:
      'Obie akcje dostępu do tematów pokazują zapisane uprawnienia obok istniejących tematów i wzorców. Przed zapisaniem musisz wybrać nowe uprawnienie. W akcji Konfiguruj można teraz wyłączyć aplikację webową, dla serwerów używanych wyłącznie przez aplikacje mobilne, skrypty i akcje. Statystyki serwera i Metryki serwera połączono w jedną akcję Statystyki serwera, która poprawnie przedstawia liczbę wiadomości jako wszystkie publikacje. Załączniki są teraz przechowywane tak długo jak wiadomości, więc nie wygasają już przed wiadomościami, które do nich prowadzą. Akcje dostępu do tematów mogą teraz usuwać zapisane uprawnienia. Zezwól na samodzielną rejestrację to teraz zwykły przełącznik, domyślnie wyłączony.',
    fr_FR:
      'Les deux actions d’accès aux sujets affichent les autorisations enregistrées à côté des sujets et modèles existants. Vous devez choisir une nouvelle autorisation avant d’enregistrer. Configurer peut désormais désactiver l’application web, pour les serveurs utilisés uniquement via les applications mobiles, des scripts et les actions. Statistiques du serveur et Métriques du serveur sont réunies en une seule action Statistiques du serveur, qui présente désormais correctement son nombre de messages comme le total des publications. Les pièces jointes sont désormais conservées aussi longtemps que les messages et n’expirent plus avant les messages qui pointent vers elles. Les actions d’accès aux sujets peuvent désormais supprimer une autorisation enregistrée. Autoriser l’auto-inscription est désormais un simple interrupteur, désactivé par défaut.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
