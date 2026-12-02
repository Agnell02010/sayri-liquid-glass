#!/usr/bin/env gjs
// Pulsar OS - vetrina della fisica gelatina (GTK patchata) + liquid glass.
// Avvio: LD_LIBRARY_PATH=$HOME/.local/gtk-jelly/lib gjs app.js
imports.gi.versions.Gtk = '4.0';
const { Gtk, Gdk, Gio, GLib } = imports.gi;

Gtk.init();

const display = Gdk.Display.get_default();

const style = new Gtk.CssProvider();
style.load_from_string(`
window.jelly-demo { background-color: #000000; }

/* niente piu' multicromo: sfondo nero pieno, cosi' il vetro si legge */
.stage {
  background-color: #000000;
  background-image: none;
}

.card {
  background-color: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 18px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.22);
  padding: 16px;
}

.card-title { color: rgba(255, 255, 255, 0.62); font-size: 10px; font-weight: 700; }

/* variante chiara, attivata dal toggle "Sfondo bianco" */
.jelly-demo.light-bg { background-color: #ffffff; }
.jelly-demo.light-bg .stage { background-color: #ffffff; background-image: none; }
.jelly-demo.light-bg .headline { color: #111111; }
.jelly-demo.light-bg .card-title { color: rgba(0, 0, 0, 0.55); }
.jelly-demo.light-bg .hint { color: rgba(0, 0, 0, 0.50); }
.jelly-demo.light-bg .card {
  background-color: rgba(0, 0, 0, 0.05);
  border-color: rgba(0, 0, 0, 0.12);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.70);
}
.hint { color: rgba(255, 255, 255, 0.55); font-size: 11px; }
.headline { color: #ffffff; font-size: 18px; font-weight: 700; }
`);
Gtk.StyleContext.add_provider_for_display(display, style, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION);

// ---- accent di sistema ----------------------------------------------------
// La linea e il vetro del pomello prendono il colore scelto in Impostazioni
// (GNOME 47+: org.gnome.desktop.interface accent-color), e si aggiornano
// quando lo cambi: niente hex fissi.
const ACCENTS = {
    blue: '#0086fd', teal: '#2190a3', green: '#26a269', yellow: '#e5a50a',
    orange: '#e66100', red: '#c01c28', pink: '#e470a5', purple: '#9141ac',
    slate: '#6f8396',
};

const interfaceSettings = (() => {
    try {
        const source = Gio.SettingsSchemaSource.get_default();
        if (source && source.lookup('org.gnome.desktop.interface', true))
            return new Gio.Settings({ schema_id: 'org.gnome.desktop.interface' });
    } catch (e) {
        log('accent: ' + e);
    }
    return null;
})();

const hasAccentKey = !!interfaceSettings &&
    interfaceSettings.settings_schema.has_key('accent-color');

function currentAccent() {
    if (hasAccentKey)
        return ACCENTS[interfaceSettings.get_string('accent-color')] || ACCENTS.blue;
    return ACCENTS.blue;
}

const accentProvider = new Gtk.CssProvider();

