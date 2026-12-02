# Jiggle e trascinamento nella shell — Centro di Controllo e Liquid Glass

Lo stesso "jiggle" dei pulsanti di `gnome/gtk-jelly`, portato nei punti dove la
shell disegna i suoi pannelli:

- **macos-control-centre-lg@pulsar.local** — il pannello del Centro di Controllo;
- **liquid-glass@thinkingcoding1231.gmail.com** — il vetro del Quick Settings
  (Centro di Controllo nativo di GNOME).

## Cos'è

Una molla sottosmorzata sulla **scala** di un attore: non si ferma al valore
finale, lo supera e torna, e i due assi non si muovono della stessa quantità.
Un overshoot uniforme si legge come uno zoom; uno scarto incrociato dell'1%
circa si legge come gelatina. Nessuna posizione cambia: l'attore resta dove la
shell l'ha messo, si muovono solo `scale_x` / `scale_y`.

Fisica (identica nei due moduli):

```
ω   = 2π / response          response = 0.32 s
α   = ζ · ω                  ζ = 0.34
ω_d = ω · √(1 − ζ²)
v₀  = amp · ω_d · e^(α·t_picco)     t_picco = atan2(ω_d, α) / ω_d
```

La compensazione `e^(α·t_picco)` serve: con la sola `v₀ = amp · ω_d` lo
smorzamento mangia il 40% prima della prima cresta (misurato: 0.0084 invece di
0.014). Risolta in forma chiusa e integrata a passi di 2 ms, così un frame lento
non cambia la forma dell'oscillazione; si spegne quando `|x| < 0.0004` e
`|v| < 0.01`, riportando la scala a 1 esatto.

## 1. Apertura del Centro di Controllo

`jiggle.js` accanto a `extension.js`, richiamato da `_startEntrance()`:

```js
import {jiggle} from './jiggle.js';
// ogni pezzo: scende dall'alto, e quando ATTERRA fa il suo jiggle
later(_anim.enterBase + i * _anim.enterStep, () => a.ease({
    opacity: 255, scale_x: 1, scale_y: 1, translation_y: 0,
    duration: _anim.enterDuration,
    mode: Clutter.AnimationMode.EASE_OUT_CUBIC,
    onComplete: () => jiggle(a, entryJiggle(a, i)),   // vedi sotto
}));
```

Cascata all'iPhone: **niente animazione sul pannello**, solo sui pezzi. Ognuno
parte 26 px più in alto e al 94%, scende con `EASE_OUT_CUBIC`, e appena
atterra fa il suo jiggle (leading `y`, `swap: true`): il primo della lista
(cima, poi a scalare) è anche il primo a vibrare. `_enterActors` è già in
ordine sinistra→destra, alto→basso, quindi l'indice `i` è l'ordine della
cascata; `enterStep: 14` dà 14 ms tra un pezzo e il successivo (240 ms di
caduta): a 30 ms lo stacco si vedeva troppo e la cascata sembrava a scatti.

Prima il jiggle era **un solo colpo sul pannello** intero: tutti i pezzi si
muovevano insieme e sembrava che "ballassero tutti".

E non è lo stesso jiggle per tutti: `entryJiggle(a, i)` lo ricava dal pezzo e
dalla sua posizione nella cascata, mai da un numero a caso, così lo stesso
layout si apre sempre nello stesso modo.

```js
const heavy = clamp((hypot(w, h) - 100) / 220, 0, 1);  // 0 cerchio, 1 slider
const beat = i % 3;                                    // tre battute a giro
amp      = _anim.jiggle * (0.82 + 0.12*beat + 0.20*(1 - heavy));
response = 0.24 + 0.13*heavy + 0.035*beat;             // s = periodo
```

Un cerchio da 70 px vibra più svelto e più forte del blocco a tutta larghezza
(che ha più vetro da muovere), e le tre battute alternate fanno sì che una riga
non ripeta il battito di quella sopra.

`animazione.json` viene riletto a ogni apertura. La chiave `jiggle` viene
aggiunta da sola al file e i valori che erano i vecchi default (1.8%) vengono
portati a quelli nuovi — un valore diverso è considerato scelta dell'utente e
resta.

