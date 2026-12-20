# Sayri · Liquid Glass (iOS 27 Siri style)

Restyle della UI di Sayri ispirato alla nuova Siri AI di macOS/iOS 27: una
**barra "Search or Ask" centrata** orizzontalmente a circa un quarto
dell'altezza dello schermo (più in alto), in vetro fumé quasi nero. Il corpo è opaco in alto
e sempre più trasparente verso il basso, così la luce dello sfondo attraversa
il vetro; il bordo è neutro e sottile, con una **rifrazione iridescente rimossa dal bordo (ora solo sul cursore)** (ciano → blu → viola → rosa → arancio).
Niente grande aurora colorata: il colore vive nel vetro, non nel corpo.

Il design segue i riferimenti `siriai1–5` forniti dall'utente
(`~/Archivio/Downloads`): `siriai2.mp4` per la barra "Search or Ask" e la
card che si apre sotto, `siriai3.mp4` per il pannello Siri laterale,
`siriai1/4/5` per il pannello e le pill di suggerimento.

Tutto è stato sviluppato in una copia isolata:

```
/home/agnell0/Projects/sayri-liquid-glass
```

L'installazione di sistema (`/usr/share/sayri`) non è stata toccata.

## Dimensioni, posizione e animazioni

| Elemento | Valore |
| --- | --- |
| Barra | `540 × 100` px (visibile ~`520 × 80`), pillola piena (`raggio = altezza / 2`) |
| Finestra overlay | `564` px senza orb, `726` px con orb WebKit |
| Posizione | centrata orizzontalmente sul monitor primario |
| Altezza | `top = int(1080 × 0.16) = 172` (`TOP_RATIO = 0.16`) |
| Card | larghezza `540`, raggio `26`, altezza max contenuto `470` |
| Entrata vetro | scala `0.94 → 1.0` + fade, 340 ms, ease-out cubic |
| Entrata testo | opacity `0 → 1` in parallelo al vetro |
| Apertura card | fade + scivolata 10 px, ease-out cubic, 340 ms; chiusura 200 ms |
| Caret | prismatico con glow quando il campo è vuoto; rosa nativo con testo |
| Bordo | neutro: solo riflesso bianco, nessun colore |
| Testi | barra `22 px`, risposta card `24 px`, font di sistema |
| Hint | `— Ask Sayri` in grigio quando c'è del testo |
| Vetro compositor | due host trasparenti sotto pillola e card, attivabili separatamente |

La posizione è gestita in `overlay.py` (`_overlay_metrics`) e passata come
`left_margin` a `pin_window` in `webkit.py`, sia per layer-shell (Wayland) sia
per X11/XWayland.

## Liquid Glass reale (estensione GNOME)

L'estensione disegna il vetro **dietro** una finestra, non dentro i pixel
dell'app. Sayri crea quindi due finestre host X11 trasparenti di tipo
`NORMAL` — una esattamente sotto la pillola, una sotto la card — e lascia che
l'estensione le sfondi. La finestra Sayri vera resta sopra, sempre in primo
piano, e le sue superfici traslucide lasciano vedere il vetro.

- gli host sono click-through (regione di input vuota), non compaiono nella
  taskbar/pager e non sono `ABOVE`;
- il corpo del vetro dell'estensione coincide **esattamente** con il
  rettangolo dell'host: l'host usa il corpo disegnato senza alcun rientro,
  così il vetro non è più piccolo della pillola/card (solo l'ombra morbida
  arriva qualche pixel fuori dal profilo);
- ogni host segue il corpo **disegnato** ogni frame — posizione, dimensione e
  opacità (`_NET_WM_WINDOW_OPACITY`) — quindi il vetro compare, scende e sfuma
  insieme alla pillola e alla card invece di apparire a animazione finita;
- la forma è per-finestra: la pillola chiede un raggio capsula, la card il
  raggio del suo angolo Cairo (`26 px`), quindi il vetro non sborda e non
  resta squadrato;
- pillola e card hanno host separati, quindi si accendono indipendentemente;
- quando il vetro compositor è attivo, il corpo Cairo viene assottigliato e
  non campiona più lo sfondo: il blur vero arriva dal compositor. Se
  l'estensione non è disponibile, resta esattamente il look Cairo di prima.

