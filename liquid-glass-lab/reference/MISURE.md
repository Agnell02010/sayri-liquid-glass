# DrizL Music 2.0.0 — riferimento misurato

Fonte: **albero di semantica di Flutter** (`uiautomator dump`) accoppiato a `screencap`,
sul dispositivo reale. Non sono stime a occhio: i bounds sono quelli che l'app dichiara.

## Dispositivo
| | |
|---|---|
| Schermo | 1080 × 2392 px |
| Density | 420 dpi → scala **2.625** |
| Area logica | **411.4 × 911.2 dp** |
| Modello | realme A001, Android 16 |
| App | `com.frostedglass.musicos` 2.0.0 (versionCode 43), Flutter |

Conversione: `dp = px / 2.625`.

---

## Barra inferiore (stato normale)

| Elemento | x (dp) | y (dp) | w × h |
|---|---|---|---|
| Pillola (inferita dai pixel) | 15.0 – 324.0 | 828 – 897 | 309 × 69 |
| Tab «Pagina principale» | 19.0 – 119.6 | 831.2 – 895.2 | 100.6 × 64 |
| Tab «Biblioteca» | 119.6 – 219.8 | 831.2 – 895.2 | 100.2 × 64 |
| Tab «Impostazioni» | 219.8 – 320.4 | 831.2 – 895.2 | 100.6 × 64 |
| Cerchio ricerca | 332.6 – 396.6 | 831.2 – 895.2 | 64 × 64 |

Note:
- Le tre tab sono **100.5 dp** l'una (pitch costante), con ~4 dp di padding interno alla pillola.
- Le icone sono centrate a **69.3 / 169.7 / 270.1 dp**; la capsula-lente segue la tab attiva.
- Solo 3 tab: **non esiste una tab «Esplora»**.
- La capsula è blu (`#2b81fa`) con l'etichetta dentro, altezza pari al contenuto tab.
- Etichetta rilevata sul cerchio: `Canzoni, album o artisti` (placeholder della ricerca).

## Mini player (sopra la barra)

| Elemento | x (dp) | y (dp) | w × h |
|---|---|---|---|
| Pillola mini player | 14.9 – 396.6 | 771.8 – 825.5 | 381.7 × 53.7 |
| Play/Pausa | 285.3 – 333.3 | 774.5 – 822.5 | 48 × 48 |
| Next | 333.3 – 381.3 | 774.5 – 822.5 | 48 × 48 |
| Titolo (area) | 81.9 – 329.5 | 841.5 – 895.2* | 247.6 × 53.7 |

\* il nodo del titolo viene riportato sull'area della barra quando il mini player è espanso:
in quello stato il mini player **copre Biblioteca e Impostazioni** e la barra resta
utilizzabile solo su «Pagina principale» e cerchio ricerca. È una transizione reale dell'app,
da riprodurre (tap sul mini → si espande; tap fuori → torna).

## Home (scroll 0)

| Elemento | y (dp) | note |
|---|---|---|
| Avatar | 57.9 – 108.2 | x 346.3 – 396.6 → 50 × 50 |
| Titolo «Ascolta ora» | 64.0 – 104.0 | x 14.9 – 396.6, font ~34, weight 800 |
| Sezione «Ultima sessione» | 160.0 – 321.9 | header 160 – 201.9 (42 dp), card 201.9 – 321.9 (120) |
| Sezione «New releases» | 321.9 – 535.6 | header 321.9 – 364.2, card 364.2 – 535.6 (171.4) |
| Sezione «Christmas hits» | 535.6 – 761.9 | eyebrow `’TIS THE SEASON` + titolo (header 54.9), card 590.5 – 761.9 |
| Sezione «Speed dial» | 761.9 – 911.2+ | card 803.8 – … (tagliata dal mini player) |
| «Quick picks» | 309.0 – 911.2 | righe da **57.1 dp** |

Griglia card: **3 colonne esatte**, slot `137.1 dp` (= 411.4 / 3), x = 14.9 / 152.0 / 289.1,
ultima colonna tagliata a 122.3. Nessun gap nello slot: il margine è dentro la card.
Card = cover + titolo (13 dp) + sottotitolo (11.5 dp); il badge «E» (explicit) compare
come riga separata nei testi.

## Biblioteca

