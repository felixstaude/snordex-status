/*
 * SnorDex status page in all SnorDex languages. Upptime renders English; this script translates
 * the visible texts in the browser (saved choice, else browser language) and adds a language menu.
 * Keys are the English texts from .upptimerc.yml and Upptime's i18n.yml; $1, $2 … are values.
 */
(function () {
  var LANGS = { en: "English", de: "Deutsch", es: "Español", it: "Italiano", fr: "Français", nl: "Nederlands", pl: "Polski", pt: "Português", ja: "日本語", ko: "한국어" };
  var T = {
    de: {
      "$1 is down": "$1 ist nicht erreichbar", "$1 has degraded performance": "$1 ist langsam",
      "SnorDex Status": "SnorDex Status",
      " – is the site up right now?": " – ist die Seite gerade erreichbar?",
      "This page runs on GitHub, independent of the SnorDex server, and checks every five minutes whether ": "Diese Seite läuft unabhängig vom SnorDex-Server bei GitHub und prüft alle fünf Minuten, ob ",
      " responds. Planned maintenance is announced here.": " antwortet. Geplante Wartungen stehen hier als Hinweis.",
      "Website": "Website", "App and database": "App und Datenbank", "Backups": "Datensicherung", "Card catalogue": "Kartenkatalog",
      "Status": "Status",
      "Active Incidents": "Aktuelle Störungen",
      "All systems are operational": "Alles läuft",
      "Incident #$1 report →": "Störung #$1 →",
      "Opened at $1 with $2 posts": "Seit $1, $2 Beiträge",
      "Incident $1 Details": "Störung $1",
      "Incident Details": "Störung", "Fixed": "Behoben", "Ongoing": "Läuft noch",
      "Opened at": "Begonnen", "Closed at": "Beendet",
      "View and Subscribe on GitHub": "Auf GitHub ansehen und abonnieren",
      "Posted at $1 by $2": "Am $1 von $2",
      "← Back to all incidents": "← Zurück zu allen Störungen",
      "Past Incidents": "Frühere Störungen",
      "Resolved in $1 minutes with $2 posts": "Behoben nach $1 Minuten, $2 Beiträge",
      "Live Status": "Live-Status",
      "Overall uptime: $1": "Verfügbarkeit gesamt: $1",
      "Overall uptime": "Verfügbarkeit gesamt",
      "Average response time: $1": "Mittlere Antwortzeit: $1",
      "Average response": "Mittlere Antwortzeit",
      "7-day response time": "Antwortzeit (7 Tage)",
      "Response time (ms)": "Antwortzeit (ms)",
      "Up": "Erreichbar", "Down": "Nicht erreichbar", "Degraded": "Langsam", "Loading": "Lädt",
      "This page is ": "Diese Seite ist ", "open source": "Open Source", ", powered by ": " und läuft mit ",
      "An error occurred": "Ein Fehler ist aufgetreten",
      "An error occurred in trying to get the latest status details.": "Der aktuelle Status konnte nicht geladen werden.",
      "You can try again in a few moments.": "Bitte versuch es gleich noch einmal.",
      "Go to the homepage": "Zur Startseite",
      "Rate limit exceeded": "Zu viele Anfragen",
      "Past Scheduled Maintenance": "Frühere Wartungen", "Scheduled Maintenance": "Geplante Wartung",
      "Started at $1 for $2 minutes": "Seit $1, $2 Minuten", "Starts at $1 for $2 minutes": "Ab $1, $2 Minuten",
      "Started at": "Begonnen", "Starts at": "Beginnt", "Duration": "Dauer", "$1 minutes": "$1 Minuten",
      "Completed": "Abgeschlossen", "Scheduled": "Geplant",
      "Planned maintenance": "Geplante Wartung", "SnorDex is installing an update and is offline during this time. Your collection is safe.": "SnorDex spielt ein Update ein und ist in dieser Zeit nicht erreichbar. Deine Sammlung ist sicher.", "SnorDex is installing an update. The site stays online, but may be slow for a moment.": "SnorDex spielt ein Update ein. Die Seite bleibt erreichbar, kann aber kurz langsam sein.", "Planned: $1 – $2 UTC": "Geplant: $1 – $2 UTC",
      "24h": "24 Std.", "7d": "7 Tage", "30d": "30 Tage", "1y": "1 Jahr", "all": "alle",
    },
    es: {
      "$1 is down": "$1 no está disponible", "$1 has degraded performance": "$1 va lenta",
      " – is the site up right now?": " – ¿funciona la web ahora mismo?",
      "This page runs on GitHub, independent of the SnorDex server, and checks every five minutes whether ": "Esta página funciona en GitHub, independiente del servidor de SnorDex, y comprueba cada cinco minutos si ",
      " responds. Planned maintenance is announced here.": " responde. Aquí se anuncian los mantenimientos programados.",
      "Website": "Web", "App and database": "App y base de datos", "Backups": "Copias de seguridad", "Card catalogue": "Catálogo de cartas",
      "Status": "Estado",
      "Active Incidents": "Incidencias activas", "All systems are operational": "Todo funciona",
      "Incident #$1 report →": "Incidencia #$1 →", "Opened at $1 with $2 posts": "Abierta el $1, $2 mensajes",
      "Incident $1 Details": "Incidencia $1", "Incident Details": "Incidencia", "Fixed": "Resuelta", "Ongoing": "En curso",
      "Opened at": "Abierta", "Closed at": "Cerrada", "View and Subscribe on GitHub": "Ver y seguir en GitHub",
      "Posted at $1 by $2": "El $1 por $2", "← Back to all incidents": "← Volver a todas las incidencias",
      "Past Incidents": "Incidencias anteriores", "Resolved in $1 minutes with $2 posts": "Resuelta en $1 minutos, $2 mensajes",
      "Live Status": "Estado en directo", "Overall uptime: $1": "Disponibilidad total: $1", "Overall uptime": "Disponibilidad total",
      "Average response time: $1": "Tiempo de respuesta medio: $1", "Average response": "Respuesta media",
      "7-day response time": "Tiempo de respuesta (7 días)", "Response time (ms)": "Tiempo de respuesta (ms)",
      "Up": "Disponible", "Down": "No disponible", "Degraded": "Lenta", "Loading": "Cargando",
      "This page is ": "Esta página es de ", "open source": "código abierto", ", powered by ": " y funciona con ",
      "An error occurred": "Se ha producido un error", "An error occurred in trying to get the latest status details.": "No se pudo cargar el estado actual.",
      "You can try again in a few moments.": "Inténtalo de nuevo en unos momentos.", "Go to the homepage": "Ir al inicio",
      "Rate limit exceeded": "Demasiadas solicitudes",
      "Past Scheduled Maintenance": "Mantenimientos anteriores", "Scheduled Maintenance": "Mantenimiento programado",
      "Started at $1 for $2 minutes": "Desde el $1, $2 minutos", "Starts at $1 for $2 minutes": "A partir del $1, $2 minutos",
      "Started at": "Empezó", "Starts at": "Empieza", "Duration": "Duración", "$1 minutes": "$1 minutos",
      "Completed": "Terminado", "Scheduled": "Programado",
      "Planned maintenance": "Mantenimiento programado", "SnorDex is installing an update and is offline during this time. Your collection is safe.": "SnorDex está instalando una actualización y no estará disponible durante ese tiempo. Tu colección está a salvo.", "SnorDex is installing an update. The site stays online, but may be slow for a moment.": "SnorDex está instalando una actualización. El sitio sigue disponible, pero puede ir lento un momento.", "Planned: $1 – $2 UTC": "Previsto: $1 – $2 UTC",
      "24h": "24 h", "7d": "7 días", "30d": "30 días", "1y": "1 año", "all": "todo",
    },
    it: {
      "$1 is down": "$1 non è raggiungibile", "$1 has degraded performance": "$1 è lento",
      " – is the site up right now?": " – il sito funziona in questo momento?",
      "This page runs on GitHub, independent of the SnorDex server, and checks every five minutes whether ": "Questa pagina gira su GitHub, indipendente dal server di SnorDex, e controlla ogni cinque minuti se ",
      " responds. Planned maintenance is announced here.": " risponde. Qui vengono annunciate le manutenzioni programmate.",
      "Website": "Sito", "App and database": "App e database", "Backups": "Backup", "Card catalogue": "Catalogo carte",
      "Status": "Stato",
      "Active Incidents": "Problemi in corso", "All systems are operational": "Tutto funziona",
      "Incident #$1 report →": "Problema #$1 →", "Opened at $1 with $2 posts": "Aperto il $1, $2 messaggi",
      "Incident $1 Details": "Problema $1", "Incident Details": "Problema", "Fixed": "Risolto", "Ongoing": "In corso",
      "Opened at": "Aperto", "Closed at": "Chiuso", "View and Subscribe on GitHub": "Vedi e segui su GitHub",
      "Posted at $1 by $2": "Il $1 da $2", "← Back to all incidents": "← Torna a tutti i problemi",
      "Past Incidents": "Problemi passati", "Resolved in $1 minutes with $2 posts": "Risolto in $1 minuti, $2 messaggi",
      "Live Status": "Stato in tempo reale", "Overall uptime: $1": "Disponibilità totale: $1", "Overall uptime": "Disponibilità totale",
      "Average response time: $1": "Tempo di risposta medio: $1", "Average response": "Risposta media",
      "7-day response time": "Tempo di risposta (7 giorni)", "Response time (ms)": "Tempo di risposta (ms)",
      "Up": "Raggiungibile", "Down": "Non raggiungibile", "Degraded": "Lento", "Loading": "Caricamento",
      "This page is ": "Questa pagina è ", "open source": "open source", ", powered by ": " e funziona con ",
      "An error occurred": "Si è verificato un errore", "An error occurred in trying to get the latest status details.": "Impossibile caricare lo stato attuale.",
      "You can try again in a few moments.": "Riprova tra qualche istante.", "Go to the homepage": "Vai alla home",
      "Rate limit exceeded": "Troppe richieste",
      "Past Scheduled Maintenance": "Manutenzioni passate", "Scheduled Maintenance": "Manutenzione programmata",
      "Started at $1 for $2 minutes": "Dal $1, $2 minuti", "Starts at $1 for $2 minutes": "Dal $1, $2 minuti",
      "Started at": "Iniziata", "Starts at": "Inizia", "Duration": "Durata", "$1 minutes": "$1 minuti",
      "Completed": "Completata", "Scheduled": "Programmata",
      "Planned maintenance": "Manutenzione programmata", "SnorDex is installing an update and is offline during this time. Your collection is safe.": "SnorDex sta installando un aggiornamento e in questo periodo non è raggiungibile. La tua collezione è al sicuro.", "SnorDex is installing an update. The site stays online, but may be slow for a moment.": "SnorDex sta installando un aggiornamento. Il sito resta raggiungibile, ma per un momento può essere lento.", "Planned: $1 – $2 UTC": "Previsto: $1 – $2 UTC",
      "24h": "24 ore", "7d": "7 giorni", "30d": "30 giorni", "1y": "1 anno", "all": "tutto",
    },
    fr: {
      "$1 is down": "$1 est inaccessible", "$1 has degraded performance": "$1 est lent",
      " – is the site up right now?": " – le site fonctionne-t-il en ce moment ?",
      "This page runs on GitHub, independent of the SnorDex server, and checks every five minutes whether ": "Cette page fonctionne sur GitHub, indépendamment du serveur SnorDex, et vérifie toutes les cinq minutes si ",
      " responds. Planned maintenance is announced here.": " répond. Les maintenances prévues sont annoncées ici.",
      "Website": "Site", "App and database": "Appli et base de données", "Backups": "Sauvegardes", "Card catalogue": "Catalogue des cartes",
      "Status": "État",
      "Active Incidents": "Incidents en cours", "All systems are operational": "Tout fonctionne",
      "Incident #$1 report →": "Incident n° $1 →", "Opened at $1 with $2 posts": "Ouvert le $1, $2 messages",
      "Incident $1 Details": "Incident $1", "Incident Details": "Incident", "Fixed": "Résolu", "Ongoing": "En cours",
      "Opened at": "Ouvert", "Closed at": "Fermé", "View and Subscribe on GitHub": "Voir et suivre sur GitHub",
      "Posted at $1 by $2": "Le $1 par $2", "← Back to all incidents": "← Retour à tous les incidents",
      "Past Incidents": "Incidents passés", "Resolved in $1 minutes with $2 posts": "Résolu en $1 minutes, $2 messages",
      "Live Status": "État en direct", "Overall uptime: $1": "Disponibilité totale : $1", "Overall uptime": "Disponibilité totale",
      "Average response time: $1": "Temps de réponse moyen : $1", "Average response": "Réponse moyenne",
      "7-day response time": "Temps de réponse (7 jours)", "Response time (ms)": "Temps de réponse (ms)",
      "Up": "Accessible", "Down": "Inaccessible", "Degraded": "Lent", "Loading": "Chargement",
      "This page is ": "Cette page est ", "open source": "open source", ", powered by ": " et fonctionne avec ",
      "An error occurred": "Une erreur est survenue", "An error occurred in trying to get the latest status details.": "Impossible de charger l’état actuel.",
      "You can try again in a few moments.": "Réessaie dans quelques instants.", "Go to the homepage": "Aller à l’accueil",
      "Rate limit exceeded": "Trop de requêtes",
      "Past Scheduled Maintenance": "Maintenances passées", "Scheduled Maintenance": "Maintenance prévue",
      "Started at $1 for $2 minutes": "Depuis le $1, $2 minutes", "Starts at $1 for $2 minutes": "À partir du $1, $2 minutes",
      "Started at": "Commencée", "Starts at": "Commence", "Duration": "Durée", "$1 minutes": "$1 minutes",
      "Completed": "Terminée", "Scheduled": "Prévue",
      "Planned maintenance": "Maintenance prévue", "SnorDex is installing an update and is offline during this time. Your collection is safe.": "SnorDex installe une mise à jour et sera indisponible pendant ce temps. Ta collection est en sécurité.", "SnorDex is installing an update. The site stays online, but may be slow for a moment.": "SnorDex installe une mise à jour. Le site reste accessible, mais peut être lent un moment.", "Planned: $1 – $2 UTC": "Prévu : $1 – $2 UTC",
      "24h": "24 h", "7d": "7 j", "30d": "30 j", "1y": "1 an", "all": "tout",
    },
    nl: {
      "$1 is down": "$1 is niet bereikbaar", "$1 has degraded performance": "$1 is traag",
      " – is the site up right now?": " – werkt de site op dit moment?",
      "This page runs on GitHub, independent of the SnorDex server, and checks every five minutes whether ": "Deze pagina draait op GitHub, los van de SnorDex-server, en controleert elke vijf minuten of ",
      " responds. Planned maintenance is announced here.": " reageert. Gepland onderhoud wordt hier aangekondigd.",
      "Website": "Website", "App and database": "App en database", "Backups": "Back-ups", "Card catalogue": "Kaartencatalogus",
      "Status": "Status",
      "Active Incidents": "Huidige storingen", "All systems are operational": "Alles werkt",
      "Incident #$1 report →": "Storing #$1 →", "Opened at $1 with $2 posts": "Sinds $1, $2 berichten",
      "Incident $1 Details": "Storing $1", "Incident Details": "Storing", "Fixed": "Opgelost", "Ongoing": "Bezig",
      "Opened at": "Begonnen", "Closed at": "Afgesloten", "View and Subscribe on GitHub": "Bekijken en volgen op GitHub",
      "Posted at $1 by $2": "Op $1 door $2", "← Back to all incidents": "← Terug naar alle storingen",
      "Past Incidents": "Eerdere storingen", "Resolved in $1 minutes with $2 posts": "Opgelost in $1 minuten, $2 berichten",
      "Live Status": "Live-status", "Overall uptime: $1": "Totale beschikbaarheid: $1", "Overall uptime": "Totale beschikbaarheid",
      "Average response time: $1": "Gemiddelde reactietijd: $1", "Average response": "Gemiddelde reactie",
      "7-day response time": "Reactietijd (7 dagen)", "Response time (ms)": "Reactietijd (ms)",
      "Up": "Bereikbaar", "Down": "Niet bereikbaar", "Degraded": "Traag", "Loading": "Laden",
      "This page is ": "Deze pagina is ", "open source": "open source", ", powered by ": " en draait op ",
      "An error occurred": "Er ging iets mis", "An error occurred in trying to get the latest status details.": "De huidige status kon niet worden geladen.",
      "You can try again in a few moments.": "Probeer het zo nog eens.", "Go to the homepage": "Naar de startpagina",
      "Rate limit exceeded": "Te veel verzoeken",
      "Past Scheduled Maintenance": "Eerder onderhoud", "Scheduled Maintenance": "Gepland onderhoud",
      "Started at $1 for $2 minutes": "Sinds $1, $2 minuten", "Starts at $1 for $2 minutes": "Vanaf $1, $2 minuten",
      "Started at": "Begonnen", "Starts at": "Begint", "Duration": "Duur", "$1 minutes": "$1 minuten",
      "Completed": "Afgerond", "Scheduled": "Gepland",
      "Planned maintenance": "Gepland onderhoud", "SnorDex is installing an update and is offline during this time. Your collection is safe.": "SnorDex installeert een update en is in die tijd niet bereikbaar. Je verzameling is veilig.", "SnorDex is installing an update. The site stays online, but may be slow for a moment.": "SnorDex installeert een update. De site blijft bereikbaar, maar kan even traag zijn.", "Planned: $1 – $2 UTC": "Gepland: $1 – $2 UTC",
      "24h": "24 u", "7d": "7 dagen", "30d": "30 dagen", "1y": "1 jaar", "all": "alles",
    },
    pl: {
      "$1 is down": "$1: brak dostępu", "$1 has degraded performance": "$1: działa wolno",
      " – is the site up right now?": " – czy strona teraz działa?",
      "This page runs on GitHub, independent of the SnorDex server, and checks every five minutes whether ": "Ta strona działa na GitHubie, niezależnie od serwera SnorDex, i co pięć minut sprawdza, czy ",
      " responds. Planned maintenance is announced here.": " odpowiada. Tutaj ogłaszamy planowane prace serwisowe.",
      "Website": "Strona", "App and database": "Aplikacja i baza danych", "Backups": "Kopie zapasowe", "Card catalogue": "Katalog kart",
      "Status": "Status",
      "Active Incidents": "Aktualne awarie", "All systems are operational": "Wszystko działa",
      "Incident #$1 report →": "Awaria #$1 →", "Opened at $1 with $2 posts": "Od $1, $2 wpisów",
      "Incident $1 Details": "Awaria $1", "Incident Details": "Awaria", "Fixed": "Naprawiona", "Ongoing": "Trwa",
      "Opened at": "Początek", "Closed at": "Koniec", "View and Subscribe on GitHub": "Zobacz i obserwuj na GitHubie",
      "Posted at $1 by $2": "$1, autor: $2", "← Back to all incidents": "← Wróć do wszystkich awarii",
      "Past Incidents": "Wcześniejsze awarie", "Resolved in $1 minutes with $2 posts": "Naprawiona w $1 min, $2 wpisów",
      "Live Status": "Status na żywo", "Overall uptime: $1": "Dostępność łącznie: $1", "Overall uptime": "Dostępność łącznie",
      "Average response time: $1": "Średni czas odpowiedzi: $1", "Average response": "Średnia odpowiedź",
      "7-day response time": "Czas odpowiedzi (7 dni)", "Response time (ms)": "Czas odpowiedzi (ms)",
      "Up": "Dostępna", "Down": "Niedostępna", "Degraded": "Wolna", "Loading": "Ładowanie",
      "This page is ": "Ta strona jest ", "open source": "open source", ", powered by ": " i działa dzięki ",
      "An error occurred": "Wystąpił błąd", "An error occurred in trying to get the latest status details.": "Nie udało się wczytać aktualnego statusu.",
      "You can try again in a few moments.": "Spróbuj ponownie za chwilę.", "Go to the homepage": "Strona główna",
      "Rate limit exceeded": "Za dużo zapytań",
      "Past Scheduled Maintenance": "Wcześniejsze prace serwisowe", "Scheduled Maintenance": "Planowane prace serwisowe",
      "Started at $1 for $2 minutes": "Od $1, $2 min", "Starts at $1 for $2 minutes": "Od $1, $2 min",
      "Started at": "Początek", "Starts at": "Początek", "Duration": "Czas trwania", "$1 minutes": "$1 min",
      "Completed": "Zakończone", "Scheduled": "Zaplanowane",
      "Planned maintenance": "Planowane prace serwisowe", "SnorDex is installing an update and is offline during this time. Your collection is safe.": "SnorDex instaluje aktualizację i w tym czasie jest niedostępny. Twoja kolekcja jest bezpieczna.", "SnorDex is installing an update. The site stays online, but may be slow for a moment.": "SnorDex instaluje aktualizację. Strona działa, ale przez chwilę może być wolniejsza.", "Planned: $1 – $2 UTC": "Zaplanowano: $1 – $2 UTC",
      "24h": "24 h", "7d": "7 dni", "30d": "30 dni", "1y": "1 rok", "all": "wszystko",
    },
    pt: {
      "$1 is down": "$1 está indisponível", "$1 has degraded performance": "$1 está lento",
      " – is the site up right now?": " – o site está a funcionar agora?",
      "This page runs on GitHub, independent of the SnorDex server, and checks every five minutes whether ": "Esta página funciona no GitHub, independente do servidor do SnorDex, e verifica a cada cinco minutos se ",
      " responds. Planned maintenance is announced here.": " responde. As manutenções planeadas são anunciadas aqui.",
      "Website": "Site", "App and database": "App e base de dados", "Backups": "Cópias de segurança", "Card catalogue": "Catálogo de cartas",
      "Status": "Estado",
      "Active Incidents": "Problemas atuais", "All systems are operational": "Está tudo a funcionar",
      "Incident #$1 report →": "Problema #$1 →", "Opened at $1 with $2 posts": "Desde $1, $2 mensagens",
      "Incident $1 Details": "Problema $1", "Incident Details": "Problema", "Fixed": "Resolvido", "Ongoing": "Em curso",
      "Opened at": "Início", "Closed at": "Fim", "View and Subscribe on GitHub": "Ver e seguir no GitHub",
      "Posted at $1 by $2": "Em $1 por $2", "← Back to all incidents": "← Voltar a todos os problemas",
      "Past Incidents": "Problemas anteriores", "Resolved in $1 minutes with $2 posts": "Resolvido em $1 minutos, $2 mensagens",
      "Live Status": "Estado em direto", "Overall uptime: $1": "Disponibilidade total: $1", "Overall uptime": "Disponibilidade total",
      "Average response time: $1": "Tempo médio de resposta: $1", "Average response": "Resposta média",
      "7-day response time": "Tempo de resposta (7 dias)", "Response time (ms)": "Tempo de resposta (ms)",
      "Up": "Disponível", "Down": "Indisponível", "Degraded": "Lento", "Loading": "A carregar",
      "This page is ": "Esta página é ", "open source": "open source", ", powered by ": " e funciona com ",
      "An error occurred": "Ocorreu um erro", "An error occurred in trying to get the latest status details.": "Não foi possível carregar o estado atual.",
      "You can try again in a few moments.": "Tenta novamente daqui a pouco.", "Go to the homepage": "Ir para o início",
      "Rate limit exceeded": "Demasiados pedidos",
      "Past Scheduled Maintenance": "Manutenções anteriores", "Scheduled Maintenance": "Manutenção planeada",
      "Started at $1 for $2 minutes": "Desde $1, $2 minutos", "Starts at $1 for $2 minutes": "A partir de $1, $2 minutos",
      "Started at": "Início", "Starts at": "Começa", "Duration": "Duração", "$1 minutes": "$1 minutos",
      "Completed": "Concluída", "Scheduled": "Planeada",
      "Planned maintenance": "Manutenção planeada", "SnorDex is installing an update and is offline during this time. Your collection is safe.": "O SnorDex está a instalar uma atualização e fica indisponível durante esse tempo. A tua coleção está segura.", "SnorDex is installing an update. The site stays online, but may be slow for a moment.": "O SnorDex está a instalar uma atualização. O site continua disponível, mas pode ficar lento por um momento.", "Planned: $1 – $2 UTC": "Planeado: $1 – $2 UTC",
      "24h": "24 h", "7d": "7 dias", "30d": "30 dias", "1y": "1 ano", "all": "tudo",
    },
    ja: {
      "$1 is down": "$1 に接続できません",
      "$1 has degraded performance": "$1 の動作が遅くなっています",
      "SnorDex Status": "SnorDex 稼働状況",
      " – is the site up right now?": " – 今サイトは動いている？",
      "This page runs on GitHub, independent of the SnorDex server, and checks every five minutes whether ": "このページは SnorDex のサーバーとは別に GitHub 上で動いていて、5 分ごとに ",
      " responds. Planned maintenance is announced here.": " が応答しているか確認しています。予定されたメンテナンスもここでお知らせします。",
      "Website": "ウェブサイト",
      "App and database": "アプリとデータベース",
      "Backups": "バックアップ",
      "Card catalogue": "カードカタログ",
      "Status": "稼働状況",
      "Active Incidents": "発生中の障害",
      "All systems are operational": "すべて正常に動いています",
      "Incident #$1 report →": "障害 #$1 →",
      "Opened at $1 with $2 posts": "$1 から、投稿 $2 件",
      "Incident $1 Details": "障害 $1",
      "Incident Details": "障害の詳細",
      "Fixed": "解決済み",
      "Ongoing": "対応中",
      "Opened at": "発生",
      "Closed at": "解決",
      "View and Subscribe on GitHub": "GitHub で見る・購読する",
      "Posted at $1 by $2": "$1 に $2 が投稿",
      "← Back to all incidents": "← すべての障害に戻る",
      "Past Incidents": "過去の障害",
      "Resolved in $1 minutes with $2 posts": "$1 分で解決、投稿 $2 件",
      "Live Status": "現在の状況",
      "Overall uptime: $1": "全体の稼働率：$1",
      "Overall uptime": "全体の稼働率",
      "Average response time: $1": "平均応答時間：$1",
      "Average response": "平均応答時間",
      "7-day response time": "応答時間（7 日間）",
      "Response time (ms)": "応答時間（ms）",
      "Up": "正常",
      "Down": "停止",
      "Degraded": "低速",
      "Loading": "読み込み中",
      "This page is ": "このページは ",
      "open source": "オープンソース",
      ", powered by ": " で、使っているのは ",
      "An error occurred": "エラーが発生しました",
      "An error occurred in trying to get the latest status details.": "最新の状況を読み込めませんでした。",
      "You can try again in a few moments.": "少ししてからもう一度お試しください。",
      "Go to the homepage": "トップページへ",
      "Rate limit exceeded": "アクセスが多すぎます",
      "Past Scheduled Maintenance": "過去のメンテナンス",
      "Scheduled Maintenance": "予定されたメンテナンス",
      "Started at $1 for $2 minutes": "$1 から $2 分間",
      "Starts at $1 for $2 minutes": "$1 から $2 分間の予定",
      "Started at": "開始",
      "Starts at": "開始予定",
      "Duration": "時間",
      "$1 minutes": "$1 分",
      "Completed": "完了",
      "Scheduled": "予定",
      "Planned maintenance": "予定されたメンテナンス",
      "SnorDex is installing an update and is offline during this time. Your collection is safe.": "SnorDex はアップデート中で、この間は使えません。コレクションは安全です。",
      "SnorDex is installing an update. The site stays online, but may be slow for a moment.": "SnorDex はアップデート中です。サイトは使えますが、少し遅くなることがあります。",
      "Planned: $1 – $2 UTC": "予定：$1 – $2 UTC",
      "24h": "24 時間",
      "7d": "7 日",
      "30d": "30 日",
      "1y": "1 年",
      "all": "すべて",
    },
    ko: {
      "$1 is down": "$1에 접속할 수 없어요",
      "$1 has degraded performance": "$1이(가) 느려요",
      "SnorDex Status": "SnorDex 상태",
      " – is the site up right now?": " – 지금 사이트가 잘 돌아가나요?",
      "This page runs on GitHub, independent of the SnorDex server, and checks every five minutes whether ": "이 페이지는 SnorDex 서버와 따로 GitHub에서 돌아가며, 5분마다 ",
      " responds. Planned maintenance is announced here.": "이(가) 응답하는지 확인해요. 예정된 점검도 여기에서 알려 드려요.",
      "Website": "웹사이트",
      "App and database": "앱과 데이터베이스",
      "Backups": "백업",
      "Card catalogue": "카드 목록",
      "Status": "상태",
      "Active Incidents": "진행 중인 장애",
      "All systems are operational": "모두 잘 돌아가고 있어요",
      "Incident #$1 report →": "장애 #$1 →",
      "Opened at $1 with $2 posts": "$1부터, 글 $2개",
      "Incident $1 Details": "장애 $1",
      "Incident Details": "장애 정보",
      "Fixed": "해결됨",
      "Ongoing": "진행 중",
      "Opened at": "시작",
      "Closed at": "해결",
      "View and Subscribe on GitHub": "GitHub에서 보기 및 구독",
      "Posted at $1 by $2": "$1, $2 작성",
      "← Back to all incidents": "← 모든 장애로 돌아가기",
      "Past Incidents": "지난 장애",
      "Resolved in $1 minutes with $2 posts": "$1분 만에 해결, 글 $2개",
      "Live Status": "실시간 상태",
      "Overall uptime: $1": "전체 가동률: $1",
      "Overall uptime": "전체 가동률",
      "Average response time: $1": "평균 응답 시간: $1",
      "Average response": "평균 응답 시간",
      "7-day response time": "응답 시간 (7일)",
      "Response time (ms)": "응답 시간 (ms)",
      "Up": "정상",
      "Down": "중단",
      "Degraded": "느림",
      "Loading": "불러오는 중",
      "This page is ": "이 페이지는 ",
      "open source": "오픈 소스",
      ", powered by ": "이며, 사용하는 도구는 ",
      "An error occurred": "오류가 발생했어요",
      "An error occurred in trying to get the latest status details.": "최신 상태를 불러오지 못했어요.",
      "You can try again in a few moments.": "잠시 후 다시 시도해 주세요.",
      "Go to the homepage": "첫 페이지로",
      "Rate limit exceeded": "요청이 너무 많아요",
      "Past Scheduled Maintenance": "지난 점검",
      "Scheduled Maintenance": "예정된 점검",
      "Started at $1 for $2 minutes": "$1부터 $2분 동안",
      "Starts at $1 for $2 minutes": "$1부터 $2분 동안 예정",
      "Started at": "시작",
      "Starts at": "시작 예정",
      "Duration": "시간",
      "$1 minutes": "$1분",
      "Completed": "완료",
      "Scheduled": "예정",
      "Planned maintenance": "예정된 점검",
      "SnorDex is installing an update and is offline during this time. Your collection is safe.": "SnorDex가 업데이트 중이라 이 시간 동안 사용할 수 없어요. 내 컬렉션은 안전해요.",
      "SnorDex is installing an update. The site stays online, but may be slow for a moment.": "SnorDex가 업데이트 중이에요. 사이트는 쓸 수 있지만 잠깐 느려질 수 있어요.",
      "Planned: $1 – $2 UTC": "예정: $1 – $2 UTC",
      "24h": "24시간",
      "7d": "7일",
      "30d": "30일",
      "1y": "1년",
      "all": "전체",
    },
  };

  function pickLang() {
    try {
      var saved = localStorage.getItem("snordex-status-lang");
      if (saved && LANGS[saved]) return saved;
    } catch (e) {}
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var base = String(list[i]).toLowerCase().split("-")[0];
      if (LANGS[base]) return base;
    }
    return "en";
  }

  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function compile(table) {
    var exact = {}, patterns = [];
    Object.keys(table).forEach(function (key) {
      if (key.indexOf("$1") < 0) exact[key] = table[key];
      else {
        var source = "^" + escapeRe(key).replace(/\\\$\d/g, "(.+?)") + "$";
        patterns.push([new RegExp(source), table[key]]);
      }
    });
    return function (text) {
      var core = text.trim();
      if (!core) return null;
      var lead = text.slice(0, text.indexOf(core)), tail = text.slice(text.indexOf(core) + core.length);
      if (Object.prototype.hasOwnProperty.call(exact, text)) return exact[text];
      if (Object.prototype.hasOwnProperty.call(exact, core)) return lead + exact[core] + tail;
      for (var i = 0; i < patterns.length; i++) {
        var m = core.match(patterns[i][0]);
        if (m) {
          return lead + patterns[i][1].replace(/\$(\d)/g, function (_, n) {
            var part = m[n] || "";
            return Object.prototype.hasOwnProperty.call(exact, part) ? exact[part] : part;
          }) + tail;
        }
      }
      return null;
    };
  }

  var lang = pickLang();
  var translate = lang === "en" ? null : compile(T[lang]);
  var originals = new WeakMap();

  // Upptime prints dates as en-US ("12/8/2026, 9:25:02 PM"); show them in the chosen language.
  var US_DATE = /(\d{1,2})\/(\d{1,2})\/(\d{4}), (\d{1,2}):(\d{2}):(\d{2}) (AM|PM)/g;
  function localDates(text) {
    return text.replace(US_DATE, function (all, mo, d, y, h, mi, se, ap) {
      var hour = (Number(h) % 12) + (ap === "PM" ? 12 : 0);
      var date = new Date(Number(y), Number(mo) - 1, Number(d), hour, Number(mi), Number(se));
      try {
        return date.toLocaleString(lang, { dateStyle: "medium", timeStyle: "short" });
      } catch (e) {
        return all;
      }
    });
  }

  function translateNode(node) {
    if (!translate) return;
    if (node.nodeType === 3) {
      var source = originals.has(node) && originals.get(node).out === node.nodeValue ? originals.get(node).src : node.nodeValue;
      var out = translate(source);
      var dated = localDates(out === null ? source : out);
      if (dated !== (out === null ? source : out)) out = dated;
      if (out !== null && out !== node.nodeValue) {
        originals.set(node, { src: source, out: out });
        node.nodeValue = out;
      }
      return;
    }
    if (node.nodeType !== 1 || node.tagName === "SCRIPT" || node.tagName === "STYLE") return;
    ["title", "aria-label", "alt", "placeholder"].forEach(function (attr) {
      var v = node.getAttribute && node.getAttribute(attr);
      if (v) {
        var t = translate(v);
        if (t !== null && t !== v) node.setAttribute(attr, t);
      }
    });
    for (var c = node.firstChild; c; c = c.nextSibling) translateNode(c);
  }

  function addMenu() {
    if (document.getElementById("snordex-lang")) return;
    var select = document.createElement("select");
    select.id = "snordex-lang";
    select.setAttribute("aria-label", "Language");
    Object.keys(LANGS).forEach(function (code) {
      var o = document.createElement("option");
      o.value = code;
      o.textContent = LANGS[code];
      if (code === lang) o.selected = true;
      select.appendChild(o);
    });
    select.addEventListener("change", function () {
      try { localStorage.setItem("snordex-status-lang", select.value); } catch (e) {}
      location.reload();
    });
    select.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:1000;padding:6px 10px;border-radius:999px;border:1px solid #2F6F7E;background:#F6EDD9;color:#1E4A55;font:inherit;font-size:14px";
    document.body.appendChild(select);
  }

  function start() {
    document.documentElement.lang = lang;
    addMenu();
    translateNode(document.body);
    new MutationObserver(function (changes) {
      changes.forEach(function (change) {
        if (change.type === "characterData") translateNode(change.target);
        change.addedNodes && change.addedNodes.forEach(translateNode);
      });
      addMenu();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