## 2. Il "trascinami" dei blocchi (`pannelli.js`)

Si applica dove si spostano i tasselli: nel pannello che si apre da **Modifica
controlli**, il riordino live dei blocchi (il drag è guidato dal `pointerWatch`,
che chiama `startDragAt` / `dragTo` / `endDrag` — le tre funzioni patchate).

- al momento della presa il blocco resta della **sua forma** (scala 1) e il
  perno si sposta **sotto il dito**, così la stirata cresce allontanandosi dal
  puntatore invece di far scivolare il blocco da sotto la mano;
- durante il trascinamento si stira **lungo** la direzione del dito e cede di
  traverso (in diagonale si stirano entrambi gli assi);

  ```js
  const speed = hypot(vx, vy);                        // px/s
  const pull += (min(1, speed / 1100) − pull) * (cresce ? 0.55 : 0.28);
  const s = 0.18 * pull;
  scale_x = 1 + s * (ux − 0.35·uy);
  scale_y = 1 + s * (uy − 0.35·ux);
  ```

Segue la **velocità** della mano, non la distanza: se ti fermi con il dito
ancora giù il blocco **torna della sua forma** (era il difetto: "lo sposto di
lato e da fermo rimane così"). Il calo ha un suo timer da 16 ms (`decayPull`),
non dipende da un altro evento del puntatore; `pull` sale con 0.55 e scende con
0.28 per frame, così non è appiccicoso.

La scala si scrive **dopo** `updateTarget()` (che tocca il layout), così niente
la cancella nel frame successivo — era l'altro motivo per cui la deformazione
non si vedeva.

- al rilascio il blocco torna **esattamente** alla forma di partenza: scala 1 su
  entrambi gli assi, perno di nuovo `(0.5, 0.5)`, transizioni azzerate — niente
  resta storto quando il dito si alza — poi parte il jiggle (`amp 0.07`,
  `response 0.30`, `ζ 0.28`: prima 0.05 era appena percettibile) e il blocco
  scivola nella sua cella.

È una trasformazione di disegno: la griglia, le celle e il bersaglio del drop
non cambiano.

Misure della formula:

| trascinamento | scala x | scala y |
| --- | --- | --- |
| velocità della mano | scala (lungo la corsa) |
| --- | --- |
| fermo | 1.000 |
| 600 px/s | 1.054 |
| 1100 px/s o più | 1.123 |

Verificato sulla shell vera (headless) chiamando le stesse funzioni del drag:
colpo veloce di 60 px → `1.092 × 0.982`, e con la mano ferma scende a
`1.007` dopo 150 ms e a `1.000` dopo 350 ms; al rilascio `1.000 × 1.000`.

### Fluidezza e precisione del riordino

Due cose facevano "laggare" il blocco portato al centro dello schermo:

- **il puntatore veniva letto da un timer da 16 ms** (60 volte al secondo, ma su
  un orologio che non è quello dei frame). Il timer sfarfalla contro il
  compositor: due campioni in un frame, poi uno saltato, e il campione poteva
  essere vecchio di un frame. Ora la lettura è appesa a `BEFORE_REDRAW`
  (`Meta.LaterType.BEFORE_REDRAW`, con il timer solo come ripiego): un campione
  per frame, quello nuovo, dentro il frame che si sta disegnando. In più il
  campione doppio (evento di stage + lettura del puntatore) viene scartato, così
  ogni frame fa il lavoro una volta sola;
- **ogni campione ri-pacchettizzava tutto il pannello e riscriveva le celle**. La
  griglia ora si fotografa una volta, alla presa (`packedSnapshot`), e il drag
  lavora su quella: il layout non si muove sotto il blocco mentre lo porti in
  giro, il che era anche il motivo per cui ogni tanto cadeva una cella più in
  là. Il bersaglio si ricalcola solo se il blocco si è spostato di 3 px, così
  due campioni dentro la stessa cella non toccano niente e sui confini i vicini
  non sfarfallano più fra due celle.

Misure in headless (stesse funzioni del drag, 300 campioni: costano poco perché
qui il vetro non si disegna, ma il confronto vale):

| lavoro per campione | prima | ora |
| --- | --- | --- |
| `updateTarget` + `dragTo` | ~0.035 ms | **0.010 ms** |
| di cui solo il re-pack | 0.023 ms | 0 (una volta per drag) |

**Attenzione**: `endDrag()` scrive il layout nel GSettings. Nei test va sempre
riportato il blocco al suo punto di partenza prima di `end()`, oppure il layout
salvato cambia (è successo, ed è stato ripristinato: md5 identico all'originale).

## 3. Pressione trattenuta

`pressScale: 0.92` e `pressSquash: 0.06` (prima 0.94 / 0.03, poi 0.045: il file
viene migrato da solo). Tenendo premuto un pod resta a **0.92 × 0.86** finché il
dito è giù, poi risale con overshoot a 1.02 in orizzontale e 1.011 in verticale
(l'asse verticale torna su un istante dopo l'altro: è questo che si legge come
gomma e non come ridimensionamento) e si assesta. Misurato nella shell, non
stimato.

La differenza "a vetro" è il **perno**: `fingerPivot()` mette il centro della
compressione sotto il puntatore (limitato a 0.18–0.82 del lato, così un bordo
non collassa). Il vetro quindi "si incava" dove premi: il lato vicino al dito
quasi non si muove, è l'altro che rientra. Al rilascio il perno torna a
`(0.5, 0.5)`, che è il centro di tutto quello che viene dopo (cascata, jiggle,
morph).

## 3bis. Il pod si tira, come i bottoni GTK

Fuori dalla modalità Modifica i tasselli sono pezzi di gelatina: si premono e si
tirano. `onEditPress()` (connesso una volta sola sullo stage in `setupEditor`) su
un pod avvia `startTug()`; il `pointerWatch` per frame chiama `tugTo()` e
`endTug()`:

- il pod **segue il dito** con un limite morbido (`soft(d) = d·62/(62+|d|)`): i
  primi pixel sono quasi 1:1, poi la corsa satura e non scappa dal pannello;
- si **stira con la velocità**, con le stesse costanti del riordino
  (`DRAG_SPEED_FULL`, `DRAG_STRETCH`, `DRAG_UP/DOWN`), su una base di 0.94 — la
  scala premuta — così la deformazione non riporta il pod a grandezza piena;
- con la mano ferma la stirata **si scioglie** da sola (stesso `DRAG_DOWN`);
- al rilascio torna a casa con `EASE_OUT_BACK` in 320 ms e la scala a 1.

Il layout non viene toccato: nessuna cella, nessun salvataggio. I due slider
sono esclusi, perché hanno già il loro trascinamento sul valore.

**Perché al primo giro non si vedeva niente**: `podUnder()` riconosce un pod da
`_macPodId`, e quell'id veniva scritto solo da `rebuildBadges()`/`beginDrag()`,
cioè entrando in modalità Modifica. Fuori dall'editor ogni pod era anonimo, la
pressione non trovava nessuno da tirare. Ora l'id lo scrive `applyGrid()` su ogni
pod, sempre.

Un tap resta un tap: la pressione è lasciata al pod (`EVENT_PROPAGATE`), quindi
se non ti muovi di più di 5 px il click arriva come sempre.

### Dove si preme (come su iOS)

Nella pillola il **cerchio con l'icona è l'interruttore**, tutto il resto apre il
pannello del blocco: i margini, lo spazio attorno al disco, le zone sopra e sotto
il disco sono del widget stesso (non di un controllo), quindi il press arriva a
`TogglePillTile` e il release ravvicinato chiama `onMenu`. La zona del testo ha
già il suo bottone, che fa la stessa cosa. Una pressione che si sposta di più di
8 px è una tirata e non apre niente, così trascinare il pod non apre il pannello
quando lo lasci.

## 4. Liquid Glass (`dist/`)

`dist/animation/jiggle.js` con `class Jiggle`; in `dist/quickSettingsManager.js`
`kick()` all'apertura e ``this._jiggle.update()`` nel tick; `applyMenuFrame()`
in `dist/animation/menuSpring.js` accetta `dx`/`dy`:

```js
animActor.set_scale(frame.scale * (1 + dx), frame.scale * (1 - dy));
```

La molla esistente resta padrona dell'apertura (0.2 → 1 con rimbalzo), il wobble
la inclina appena. Il loop dei frame si ferma solo quando sono a riposo
entrambe; in chiusura il wobble è azzerato.

## Come si verifica (senza indovinare)

La shell non ricarica i moduli: **serve un logout/login**. Per misurare invece
di guardare si può avviare una shell usa-e-getta *headless* con `--unsafe-mode`
e leggerne lo stato via D-Bus:

```bash
dbus-run-session -- bash -c 'echo "$DBUS_SESSION_BUS_ADDRESS" > /tmp/nested.bus;
  exec gnome-shell --headless --unsafe-mode --virtual-monitor 1280x800' &
export DBUS_SESSION_BUS_ADDRESS=$(cat /tmp/nested.bus)
gdbus call --session --dest org.gnome.Shell --object-path /org/gnome/Shell \
  --method org.gnome.Shell.Eval '<espressione>'
```

Misure fatte così su `menu.box.get_last_child()` (il pannello `mac-cc`),
aprendo il menu con `Main.panel.statusArea.quickSettings.menu.open()`:

- primo giro con `jiggle: 0.018` → scala `0.9946 .. 1.0169`: **invisibile**, ed è
  il motivo per cui "non si vedeva niente";
- con `jiggle: 0.05` → `0.987 .. 1.047`: circa 16 px su un pannello da 340, si
  vede;
- press trattenuto → `0.92 / 0.875` per tutta la durata della pressione;
- apertura con perno alto e `swap` → `y 1.000 → 1.047 → 0.986` (si allunga
  verso il basso e rimbalza), `x 0.979 .. 1.006` di contro-movimento,
  `pivot 0.5, 0`.

## 5. Pillola ↔ cerchio

Il passaggio di un tassello da pillola a cerchio (e ritorno) avviene in `fitToggle()`
con `MORPH_MS = 240`. Alla fine della trasformazione, se è stata animata (cioè se
l'ha chiesta l'utente e non è un semplice layout), il blocco riceve lo stesso
jiggle della pressione:

```js
if (morph && t)
    jiggle(t, {amp: MORPH_JIGGLE, response: 0.30, damping: 0.30});  // 0.04
```

`morph` è vero **solo** su un cambio di forma reale. Con `animate` (vero su
ogni passata di layout: un drop, un blocco aggiunto) vibravano tutti i pezzi
insieme — ed era esattamente il "quando lascio il pezzetto ballano tutti".

Così la forma nuova "arriva" con un rimbalzo invece di comparire tagliata.

### Il vetro che scorre durante il morph

La superficie non si limita a cambiare misura sul posto: mentre la forma cambia,
il pod **scorre di 8 px** e si assesta. `translation_x` parte da `+8` quando
diventa cerchio (il materiale rientra dal lato largo) e da `-8` quando torna
pillola, e va a 0 in `MORPH_MS` con `EASE_OUT_BACK`. Per questo `applyGrid()`
azzera `translation_x/y` **prima** di chiamare `fitToggle()`: prima lo faceva
dopo e cancellava lo scorrimento nello stesso frame.

Misura e larghezza usano `EASE_OUT_BACK` (`MORPH_POUR`) invece di
`EASE_OUT_CUBIC`: il vetro supera la sagoma di un filo e torna, invece di
fermarsi esattamente sul bordo. Misurato in headless su Wi-Fi: pillola → cerchio
`translation_x 8 → 0`, `153 → 70`; ritorno `-8 → 0`, `70 → 153 × 73`, scala 1 e
jiggle finito.

**Attenzione**: `toggleSpan()` riscrive il layout, e farlo due volte **non**
riporta alla posizione di partenza (il re-pack con la span diversa sposta i
vicini). Nei test il layout va ripristinato scrivendo il valore originale a
mano, con la shell di test **spenta** (quella vera lo riscrive appena cambia), e
verificato con l'md5 (`a6f93b91…`).

## File

| file | ruolo |
| --- | --- |
| `control-centre-jiggle.js` | modulo `jiggle()` / `stopJiggle()` del CC |
| `liquid-glass-jiggle.js` | classe `Jiggle` per il vetro |
| questo README | aggancio, numeri, misure |