| Elemento | y (dp) |
|---|---|
| Titolo `Angelo Mario's Biblioteca` | 120.0 – 160.0 |
| In riproduzione | 180.2 – 228.2 |
| Ultima sessione | 228.2 – 276.2 |
| Preferiti | 276.2 – 324.2 |
| Album | 324.2 – 372.2 |
| Playlist | 372.2 – 420.2 |
| Momenti | 420.2 – 468.2 |
| Artisti | 468.2 – 516.2 |
| Canzoni | 516.2 – 564.2 |
| `LocaleCanzoni` (stringa non tradotta nell'app) | 564.2 – 612.2 |

Righe da **48 dp** esatte, piene da bordo a bordo (0 – 411.4).

## Impostazioni

| Elemento | y (dp) |
|---|---|
| Titolo «Impostazioni» | 120.0 – 160.0 |
| Tab strip «Generale» | 254.9 – 276.2 (x 169.5 – 241.9) |
| Sottotitolo sezione | 291.0 – 339.0 |
| Card «Tema» | 374.1 – 464.0 |
| Card «Interfaccia utente» | 464.0 – 553.9 |
| Card «Musica e riproduzione» | 579.0 – 669.0 |
| Card «Altri» | 694.1 – 784.0 |
| Card «Backup e ripristino» | 784.0 – … |

Card da **89.9 dp** con ~25 dp di spazio fra i gruppi. **Non sono toggle**: sono voci
che aprono una sottopagina (titolo + riga descrittiva).

## Ricerca

| Elemento | y (dp) |
|---|---|
| Titolo «Ricerca» | 120.0 – 160.0 |
| Sezione «Nuovi album e singoli» | 160.0 – 566.9 |
| Griglia 3 colonne | card 137.1 × 171.4 — righe a 224.0 e 395.4 |

La schermata si apre già popolata (nessun campo vuoto a schermo intero): il campo di
ricerca vive nella barra (cerchio) e in cima alla lista.

## Player (schermata piena, la barra sparisce)

| Elemento | x (dp) | y (dp) | w × h |
|---|---|---|---|
| Chiudi / maniglia | 173 – 238 | 54 – 98 | 65 × 44 (centrato) |
| Titolo | 15 – 238 | 478 – 572 | area |
| Sottotitolo / album | 15 – 222 | 526 – 549 | |
| «Salva momento» | 238 – 286 | 523 – 571 | 48 × 48 |
| Azione 2 | 286 – 338 | 521 – 572 | 52 × 51 |
| Azione 3 (more) | 338 – 381 | 525 – 569 | 43 × 44 |
| Progress + etichette | | ~611 – 630 | |
| Prev | 182 – 230 | 687 – 735 | 48 × 48 |
| Play + Next (gruppo) | 263 – 377 | 687 – 735 | 114 × 48 |
| Riga inferiore (3 icone) | 69–109 / 186–226 / 303–343 | 851 – 891 | 40 × 40 |

Nel player **la barra a 3 tab non è presente**; si esce trascinando giù dalla maniglia.

---

## Cose che il clone attuale sbaglia (da correggere con questi dati)

1. Titolo «Ascolta ora» a 64 dp, non a 152.
2. Griglia a **3 colonne da 137.1**, non 2 card da 183.
3. Sezioni con header da 42 dp e card alte 120/171.4, non 100/130.
4. Tab larghe 100.5 con pitch esatto e capsula da 64 dp di altezza.
5. Cerchio ricerca 64 × 64 a x 332.6.
6. **Manca «Esplora»**: le tab sono Home / Biblioteca / Impostazioni.
7. Biblioteca = lista di 48 dp, non card con cover.
8. Impostazioni = card da 90 dp che aprono sottopagine, non toggle in linea.
9. Player: barra assente, maniglia in alto, riga inferiore a 851 dp.
10. Mini player espandibile che copre le tab.

## Limiti della lettura
- Flutter release: nessun sorgente Dart recuperabile; `libapp.so` è AOT (25 MB).
- `dex` decompilabile = solo involucro Android (MainActivity, plugin, SDK pubblicitari).
- L'app mostra **annunci interstitial** che interrompono la navigazione e aprono il Play Store.
- Il catalogo arriva da rete: senza connessione le sezioni sono vuote.
