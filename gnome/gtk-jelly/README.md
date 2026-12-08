# GTK Jelly — semaforo, slider e toggle

Patch a **GTK 4.24.2** che mette la fisica "gelatina" dentro i widget e ridisegna
slider e toggle, più il semaforo macOS con i pallini che si allungano quando li
trascini. Il tutto vive in `~/.local/gtk-jelly/` (nessun `sudo`), e si attiva per
tutta la sessione con una variabile d'ambiente: il resto della GTK di sistema non
viene toccato.

Il movimento non è un'animazione CSS: è una **molla per widget** (`GtkJellyState`
in `gtkwidget.c`) integrata a ogni frame. Ogni widget ha una deformazione
anisotropa propria, calcolata da stato reale (posizione, velocità, direzione del
cursore), non da una curva fissa.

## Cosa cambia

| file | effetto |
|---|---|
| `gtkwidget.c` | la fisica: stato per widget, molla `k`/`c`, scivolamento, direzione come vettore, matrice anisotropa, clamp di sicurezza, snapshot a due passate |
| `gtkwidgetprivate.h` | le dichiarazioni `_gtk_widget_jelly_*` |
| `gtkbutton.c` | pallini del semaforo: press a 1.120, drag con stretch + scivolamento, simboli su tutti e tre all'hover, nessun simbolo durante il drag; gli altri pulsanti si allargano a 1.045 e, trascinati da premuti, si allungano da quella misura fino a 1.087 (esclusi quelli con la classe `draggable`, che si muovono davvero) |
| `gtkwindowhandle.c` | un drag partito da un pulsante (pallini compresi) **non** muove la finestra |
| `gtkrange.c` | la capsula di vetro dello slider, disegnata in Cairo (`_gtk_pulsar_draw_glass_liquid`) + il vetro liquido su pista e pomello |
| `gtkpulsarglass.c` | **il vetro liquido**: rifrazione SDF, dispersione cromatica e speculare, in un pass per pixel con cache |
| `gtkbutton.c` | il vetro liquido su ogni pulsante (rim più forte per `checked`/`suggested-action`) |
| `gtkswitch.c` | il vetro liquido su pista **e** pomello del toggle |
| `gtkcheckbutton.c` | il vetro liquido sull'indicatore di checkbox e radio |
| `gtkscale.c` | classe `jelly-capsule` sugli slider, così il pomello del tema può essere nascosto |
| `gtkswitch.c` | molla sul pomello del toggle (1.20 × 1.32 al press), proporzionale alla velocità dello swipe |
| `gtkcheckbutton.c`, `gtkentry.c` | molla al press/rilascio di checkbox e campi di testo |
| `gtksettings.c` | carica `pulsar.css` e `pulsar-dark.css` a priorità `USER + 100/110` |
| `gtkprivate.h` | `_gtk_pulsar_accent_color`, `_gtk_pulsar_draw_glass_liquid`, `_gtk_pulsar_liquid_glass` |

### La deformazione

Lo stretch è scritto come matrice nella direzione del trascinamento, non come
scala sugli assi:

```
M = s1 · u uᵀ + s2 · v vᵀ      (u = direzione, v = perpendicolare)
```

`u` è un **vettore filtrato**, non un angolo: attraversando il centro non esiste
più il salto a ±π che rigirava il widget. Con `s2 = 1/√s1` l'area resta più o
meno costante, quindi il pallino si allunga invece di gonfiarsi.

### Perché il drag non ha lag

Durante il trascinamento la scala viene **scritta direttamente** dal puntatore: la
molla resta solo per il rilascio, dove deve rimbalzare. Con la molla anche nel
drag la deformazione inseguiva il cursore con ~150 ms di ritardo (sembrava lag) e
ogni evento di motion riazzzerava la direzione all'asse x, quindi l'asse doveva
ricomporsi ogni volta.

Al rilascio il perno resta quello del drag (riportarlo al centro di scatto
spostava il widget di qualche pixel) e lo scivolamento torna a zero in ~120 ms
senza rimbalzo.

Il drag non è globale: vale **solo per i pulsanti** (e per i pallini del
semaforo). Sui pulsanti è la stessa ricetta dei pallini con le costanti molto
più piccole: press 1.045 con molla 320 ms / bounce 0.37, allungamento
`1.045 × (1 + dist/1200 · smorzamento)` con tetto **1.087** (i pallini 1.22):
la base del trascinamento è la misura del press, così il pulsante non si
gonfia né si sgonfia appena lo muovi, si allunga da lì. `across = 1.045/√stretch`,
scivolamento oltre 30 px fino a **3 px** (pallini 6), perno sul bordo opposto al
tiro che emerge dal centro nei primi 40 px, e al rilascio un rimbalzino
(`k=305, c=13`, ζ≈0.37) che scende a ~0.989 e si assesta in ~400 ms.