function loadAccentCss() {
    const hex = currentAccent();

    accentProvider.load_from_string(`
.jelly-demo scale > trough > highlight,
.jelly-demo scale > trough > fill,
.jelly-demo scale.horizontal:not(.marks-before):not(.marks-after) > trough > highlight,
.jelly-demo scale.vertical:not(.marks-before):not(.marks-after) > trough > highlight {
  background-color: ${hex};
  background-image: none;
}

/* Slider a riposo: pastiglia BIANCA piena e PICCOLA (30x20), come macOS.
   Niente nastro scuro, niente vetro, niente immagini: il corpo e' opaco,
   quindi la pista non traspare e non c'e' nessun "velo" bianco da mostrare. */
.jelly-demo scale.horizontal:not(.marks-before):not(.marks-after) > trough > slider {
  margin: -8px;
  min-width: 30px;
  min-height: 20px;
  background-color: #ffffff;
  background-image: none;
  border: none;
  border-radius: 9999px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18);
  transition: none;
}

.jelly-demo scale.vertical:not(.marks-before):not(.marks-after) > trough > slider {
  margin: -8px;
  min-width: 20px;
  min-height: 30px;
  background-color: #ffffff;
  background-image: none;
  border: none;
  border-radius: 9999px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18);
  transition: none;
}

/* Pista un filo piu' spessa anche qui (la regola globale nei file tema vale
   per tutte le app, questa e' quella della demo a priorita' 900). */
.jelly-demo scale.horizontal:not(.marks-before):not(.marks-after) > trough {
  min-height: 6px;
}

.jelly-demo scale.vertical:not(.marks-before):not(.marks-after) > trough {
  min-width: 6px;
}

/* Press: il pomello diventa trasparente e la capsula di vetro la disegna il C
   (range_draw_glass, attiva con .jelly-capsule). Cresce con la sua molla e ha
   gia' la linea accent dentro: non c'e' nessuna immagine CSS da scambiare e
   nessuna dissolvenza, quindi lo sfarfallio bianco<->vetro sparisce. La
   dimensione CSS resta 30x20: il vetro (40x26) sborda da solo, piu' grande.
   Gli stati sono SOLO .dragging e .sliding, gli stessi due che range_glass_active
   guarda in C: se qui ci fosse un terzo stato (per esempio :active) il pomello
   diventerebbe trasparente senza che nessuno disegni la capsula. */
.jelly-demo scale.horizontal:not(.marks-before):not(.marks-after).dragging > trough > slider,
.jelly-demo scale.horizontal:not(.marks-before):not(.marks-after).sliding > trough > slider {
  margin: -8px;
  min-width: 30px;
  min-height: 20px;
  background-color: transparent;
  background-image: none;
  border: none;
  box-shadow: none;
}

/* Verticale: stessa pastiglia, ruotata. Senza questa regola il pomello
   diventava 30x20 anche in verticale (rilayout a ogni press). */
.jelly-demo scale.vertical:not(.marks-before):not(.marks-after).dragging > trough > slider,
.jelly-demo scale.vertical:not(.marks-before):not(.marks-after).sliding > trough > slider {
  margin: -8px;
  min-width: 20px;
  min-height: 30px;
  background-color: transparent;
  background-image: none;
  border: none;
  box-shadow: none;
}

/* Toggle: pista VERDE come prima e riflesso del press verde (il tema lo fa
   con l'accent, che su questo desktop e' blu). Tutto il resto e' del tema. */
.jelly-demo switch:checked,
.jelly-demo switch:checked:hover,
.jelly-demo switch:checked:active {
  background-color: #3cbe6e;
  background-image: none;
}

.jelly-demo switch:active > slider,
.jelly-demo switch:checked:active > slider {
  box-shadow: inset 1px 2px 1px -1px #3cbe6e, inset -1px -1px 1px -1px white;
}

/* Niente dissolvenze di colore su slider e pomello del toggle: il tema anima
   background e border per 100/150ms, ed era quella la sfumatura bianco<->vetro.
   La molla in C fa tutto il movimento. */
.jelly-demo scale > trough > slider,
.jelly-demo scale > trough > slider:hover,
.jelly-demo scale > trough > slider:active,
.jelly-demo scale.dragging > trough > slider,
.jelly-demo scale.sliding > trough > slider {
  transition: none;
}
`);
}

loadAccentCss();
// Il tema sta in ~/.config/gtk-4.0/gtk.css, che GTK carica a priority USER
// (800): con APPLICATION perdevamo sempre, con USER perdeva ancora sui toggle
// in :active (il tema ha una regola per switch:checked:active). A 900 le
// nostre regole, tutte limitate a .jelly-demo, vincono sempre sul tema.
Gtk.StyleContext.add_provider_for_display(display, accentProvider, 900);

if (hasAccentKey)
    interfaceSettings.connect('changed::accent-color', loadAccentCss);

function card(title, child) {
    const box = new Gtk.Box({ orientation: Gtk.Orientation.VERTICAL, spacing: 10 });
    box.add_css_class('card');
    const label = new Gtk.Label({ label: title, xalign: 0 });
    label.add_css_class('card-title');
    box.append(label);
    box.append(child);
    return box;
}

const win = new Gtk.Window({
    title: 'Pulsar — Liquid Glass (GTK jelly)',
    default_width: 560,
    default_height: 760,
});
win.add_css_class('jelly-demo');

const root = new Gtk.Box({ orientation: Gtk.Orientation.VERTICAL, spacing: 14 });
root.add_css_class('stage');
root.set_margin_top(22);
root.set_margin_bottom(22);
root.set_margin_start(22);
root.set_margin_end(22);

const headline = new Gtk.Label({ label: 'Liquid Glass + gelatina', xalign: 0, hexpand: true });
headline.add_css_class('headline');

// Sfondo: nero o bianco, si sceglie da qui.
const bgLabel = new Gtk.Label({ label: 'Sfondo bianco', xalign: 0 });
bgLabel.add_css_class('hint');
const bgSwitch = new Gtk.Switch({ valign: Gtk.Align.CENTER });
bgSwitch.connect('notify::active', () => {
    if (bgSwitch.get_active())
        win.add_css_class('light-bg');
    else
        win.remove_css_class('light-bg');
});

