/// Catalogo demo locale: l'app reale prende i dati da rete, qui servono
/// contenuti credibili per verificare la geometria.
library;

class Track {
  const Track(this.title, this.artist, this.duration, this.seed);
  final String title;
  final String artist;
  final Duration duration;
  final int seed;
}

class Album {
  const Album(this.title, this.artist, this.seed, {this.explicit = false});
  final String title;
  final String artist;
  final int seed;
  final bool explicit;
}

class Section {
  const Section(this.title, this.items, {this.eyebrow, this.tall = true});
  final String title;
  final String? eyebrow;
  final List<Album> items;
  final bool tall;
}

const List<Album> kLastSession = <Album>[
  Album('Polaroid', 'Angelo', 1),
  Album('Nuvole basse', 'Marta Riva', 2),
  Album('After Hours', 'The Weeknd', 3),
];

const List<Album> kNewReleases = <Album>[
  Album('Midnight Drive', 'Neon Coast', 4),
  Album('Sale', 'Luca Bianchi', 5),
  Album('Static', 'KODA', 6, explicit: true),
  Album('Luce', 'Emma Neri', 7),
  Album('Vetro', 'Sintesi', 8),
  Album('Ruggine', 'Il Faro', 9),
];

const List<Album> kChristmas = <Album>[
  Album('White Christmas', 'Bing Crosby', 10),
  Album('Merry Christmas', 'Mariah Carey', 11),
  Album('Last Christmas', 'Wham!', 12),
  Album('Snowman', 'Sia', 13),
  Album('Blue Christmas', 'Elvis', 14),
  Album('Winter Songs', 'Rosa Blu', 15),
];

const List<Album> kSpeedDial = <Album>[
  Album('Aurora', 'Sintesi', 16),
  Album('Cemento', 'Il Faro', 17),
  Album('Onde', 'Neon Coast', 18),
];

const List<Album> kQuickPicks = <Album>[
  Album('Blu notte', 'Angelo', 19),
  Album('Foglie', 'Marta Riva', 20),
  Album('Rami', 'Luca Bianchi', 21),
  Album('Corsa', 'KODA', 22),
  Album('Vento', 'Emma Neri', 23),
  Album('Sale e limone', 'Sintesi', 24),
];

const List<Album> kSearch = <Album>[
  Album('Nuovo album', 'Neon Coast', 25),
  Album('Singolo', 'KODA', 26),
  Album('EP', 'Il Faro', 27),
  Album('Live', 'Emma Neri', 28),
  Album('Remix', 'Sintesi', 29),
  Album('Acustico', 'Marta Riva', 30),
];

const List<Track> kQueue = <Track>[
  Track('Polaroid', 'Angelo', Duration(minutes: 3, seconds: 12), 1),
  Track('Nuvole basse', 'Marta Riva', Duration(minutes: 2, seconds: 48), 2),
  Track('After Hours', 'The Weeknd', Duration(minutes: 4, seconds: 1), 3),
  Track('Midnight Drive', 'Neon Coast', Duration(minutes: 3, seconds: 35), 4),
  Track('Sale', 'Luca Bianchi', Duration(minutes: 3, seconds: 2), 5),
  Track('Static', 'KODA', Duration(minutes: 2, seconds: 21), 6),
  Track('Luce', 'Emma Neri', Duration(minutes: 3, seconds: 44), 7),
  Track('Vetro', 'Sintesi', Duration(minutes: 4, seconds: 12), 8),
];

const List<String> kLibraryRows = <String>[
  'In riproduzione',
  'Ultima sessione',
  'Preferiti',
  'Album',
  'Playlist',
  'Momenti',
  'Artisti',
  'Canzoni',
  'LocaleCanzoni',
];

const List<String> kSettingsCards = <String>[
  'Tema',
  'Interfaccia utente',
  'Musica e riproduzione',
  'Altri',
  'Backup e ripristino',
];

const List<String> kSettingsSub = <String>[
  'Chiaro, scuro, sistema',
  'Lingua, animazioni, barra',
  'Qualità, download, coda',
  'Info, licenze, privacy',
  'Backup locale dei dati',
];

String fmt(Duration d) {
  final int m = d.inMinutes.remainder(60);
  final int s = d.inSeconds.remainder(60);
  return '$m:${s.toString().padLeft(2, '0')}';
}