Il gesto della finestra (`GtkWindowHandle`) non rivendica più il drag quando
parte su un pulsante: prima solo i pallini del semaforo erano esclusi, quindi in
un'app GTK trascinare un pulsante dell'headerbar spostava la finestra e la
deformazione non si vedeva mai.

Chi si sposta davvero si dichiara con la classe CSS **`draggable`** (il chip
"Trascinami" della demo): la sua gomma la pilota chi lo trascina — nella demo
l'azione `jelly-pull` chiamata una volta per frame — e il pulsante non ci mette
anche la sua, altrimenti due sorgenti scrivono sullo stesso stato e l'effetto si
rompe. Tutto il resto è "fisso" e prende la deformazione da pulsante.

La direzione è quella **vera del dito**, diagonali comprese, ma lo stira è
smorzato di `1 − 0.70·|sin 2θ|`: a 45° la deformazione obliqua di un rettangolo
è un parallelogramma, cioè taglio, e si vede come inclinazione (2.2% di taglio
senza smorzamento, 0.67% con). Sugli assi il taglio è esattamente zero e lo
stira è pieno; in diagonale si sentono soprattutto direzione, perno e
scivolamento. Una versione precedente arrivava al +16% su qualsiasi widget
della finestra ed era quella che faceva "muovere tutto strano".

### Semaforo

- **press** → 1.120 con molla `k=950` (scatto secco, come macOS);
- **drag** → parte dalla misura del press (`1.120`) e cresce `1.120 × (1 + dist/220)`
  con tetto `1.30`, across `1.120/√(along/1.120)` (min 0.90), scivolamento oltre
  70 px fino a 6 px, perno che emerge dal centro nei primi 40 px: vicino al
  centro il pallino è grande come sotto il dito, non più piccolo;
- **hover** → i simboli (×, −, freccia) compaiono su **tutti e tre** forzando
  `GTK_STATE_FLAG_PRELIGHT` sui fratelli con classe `close`/`minimize`/`maximize`;
- **drag** → nessun simbolo, e la finestra non si muove (il gesto capture del
  bottone vince su quello della barra del titolo, anche nelle app libadwaita).

### Il vetro liquido

Il bordo di pulsanti, switch, checkbox e slider è un **pass di rifrazione** vero,
non un gradiente: è il porting in C del shader SDF di
[Kyant's Backdrop](https://github.com/Kyant0/AndroidLiquidGlass) (Apache-2.0,
Copyright 2025 Kyant), che cammina il campo di distanza di un rettangolo
arrotondato e, entro `band` pixel dal bordo, sposta il campione verso l'esterno di

```
amount · (1 − sqrt(1 − x²))        x = 1 − distanza/band
```

