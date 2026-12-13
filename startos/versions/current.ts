import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.38.4:2',
  releaseNotes: {
    en_US:
      'Grant User Topic Access and Set Anonymous Topic Access now show the current permissions beside each existing topic. Their permission field always opens on a default value, which could look as if a saved permission had been lost; saved permissions were never affected.',
    es_ES:
      'Conceder acceso a tema a usuario y Establecer acceso anónimo a tema ahora muestran los permisos actuales junto a cada tema existente. Su campo de permiso siempre se abre con un valor predeterminado, lo que podía hacer pensar que se había perdido un permiso guardado; los permisos guardados nunca se vieron afectados.',
    de_DE:
      'Benutzer-Themenzugriff gewähren und Anonymen Themenzugriff festlegen zeigen jetzt neben jedem vorhandenen Thema die aktuellen Berechtigungen. Ihr Berechtigungsfeld öffnet sich immer mit einem Standardwert, was so aussehen konnte, als sei eine gespeicherte Berechtigung verloren gegangen; gespeicherte Berechtigungen waren nie betroffen.',
    pl_PL:
      'Akcje Przyznaj użytkownikowi dostęp do tematu oraz Ustaw anonimowy dostęp do tematu pokazują teraz obecne uprawnienia obok każdego istniejącego tematu. Ich pole uprawnienia zawsze otwiera się z wartością domyślną, co mogło wyglądać tak, jakby zapisane uprawnienie zostało utracone; zapisane uprawnienia nigdy nie były naruszone.',
    fr_FR:
      'Accorder l’accès à un sujet à un utilisateur et Définir l’accès anonyme à un sujet affichent désormais les autorisations actuelles à côté de chaque sujet existant. Leur champ d’autorisation s’ouvre toujours sur une valeur par défaut, ce qui pouvait laisser croire qu’une autorisation enregistrée avait été perdue ; les autorisations enregistrées n’ont jamais été affectées.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
