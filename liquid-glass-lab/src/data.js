/* DrizL Music — catalogo demo (dati fittizi, struttura identica all'app) */

const TRACKS = [
  { id: 't1',  title: 'Neon Sul Tavolo',   artist: 'Lume',       album: 'Estate Fredda',   dur: 204, bpm: 96,  root: 57, prog: [0, 5, 3, 4], hue: 318, plays: '48M',  year: 2025, mood: 'Energia' },
  { id: 't2',  title: 'Mezzanotte a Milano', artist: 'Sera Nove', album: 'Notturno',       dur: 231, bpm: 88,  root: 55, prog: [0, 3, 5, 4], hue: 210, plays: '12M',  year: 2024, mood: 'Chill' },
  { id: 't3',  title: 'Glass Heart',        artist: 'NOVA',       album: 'Prism',           dur: 189, bpm: 104, root: 60, prog: [0, 4, 5, 3], hue: 268, plays: '96M',  year: 2025, mood: 'Energia' },
  { id: 't4',  title: 'Ruggine',            artist: 'Cassa Nera', album: 'Ferro',           dur: 246, bpm: 76,  root: 50, prog: [0, 5, 2, 4], hue: 20,  plays: '7,4M', year: 2023, mood: 'Malinconia' },
  { id: 't5',  title: 'Ultraviolet',        artist: 'Marea',      album: 'Onde Lunghe',     dur: 218, bpm: 112, root: 62, prog: [0, 3, 4, 5], hue: 292, plays: '31M',  year: 2026, mood: 'Focus' },
  { id: 't6',  title: 'Non Chiamarmi',      artist: 'Sofia Riva', album: 'Fuori Orario',    dur: 197, bpm: 92,  root: 58, prog: [0, 4, 3, 5], hue: 348, plays: '54M',  year: 2025, mood: 'Romantico' },
  { id: 't7',  title: 'Paper Planes',       artist: 'Kite',       album: 'Aria',            dur: 176, bpm: 120, root: 64, prog: [0, 5, 4, 3], hue: 186, plays: '3,2M', year: 2024, mood: 'Commutare' },
  { id: 't8',  title: 'Onde',               artist: 'Lume',       album: 'Estate Fredda',   dur: 252, bpm: 84,  root: 53, prog: [0, 2, 5, 3], hue: 232, plays: '22M',  year: 2025, mood: 'Chill' },
  { id: 't9',  title: 'Slow Burn',          artist: 'NOVA',       album: 'Prism',           dur: 208, bpm: 98,  root: 56, prog: [0, 3, 5, 2], hue: 12,  plays: '18M',  year: 2025, mood: 'Energia' },
  { id: 't10', title: 'La Città Dorme',     artist: 'Cassa Nera', album: 'Ferro',           dur: 263, bpm: 72,  root: 48, prog: [0, 5, 4, 2], hue: 154, plays: '9,8M', year: 2023, mood: 'Focus' }
];

const ALBUMS = [
  { id: 'a1', title: 'Estate Fredda',   artist: 'Lume',       tracks: ['t1', 't8'],  hue: 318, year: 2025 },
  { id: 'a2', title: 'Prism',           artist: 'NOVA',       tracks: ['t3', 't9'],  hue: 268, year: 2025 },
  { id: 'a3', title: 'Ferro',           artist: 'Cassa Nera', tracks: ['t4', 't10'], hue: 20,  year: 2023 },
  { id: 'a4', title: 'Onde Lunghe',     artist: 'Marea',      tracks: ['t5'],        hue: 292, year: 2026 },
  { id: 'a5', title: 'Fuori Orario',    artist: 'Sofia Riva', tracks: ['t6'],        hue: 348, year: 2025 },
  { id: 'a6', title: 'Notturno',        artist: 'Sera Nove',  tracks: ['t2'],        hue: 210, year: 2024 }
];

const PLAYLISTS = [
  { id: 'p1', title: 'Brani che ti piacciono', sub: '128 brani', tracks: ['t1', 't3', 't6', 't5'], hue: 340, kind: 'liked' },
  { id: 'p2', title: 'Mix del lunedì',         sub: 'Playlist',  tracks: ['t2', 't7', 't9'],        hue: 190, kind: 'playlist' },
  { id: 'p3', title: 'Notte fonda',            sub: '24 brani',  tracks: ['t4', 't10', 't2'],       hue: 258, kind: 'playlist' },
  { id: 'p4', title: 'Corsa',                  sub: 'Playlist',  tracks: ['t7', 't9', 't1'],        hue: 30,  kind: 'playlist' }
];

const CHIPS = ['Tutto', 'Energia', 'Chill', 'Focus', 'Romantico', 'Malinconia', 'Commutare'];

/* righe "mescolate per te" e sezioni della home */
const SHELVES = [
  { key: 'recent',  title: 'Ascolta di nuovo',   items: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6'] },
  { key: 'mix',     title: 'Mescolati per te',   items: ['p2', 'p3', 'p4', 'p1'] },
  { key: 'albums',  title: 'Album per te',       items: ['a5', 'a6', 'a4', 'a3'] }
];

const GENRES = [
  { title: 'Novità',      hue: 214 }, { title: 'Classifiche', hue: 340 },
  { title: 'Mood',        hue: 268 }, { title: 'Generi',      hue: 150 },
  { title: 'Podcast',     hue: 24  }, { title: 'Dal vivo',    hue: 300 }
];

const CHART = ['t3', 't6', 't1', 't5', 't2', 't9'];