const headlineRow = new Gtk.Box({ orientation: Gtk.Orientation.HORIZONTAL, spacing: 10 });
headlineRow.append(headline);
headlineRow.append(bgLabel);
headlineRow.append(bgSwitch);
root.append(headlineRow);

const hint = new Gtk.Label({ label: 'Tieni premuto: il widget si schiaccia dal centro. Trascina veloce: la molla insegue.', xalign: 0, wrap: true });
hint.add_css_class('hint');
root.append(hint);

// --- slider ---
const adj = new Gtk.Adjustment({
    lower: 0, upper: 100, step_increment: 1, page_increment: 10, value: 62,
});
const scale = new Gtk.Scale({
    orientation: Gtk.Orientation.HORIZONTAL,
    adjustment: adj,
    draw_value: false,
    hexpand: true,
});
// Vetro disegnato dal C (capsula + linea accent) al posto del pomello CSS:
// e' lui che cresce con la molla, cosi' non c'e' nulla da ridipingere.
scale.add_css_class('jelly-capsule');
const scaleBox = new Gtk.Box({ orientation: Gtk.Orientation.VERTICAL, spacing: 4 });
scaleBox.append(scale);
const scaleValue = new Gtk.Label({ label: '62', xalign: 1 });
scaleValue.add_css_class('hint');
scaleBox.append(scaleValue);
adj.connect('value-changed', () => {
    scaleValue.set_label(String(Math.round(adj.get_value())));
});
root.append(card('SLIDER', scaleBox));

// --- switch ---
const sw = new Gtk.Switch({ valign: Gtk.Align.CENTER });
// Il toggle e' quello del tema, senza nulla di nostro sopra: solo il jiggle
// del pomello (jelly-pull) e l'animazione di scorrimento restano.
const swRow = new Gtk.Box({ orientation: Gtk.Orientation.HORIZONTAL, spacing: 12 });
const swLabel = new Gtk.Label({ label: 'Liquid Glass', xalign: 0, hexpand: true });
swRow.append(swLabel);
swRow.append(sw);
root.append(card('TOGGLE', swRow));

// --- checkbox ---
const chk = new Gtk.CheckButton({ label: 'Checkbox', active: true });
root.append(card('CHECKBOX', chk));

// --- bottone ---
const btn = new Gtk.Button({ label: 'Bottone', hexpand: false });
btn.set_halign(Gtk.Align.START);
root.append(card('BOTTONE', btn));

// --- area trascinabile ---
// Niente GtkGestureDrag: ha una soglia di 8px e rilancia un riallocamento per
// ogni evento. Qui il chip insegue il puntatore una volta per frame.
const stage = new Gtk.Fixed();
stage.set_size_request(-1, 170);
const chip = new Gtk.Button({ label: 'Trascinami' });
// Pezzo spostabile: la sua gomma la pilota questo file (azione "jelly-pull").
// La classe dice a GTK di non applicarci anche la deformazione dei pulsanti.
chip.add_css_class('draggable');
let chipX = 24, chipY = 60;
stage.put(chip, chipX, chipY);

let held = false, offX = 0, offY = 0, ptrX = 0, ptrY = 0, tickId = 0;
let lostFrames = 0, moveSpeed = 0, lastMove = 0, pollDX = 0, pollDY = 0;

// Stessa molla dello slider, pilotata da qui: l'azione "jelly-pull" (sx, sy,
// stiffness, damping) e' installata su GtkWidget nella GTK patchata.
function jellyPull(sx, sy, k, c) {
    chip.activate_action('jelly-pull', new GLib.Variant('(dddd)', [sx, sy, k, c]));
}

// Il controller sta sulla finestra: durante il grab del bottone i movimenti
// arrivano comunque alla catena degli antenati, mentre sullo stage si fermavano.
const motion = new Gtk.EventControllerMotion();
motion.set_propagation_phase(Gtk.PropagationPhase.CAPTURE);
win.add_controller(motion);
motion.connect('motion', (controller, x, y) => {
    ptrX = x;   // coordinate finestra
    ptrY = y;
});

function stageOrigin() {
    const [ok, bounds] = stage.compute_bounds(win);
    return ok ? bounds.origin : { x: 0, y: 0 };
}