L'estensione contiene un'esclusione hard-coded per Sayri. Lo script
`liquid-glass-ext-compat.sh` applica due patch reversibili (con backup
`.sayri-bak`): rimuove quell'esclusione e aggiunge il raggio per-finestra
letto dal titolo degli host (`sayri-glass-r…`), indispensabile perché pillola
e card hanno forme diverse.

```bash
./liquid-glass-ext-compat.sh status   # controlla entrambe le patch
./liquid-glass-ext-compat.sh on       # abilita il vetro per Sayri
./liquid-glass-ext-compat.sh off      # ripristina il file originale
```

Dopo `on`/`off` ricarica l'estensione:

```bash
gnome-extensions disable liquid-glass@thinkingcoding1231.gmail.com
gnome-extensions enable  liquid-glass@thinkingcoding1231.gmail.com
```

Servono anche `enable-application-glass=true` e
`application-glass-all-windows=true` nelle preferenze dell'estensione.
`glass_host.py` legge lo schema e verifica che l'esclusione non sia tornata:
se manca qualcosa, i due switch restano disattivati e Sayri continua a usare
il Cairo.

I due interruttori sono in **Impostazioni → Liquid Glass (GNOME extension)**:

- **Pillola con Liquid Glass** → `ui/liquid_glass_bar` (default `true`)
- **Risposta con Liquid Glass** → `ui/liquid_glass_card` (default `true`)

Il corpo della pillola resta un velo nero che sfuma verso il basso; con il
vetro esterno attivo la rampa parte più trasparente e la card usa un fondo
leggermente più denso (`0.18`) perché il testo arriva fino in basso. Nel
preview headless non c'è compositore dietro, quindi la sfocatura non si vede:
il giudizio sul vetro va fatto sulla sessione reale.

> Sayri forza `GDK_BACKEND=x11,wayland`, quindi gli host sono finestre
> X11/XWayland `NORMAL`: è uno dei tipi che l'estensione accetta e Mutter vi
> mantiene `SKIP_TASKBAR`. Se il vetro non compare dopo un aggiornamento
> dell'estensione, riesegui `./liquid-glass-ext-compat.sh on` e ricarica la
> shell (in ultima istanza, logout/login).


## Cosa è cambiato

| File | Modifica |
| --- | --- |
| `lib/sayri/cajita.py` | Nuovo renderer `ChromaBackground._draw`: barra `540×100` in vetro fumé, velo scuro quasi invisibile, bordo solo bianco neutro, lente speculare e riflesso diagonale morbido. Rimossi i CSS `box-shadow` e l'ombra è disegnata in Cairo. Aggiunti: animazione di entrata scala+fade, caret prismatico lampeggiante con glow (unico elemento colorato), hint `— Ask Sayri`, animazione della card (fade + scorrimento, 340 ms), clamp di larghezza con `Gtk.ScrolledWindow` (max `470`) e il flag `external_glass` che assottiglia il corpo quando il vetro arriva dal compositor. Testo barra 22 px, risposta 24 px, icone 22 px, placeholder "Search or Ask…". Due switch in Impostazioni per pillola e card. Logo colorato sostituito da una scintilla bianca monocromatica; per riavere il logo originale: `SAYRI_LOGO_STYLE=color`. |
| `lib/sayri/overlay.py` | Barra centrata a `TOP_RATIO = 0.16` tramite `_overlay_metrics()`; `BUBBLE_WIDTH = 540`, `BUBBLE_HEIGHT = 620`. La finestra viene posizionata con `left_margin`. Crea i due host Liquid Glass con titolo `sayri-glass-r…` e li sincronizza con `_lg_sync_hosts()` sul corpo disegnato (posizione, dimensione e opacità) tramite un timer a 16 ms attivo solo durante le animazioni; segue anche i cambi di altezza della card in streaming. Li spegne insieme all'overlay e riprende il focus X11 dopo la mappa. Aggiunto `SAYRI_DEV_NO_ORB=1` per provare la UI senza WebKit. |
| `lib/sayri/glass_host.py` | Nuovo: rileva schema e margine dell'estensione, verifica l'esclusione di Sayri e gestisce le finestre host trasparenti (`GlassHost`), con titolo che porta il raggio del vetro e opacità per-frame. |
| `lib/sayri/webkit.py` | `pin_window`, `pin_layer_shell` e `pin_x11_window` accettano `left_margin`; `pin_x11_window` accetta tipo finestra, `above`, `click_through` e `opacity` (scrive `_NET_WM_WINDOW_OPACITY`). Aggiunti `pin_glass_host()` per gli host `NORMAL` senza focus (`WM_HINTS.input=False`, `_NET_WM_USER_TIME=0`, regione input vuota, `SKIP_TASKBAR`/`SKIP_PAGER`/`STICKY`), `move_glass_host()` per l'aggiornamento a 60 fps di posizione/dimensione/opacità (connessione X11 e atomi in cache, `_NET_MOVERESIZE_WINDOW` + `XSync`), `focus_x11_window()` per riprendere il focus dopo la mappa e `clear_x11_attention()` per togliere `DEMANDS_ATTENTION`. |
| `liquid-glass-ext-compat.sh` | Nuovo: `status|on|off` per rimuovere l'esclusione hard-coded di Sayri e aggiungere il raggio per-finestra nell'estensione, con backup `.sayri-bak`. |
| `lib/sayri/indicator.py` | Aggiunto `sysinfo` all'import: corregge il `NameError` in `_on_kill_all`. |
| `preview.py` | Harness headless aggiornato a `540` px, `--top`, `--delay` e `--card-delay` per catturare le animazioni; il caret viene spostato a fine testo dopo il layout. |

