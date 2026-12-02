# Jiggle nella shell — Centro di Controllo e Liquid Glass

Lo stesso "jiggle" dei pulsanti di `gnome/gtk-jelly`, portato nei due punti
dove la shell disegna i suoi pannelli:

- **macos-control-centre-lg@pulsar.local** — il pannello del Centro di Controllo
  che si apre dal menu di sistema;
- **liquid-glass@thinkingcoding1231.gmail.com** — il vetro del Quick Settings
  (Centro di Controllo nativo di GNOME).

## Cos'è

Una molla sottosmorzata sulla **scala** di un attore: non si ferma al valore
finale, lo supera e torna, e i due assi non si muovono della stessa quantità.
Un overshoot uniforme si legge come uno zoom; uno scarto Incrociato dell'1%
circa si legge come gelatina. È esattamente quello che fanno i pulsanti GTK al
rilascio, ma qui non c'è nessuna posizione che cambia: l'attore resta dove la
shell l'ha messo, si muovono solo `scale_x` / `scale_y`.

Fisica (identica nei due file, il secondo è la classe riusabile):

```
ω  = 2π / response          response = 0.32 s
α  = ζ · ω                  ζ = 0.34
ω_d = ω · √(1 − ζ²)
v₀ = amp · ω_d · e^(α·t_picco)     t_picco = atan2(ω_d, α) / ω_d
```

La compensazione `e^(α·t_picco)` serve: con la sola `v₀ = amp · ω_d` lo
smorzamento mangia il 40% prima della prima cresta e quello che si vede è
0.0084 invece di 0.014 (misurato). Risolta in forma chiusa e integrata a
passi di 2 ms, così un frame lento non cambia la forma dell'oscillazione.

Si spegne da sola quando `|x| < 0.0004` e `|v| < 0.01`, riportando la scala a 1
esatto: a riposo non lascia trasformazioni residue.

## Dove è agganciato

### Centro di Controllo (`macos-control-centre-lg@pulsar.local`)

File nuovo `jiggle.js` accanto a `extension.js`, poi in `extension.js`:

```js
import {jiggle} from './jiggle.js';

// in ANIM_DEFAULT
jiggle: 0.018,   // ampiezza del wobble del pannello; 0 = spento

// in _startEntrance(), subito dopo loadAnim()
if (_anim.enabled && _anim.jiggle > 0)
    jiggle(this._panel, {amp: _anim.jiggle});
```

Il bersaglio è `this._panel` (il box `mac-cc`), **non** i singoli tile: la
cascata d'ingresso sta già animando quelli con `ease()`, e due animazioni sulla
stessa scala si combatterebbero. Il pannello non ha altre transizioni, quindi
qui la molla è l'unica proprietaria di `scale_x`/`scale_y`.

`animazione.json` viene riletto a ogni apertura: la chiave `jiggle` viene
aggiunta al file al primo avvio dopo l'aggiornamento (il resto del file non
viene toccato), e basta modificarla e riaprire il pannello — nessun logout —
per cambiarne l'ampiezza.

### Liquid Glass (`liquid-glass@thinkingcoding1231.gmail.com`, solo `dist/`)

File nuovo `dist/animation/jiggle.js` con `class Jiggle`. In
`dist/quickSettingsManager.js`:

```js
import { Jiggle } from './animation/jiggle.js';
this._jiggle = new Jiggle();            // accanto a this._springScale

// in _startAnimation(): la molla parte solo all'apertura
if (targetValue === 1) this._jiggle.kick();
else                   this._jiggle.reset();

// nel tick, prima di applyMenuFrame
const [dx, dy] = this._jiggle.update(elapsedMs);
const done = frame.stopped && this._jiggle.settled;
applyMenuFrame(frame, this.animActor, this.glass, this.menu.actor,
               () => this._syncGeometry(), dx, dy);
```

In `dist/animation/menuSpring.js`, `applyMenuFrame()` prende `dx`/`dy`
(predefiniti 0) e applica:

```js
animActor.set_scale(frame.scale * (1 + dx), frame.scale * (1 - dy));
```

La molla esistente resta padrona dell'apertura (0.2 → 1 con rimbalzo), il
wobble la inclina di un capello: il loop dei frame si ferma solo quando sono a
riposo entrambe, altrimenti il jiggle verrebbe tagliato a metà. In chiusura il
wobble è azzerato: la chiusura mantiene il suo decay semplice, senza rimbalzo.

## Parametri

| chiave | valore | effetto |
| --- | --- | --- |
| `amp` | `0.018` CC / `0.014` vetro | deviazione massima (1.8% / 1.4%) |
| `cross` | `0.55` | quanto il secondo asse va dalla parte opposta |
| `response` | `0.32` s | periodo dell'oscillazione |
| `damping` | `0.34` | 1 = nessun rimbalzo |

Misure fatte sul modulo (`node`, 16 ms per frame): picco `1.3%`, assestamento
in **0.53 s**, scala finale `1,0000`; con frame irregolari (16/33 ms alternati)
stesso picco.

## Installazione e verifica

Nessun build: la shell esegue i file così come sono.

```bash
# controllo di sintassi (i moduli sono ESM)
cp dist/animation/jiggle.js /tmp/j.js && node --check /tmp/j.js
```

La shell tiene in memoria il grafo dei moduli: **le modifiche si vedono solo
dopo un logout/login** (GNOME 51 su Wayland). Dopo il rientro, aprire il Centro
di Controllo: il pannello deve fare un guizzo breve e fermarsi, senza spostarsi
di posizione. Se si vuole più o meno evidente: `jiggle` in
`~/.config/pulsar-cc/animazione.json` per il CC, `amp` in `Jiggle` per il vetro.