cioè il profilo di un bordo di lente. Nella stessa banda i tre canali si
campionano a raggi leggermente diversi (dispersione, 7 tap con pesi asimmetrici:
frange caldo su un lato, freddo sull'altro) e uno speculare segue la normale del
campo, quindi scivola lungo il lato e si stringe sulle curve.

Un widget non può leggere cosa ha dietro, quindi le due cose che servono sono
generate:

- **ambiente**: il mondo illuminato che il bordo guarda — chiaro in alto, più
  cupo in basso, con un riflesso morbido dove starebbe una finestra. È quello che
  fa brillare il bordo anche su una superficie piatta;
- **corpo**: quasi nulla. Un vetro è trasparente al centro: riempirlo di velo è
esattamente ciò che lo faceva sembrare nebbia.

Numeri: banda `clamp(0.30 × lato corto, 4, 14) px`, spostamento `0.90 × banda`,
dispersione `0.55 × spostamento`, linee a spessore di 1-2 px (`exp(−px·2.4)`),
seconda linea scura a 2 px dentro (lo spessore della lastra) e speculare
`|dot(normale, luce)|⁶`. Intensità: pomello del toggle `1.0`, checkbox acceso
`0.90`, pulsante `0.55` (`0.85` se acceso/suggerito), pista del toggle `0.70`,
slider `0.95`/`0.62`.

La lastra è una texture `GdkMemoryTexture` in RGBA premoltiplicato, costruita una
volta e messa in cache su `(larghezza × altezza × raggio @ scala, intensità)`:
192 voci, poi si svuota. A ogni frame è solo un `gtk_snapshot_append_texture`.
Non usa GL: `GskGLShaderNode` è deprecato dal 4.16 e il renderer nuovo lo disegna
rosa, quindi il pass è in CPU — su un pulsante 120×40 sono 4800 pixel, una volta
sola.

## Installazione

```bash
./install.sh
```

Fa tutto in `$HOME`: scarica i sorgenti di GTK 4.24.2 in `~/.cache/gtk-jelly/`,
applica la patch, compila con `prefix=~/.local/gtk-jelly`, installa
`css/pulsar*.css` in `~/.config/gtk-4.0/`, la demo in
`~/.local/share/gtk-jelly-demo/` e il file d'ambiente di sessione. Poi serve un
**logout** (le app già aperte continuano a usare la GTK vecchia).

A mano, l'equivalente:

```bash
mkdir -p ~/.cache/gtk-jelly && cd ~/.cache/gtk-jelly
curl -fLO https://download.gnome.org/sources/gtk/4.24/gtk-4.24.2.tar.xz
tar xf gtk-4.24.2.tar.xz && cd gtk-4.24.2
patch -p1 < /path/al/repo/gnome/gtk-jelly/gtk-jelly-4.24.2.patch

meson setup build --prefix="$HOME/.local/gtk-jelly" --buildtype=release \
  -Dx11-backend=true -Dwayland-backend=true \
  -Dmedia-gstreamer=disabled -Dprint-cpdb=disabled -Dprint-cups=disabled \
  -Dvulkan=disabled -Dcloudproviders=disabled -Dsysprof=disabled \
  -Dtracker=disabled -Dcolord=disabled -Daccesskit=disabled \
  -Dintrospection=disabled -Ddocumentation=false -Dman-pages=false \
  -Dscreenshots=false -Dbuild-demos=false -Dbuild-examples=false \
  -Dbuild-tests=false -Dbuild-testsuite=false
ninja -C build -j"$(nproc)" install
```

Per attivarla in tutta la sessione (una variabile, nessun file di sistema):

```bash
# ~/.config/environment.d/gtk-jelly.conf
LD_LIBRARY_PATH=$HOME/.local/gtk-jelly/lib
```

`LD_LIBRARY_PATH` da solo basta per i lanci da terminale:

```bash
LD_LIBRARY_PATH=$HOME/.local/gtk-jelly/lib nautilus
```

Le app vanno **riavviate** dopo ogni rebuild: la lib è già mappata nel processo.

## Il CSS

`css/pulsar.css` non finisce in `~/.config/gtk-4.0/gtk.css` perché quello lo
riscrive lo switcher del tema di GNOME: la GTK patchata lo carica da sé, a
priorità più alta di `USER`, a ogni cambio di tema (chiaro/scuro compresi).

Contiene solo tre cose: l'accent `#0086fd`, la pista dello slider un filo più
spessa, e il **toggle sempre verde** (`#3cbe6e`) in chiaro e in scuro. Il pomello
del tema viene nascosto proprio qui, perché la capsula la disegna il C.

`css/liquid-glass.css` è invece il blocco vetro della demo (`.jelly-demo`), che
`demo/apply-liquid-glass.sh` accoda ai `gtk.css` (config + temi MacTahoe).

## Demo

```bash
~/.local/share/gtk-jelly-demo/pulsar-jelly-demo     # oppure: pulsar-jelly-demo
```

Mostra slider, toggle, checkbox, bottone e un chip trascinabile con la fisica
vera. `debug-demo.sh` rilancia la demo con `PULSAR_DEBUG=1` e scrive ogni frame
(`TICK`, `DOT`, `RELEASE`) in `debug.log`: è così che sono stati trovati i difetti
del drag, invece che a occhio.

## Ripristino

```bash
rm ~/.config/environment.d/gtk-jelly.conf   # e togli il export da ~/.profile
rm ~/.config/gtk-4.0/pulsar.css ~/.config/gtk-4.0/pulsar-dark.css
rm -rf ~/.local/gtk-jelly ~/.local/share/gtk-jelly-demo
```

Le app tornano alla GTK di sistema al primo riavvio.

## Note

- La patch è per **4.24.2** esatta (13 file, ~3000 righe di diff, un file nuovo):
  su un'altra versione va rifatta, non è un set di opzioni.
- Build verificata senza warning (`ninja install`, EXIT 0); la fisica è stata
  misurata con una sonda che legge lo stato reale della lib installata
  (scala applicata subito, asse non resettato, `sag` 0.90 in rotazione,
  scivolamento 6 px → 0 in ~120 ms).
- Su Wayland non c'è modo di fare screenshot di sistema né di iniettare input
  senza root: la verifica visiva è per forza manuale.