## Provare la UI senza aprire Sayri

Render headless dentro un Mutter annidato: nessun contatto con la sessione
GNOME reale, nessun WebKit, nessun processo Sayri.

```bash
cd ~/Projects/sayri-liquid-glass

# barra a riposo
./run-preview-safe.sh --shot /tmp/opencode/pill.png

# barra attiva + card con risposta
./run-preview-safe.sh --width 1000 --height 760 --top 250 \
  --state active --card chat \
  --text "Che tempo fa a Roma?" \
  --card-text "Roma oggi è soleggiata, **21°C**." \
  --shot /tmp/opencode/card.png

# fotogramma dell'animazione di entrata (100 ms)
./run-preview-safe.sh --state idle --delay 100 \
  --shot /tmp/opencode/entrance.png

# card che si apre 500 ms dopo la barra
./run-preview-safe.sh --width 1000 --height 760 --top 250 \
  --state active --card chat --card-delay 500 --delay 640 \
  --text "Che tempo fa a Roma?" \
  --card-text "Roma oggi è soleggiata, **21°C**." \
  --shot /tmp/opencode/card-opening.png
```

Le immagini vengono salvate dove indicate da `--shot`.

Anteprime già pronte:

- `screenshots/pill-idle.png` — barra a riposo con caret prismatico
- `screenshots/pill-active.png` — barra in ascolto/elaborazione
- `screenshots/card-chat.png` — barra con testo, hint `— Ask Sayri` e card aperta
- `screenshots/entrance.png` — fotogramma dell'animazione di entrata

Riferimenti usati per il design (in `~/Archivio/Downloads`):

- `siriai2.mp4` — barra "Search or Ask", testo grande, caret prismatico,
  hint `— Ask Siri` e pill "Show Results"
- `siriai3.mp4` — pannello Siri che entra da destra
- `siriai1.jpg` / `siriai4.jpg` — pannello Siri scuro
- `siriai5.jpg` — pill di suggerimento impilate

Il layout attuale segue la barra "Search or Ask": una sola barra larga con
scintilla, testo, cronologia e microfono, e la card che si apre sotto. La
variante `[allega] [Ask Siri] [microfono]` e il pannello laterale destro della
app Siri restano possibili passi successivi.


## Provare la copia di sviluppo

