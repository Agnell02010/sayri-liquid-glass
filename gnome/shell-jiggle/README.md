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
if (_anim.enabled && _anim.jiggle > 0)
    jiggle(this._panel, {amp: _anim.jiggle});
```

Bersaglio: `this._panel` (il box `mac-cc`), **non** i tile: la cascata
d'ingresso li anima già con `ease()` e due animazioni sulla stessa scala si
combatterebbero.

`animazione.json` viene riletto a ogni apertura. La chiave `jiggle` viene
aggiunta da sola al file e i valori che erano i vecchi default (1.8%) vengono
portati a quelli nuovi — un valore diverso è considerato scelta dell'utente e
resta.

## 2. Blocco trascinato nei pannelli (`pannelli.js`)

Il riordino live dei blocchi ora ha la stessa gomma dei pulsanti GTK:

- al momento della presa il blocco va a **1.03** e il perno si sposta **sotto il
  dito**, così la stirata cresce allontanandosi dal puntatore invece di far
  scivolare il blocco da sotto la mano;
- durante il trascinamento si stira **lungo** la direzione del dito e cede di
  traverso (in diagonale si stirano entrambi gli assi);

  ```js
  const pull = Math.min(len, 200) / 200;          // 0 → 1 in 200 px
  const s = 0.09 * pull;
  scale_x = 1.03 + s * (ux − 0.45·uy);
  scale_y = 1.03 + s * (uy − 0.45·ux);
  ```

- al rilascio la scala torna 1 e parte il jiggle (`amp 0.045`, `response 0.30`,
  `ζ 0.30`), poi il blocco scivola nella sua cella come prima.

È una trasformazione di disegno: la griglia, le celle e il bersaglio del drop
non cambiano.

Misure della formula:

| trascinamento | scala x | scala y |
| --- | --- | --- |
| presa (0 px) | 1.0300 | 1.0300 |
| 60 px orizzontale | 1.0570 | 1.0178 |
| 200 px orizzontale | 1.1200 | 0.9895 |
| 200 px verticale | 0.9895 | 1.1200 |
| 200 px diagonale | 1.0649 | 1.0649 |

## 3. Pressione trattenuta

`pressScale: 0.92` e `pressSquash: 0.045` (prima 0.94 / 0.03): tenendo premuto un
pod resta a **0.92 × 0.875** finché il dito è giù, poi risale con overshoot a
1.02 e si assesta. Misurato nella shell, non stimato.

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
- press trattenuto → `0.92 / 0.875` per tutta la durata della pressione.

## File

| file | ruolo |
| --- | --- |
| `control-centre-jiggle.js` | modulo `jiggle()` / `stopJiggle()` del CC |
| `liquid-glass-jiggle.js` | classe `Jiggle` per il vetro |
| questo README | aggancio, numeri, misure |