// Legge il puntatore dal compositor: durante il grab del bottone gli eventi di
// movimento non arrivano ai controller, quindi si campiona una volta per frame.
function pointerInWindow() {
    const seat = Gdk.Display.get_default().get_default_seat();
    const device = seat ? seat.get_pointer() : null;
    if (!device)
        return null;
    const r = win.get_surface().get_device_position(device);
    if (!r)
        return null;
    return { ok: r[0], x: r[1], y: r[2] };
}

function dragTick() {
    if (!held) {
        tickId = 0;
        return false;
    }
    const p = pointerInWindow();
    if (p && p.ok) {
        /* Il compositor da' coordinate della SUPERFICIE, i gesture quelle del
         * widget finestra: lo scarto e' misurato al press in pollDX/pollDY,
         * altrimenti il chip saltava in basso a destra appena afferrato. */
        ptrX = p.x + pollDX;
        ptrY = p.y + pollDY;
        lostFrames = 0;
    } else if (++lostFrames > 300) {
        /* nessuna posizione per 5 s: il puntatore se n'e' andato, chiudo */
        endGrab();
        tickId = 0;
        return false;
    }
    const maxX = Math.max(0, stage.get_width() - chip.get_width());
    const maxY = Math.max(0, stage.get_height() - chip.get_height());
    const o = stageOrigin();
    const nx = Math.round(Math.max(0, Math.min(maxX, ptrX - o.x - offX)));
    const ny = Math.round(Math.max(0, Math.min(maxY, ptrY - o.y - offY)));
    const dx = nx - chipX;
    const dy = ny - chipY;

    if (dx !== 0 || dy !== 0) {
        chipX = nx;
        chipY = ny;
        stage.move(chip, chipX, chipY);
    }

    /* deformazione nella direzione del movimento, come lo slider: si stira
       lungo l'asse in cui si va e si schiaccia sull'altro */
    const now = GLib.get_monotonic_time();
    const dt = lastMove ? (now - lastMove) / 1000000 : 1 / 60;
    lastMove = now;
    const inst = dt > 0.0005 ? Math.sqrt(dx * dx + dy * dy) / dt : 0;
    moveSpeed += (inst - moveSpeed) * 0.35;

    const t = Math.min(moveSpeed / 1800, 1);
    const s = 0.05 + 0.30 * t;
    let sx = 1 + s, sy = 1 - s * 0.62;
    if (Math.abs(dy) > Math.abs(dx)) {
        sx = 1 - s * 0.62;
        sy = 1 + s;
    }
    jellyPull(t < 0.02 ? 1 : sx, t < 0.02 ? 1 : sy, 700, 11);

    return true;
}

// Il press lo prende la FINESTRA, non il chip: il GtkButton ha gia' la sua
// GtkGestureClick, che rivendica la sequenza e faceva arrivare "stopped" alla
// nostra subito dopo il press (era questo a fermare il chip dopo un fotogramma).
function endGrab() {
    if (!held)
        return;
    held = false;
    lostFrames = 0;
    moveSpeed = 0;
    lastMove = 0;
    chip.remove_css_class('dragging');
    jellyPull(1, 1, 620, 14);
}

const click = new Gtk.GestureClick();
click.set_button(1);
win.add_controller(click);
click.connect('pressed', (gesture, n_press, x, y) => {
    /* Il press vale solo se cade davvero dentro il chip (coordinate della
     * finestra, le stesse del gesture). */
    let bx, by, bw, bh;
    const [ok, b] = chip.compute_bounds(win);
    if (ok) {
        bx = b.origin.x; by = b.origin.y;
        bw = b.size.width; bh = b.size.height;
    } else {
        const so = stageOrigin();
        bx = so.x + chipX; by = so.y + chipY;
        bw = chip.get_width(); bh = chip.get_height();
    }
    if (x < bx || x > bx + bw || y < by || y > by + bh)
        return;

    offX = x - bx;
    offY = y - by;
    ptrX = x;
    ptrY = y;

    /* calibra lo scarto fra coordinate del compositor e della finestra */
    const p = pointerInWindow();
    pollDX = (p && p.ok) ? x - p.x : 0;
    pollDY = (p && p.ok) ? y - p.y : 0;
    held = true;
    lostFrames = 0;
    moveSpeed = 0;
    lastMove = 0;
    chip.add_css_class('dragging');
    if (tickId === 0)
        tickId = chip.add_tick_callback(dragTick);
});
click.connect('released', endGrab);
root.append(card('TRASCINAMI', stage));

const loop = new GLib.MainLoop(null, false);
win.connect('close-request', () => {
    loop.quit();
    return false;
});
win.set_child(root);
win.present();

print('DEMO READY');
loop.run();