```bash
cd ~/Projects/sayri-liquid-glass

# UI vera, senza WebKit, chiusura automatica dopo 20 secondi
./run-sayri-safe.sh --timeout 20

# con anche l'orb WebKit
./run-sayri-safe.sh --timeout 20 --with-orb

# X11/XWayland: prova anche il vetro vero del compositor
./run-sayri-safe.sh --timeout 20 --x11
```

La copia di sviluppo usa:

- `~/.config/sayri-dev` (copia della configurazione, la tua non viene scritta)
- `~/.local/state/sayri-dev` (socket IPC separato, quindi nessun comando
  viene inoltrato all'istanza reale)
- API su `127.0.0.1:18765` invece di `8765`
- backend Wayland per il preview Cairo; `--x11` per gli host Liquid Glass
- renderer Cairo, GL software
- niente aggiornamento dell'autostart né della blacklist di blur-my-shell

## Installare davvero

```bash
cd ~/Projects/sayri-liquid-glass
sudo ./install-ui.sh
./liquid-glass-ext-compat.sh on
gnome-extensions disable liquid-glass@thinkingcoding1231.gmail.com
gnome-extensions enable  liquid-glass@thinkingcoding1231.gmail.com
```

`install-ui.sh` salva un backup di ogni file sostituito con suffisso
`.bak-AAAAMMGG-HHMMSS` e installa anche `glass_host.py`. Poi:

```bash
sayri --quit
sayri --launch-ui
```

Se vuoi prima vedere l'effetto senza riavviare Sayri, usa il preview o
`run-sayri-safe.sh`.

## Nota sull'instabilità segnalata

I coredump di GNOME Shell presenti sul sistema (5 nov, 17:05 e 19:38) mostrano
entrambi lo stesso stack:

```
clutter_actor_queue_relayout
g_object_run_dispose
meta_display_close
meta_context_destroy
```

Cioè il crash avviene nella fase di **chiusura del display / logout**, non
all'apertura di Sayri. Nello stesso intervallo sono presenti crash di Discord,
Sidra e freebuff. Non ci sono tracce di GPU hang (i915) né OOM nei log del
kernel.

Questo non esclude che l'estensione Liquid Glass di GNOME Shell possa reagire
male alla finestra di Sayri, ma i dump disponibili non la coinvolgono. Per
questo il percorso consigliato è:

1. provare prima `run-preview-safe.sh` (nessun rischio);
2. poi `run-sayri-safe.sh --timeout 20` (WebKit disattivato);
3. solo dopo installare e riavviare Sayri.

Se GNOME Shell dovesse ancora riavviarsi, disabilita temporaneamente
l'estensione Liquid Glass e ripeti il test:

```bash
gnome-extensions disable liquid-glass@thinkingcoding1231.gmail.com
```

## Prestazioni

La fascia scura sul bordo costa 33 tratti larghi fino a 102 px, un gruppo e una maschera: troppo per un fotogramma. Viene disegnata una volta in una `cairo.ImageSurface` per ogni misura (pillola o card) e poi incollata; la cache è in `ChromaBackground._fall_band`, chiave = larghezza, altezza, raggio e scale factor, al massimo 8 voci.

## Entrata a goccia

All'apertura la barra non scivola più da sotto: nasce come una **goccia** 22 px sopra la
posizione finale, larga il 14% e alta il 58%, e si apre scendendo in **0,46 s** (ease-out
cubica) fino alla pillola piena, con il raggio che passa da `h/2` al raggio della forma.

- stato: `ChromaBackground._drop` (0 = goccia chiusa, 1 = aperta), animato in `animate_in`;
- geometria: blocco `drop` in `_draw`, prima del disegno, così tutti i livelli del vetro
  (sfondo sfocato, riflessi, bordo) seguono la stessa forma;
- contenuto: `SayriCajita.animate_in` porta l'opacità della riga da 0 a 1 sulla stessa
  durata, così il testo entra mentre la goccia si apre e non resta mai fuori dal vetro;
- la fascia scura sul bordo si disegna solo a goccia aperta (`drop >= 0.995`), per non
  ricostruire la cache a ogni fotogramma;
- `preview.py --drop 0.45` congela un istante dell'apertura per confronti e screenshot.
