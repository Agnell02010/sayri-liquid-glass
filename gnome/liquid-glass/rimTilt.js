// Slowly tilts the glass edge light by up to +-40 degrees. The mode is chosen
// in the settings: over time, from the display brightness, or a fixed angle.
// The uniform is pushed to every live glass and repainted only when the value
// really changed, so a fixed tilt costs nothing after the first frame.
//
// Editing this file needs a session restart, not just disable/enable: the shell
// keeps the extension's module graph in memory.
import GLib from 'gi://GLib';
import Gio from 'gi://Gio';
import { forEachGlass } from '../diagnostics/glass.js';

// 20 Hz is smooth enough for a slow swing and cheap on the paint path.
const INTERVAL_MS = 50;
// One full -40 -> +40 -> -40 swing takes 40 seconds.
const PERIOD_MS = 40000;
const MAX_TILT_DEG = 40.0;
const MIN_STEP_DEG = 0.05;
// How often the backlight and brightness files are read.
const BACKLIGHT_CHECK_MS = 1000;
const BRIGHTNESS_READ_MS = 250;

let _timerId = 0;
let _settings = null;
let _ids = [];
let _startUs = 0;
let _lastTilt = NaN;
let _backlightPath = null;
let _backlightCheckedAt = -Infinity;
let _brightness = null;
let _brightnessAt = -Infinity;

function _clamp(value) {
    return Math.min(Math.max(value, -MAX_TILT_DEG), MAX_TILT_DEG);
}

function _findBacklight() {
    try {
        const dir = Gio.File.new_for_path('/sys/class/backlight');
        const children = dir.enumerate_children('standard::name',
            Gio.FileQueryInfoFlags.NONE, null);
        let info;
        while ((info = children.next_file(null)) !== null) {
            const path = `/sys/class/backlight/${info.get_name()}`;
            if (GLib.file_test(`${path}/brightness`, GLib.FileTest.EXISTS) &&
                GLib.file_test(`${path}/max_brightness`, GLib.FileTest.EXISTS))
                return path;
        }
    }
    catch (e) {
        // No backlight (for example a TV): screen light falls back to time.
    }
    return null;
}

function _readBrightness(nowMs) {
    if (nowMs - _backlightCheckedAt >= BACKLIGHT_CHECK_MS) {
        _backlightCheckedAt = nowMs;
        if (!_backlightPath)
            _backlightPath = _findBacklight();
    }
    if (!_backlightPath)
        return null;
    if (nowMs - _brightnessAt < BRIGHTNESS_READ_MS)
        return _brightness;
    _brightnessAt = nowMs;
    try {
        const [okCur, curBytes] = GLib.file_get_contents(`${_backlightPath}/brightness`);
        const [okMax, maxBytes] = GLib.file_get_contents(`${_backlightPath}/max_brightness`);
        if (!okCur || !okMax)
            return _brightness;
        const cur = parseInt(new TextDecoder().decode(curBytes).trim(), 10);
        const max = parseInt(new TextDecoder().decode(maxBytes).trim(), 10);
        if (max > 0 && cur >= 0)
            _brightness = Math.min(Math.max(cur / max, 0), 1);
    }
    catch (e) {
        // Keep the last good value.
    }
    return _brightness;
}

function _tiltForMode(mode, fixedDeg, nowMs) {
    if (mode === 'fixed')
        return _clamp(fixedDeg);
    if (mode === 'light') {
        const brightness = _readBrightness(nowMs);
        if (brightness !== null)
            return _clamp((brightness * 2 - 1) * MAX_TILT_DEG);
        // No readable backlight: behave like the time mode.
    }
    const phase = (nowMs % PERIOD_MS) / PERIOD_MS;
    return _clamp(Math.sin(phase * 2 * Math.PI) * MAX_TILT_DEG);
}

function _apply(tilt) {
    forEachGlass(glass => {
        if (typeof glass.setRimTilt === 'function')
            glass.setRimTilt(tilt);
    });
}

function _tick() {
    if (!_settings)
        return GLib.SOURCE_CONTINUE;
    let mode = 'time';
    let fixedDeg = 0;
    try {
        mode = _settings.get_string('glass-rim-tilt-mode');
        fixedDeg = _settings.get_double('glass-rim-tilt-deg');
    }
    catch (e) {
        mode = 'time';
    }
    const nowMs = (GLib.get_monotonic_time() - _startUs) / 1000;
    const tilt = _tiltForMode(mode, fixedDeg, nowMs);
    if (Number.isFinite(tilt) &&
        (Number.isNaN(_lastTilt) || Math.abs(tilt - _lastTilt) >= MIN_STEP_DEG)) {
        _lastTilt = tilt;
        _apply(tilt);
    }
    return GLib.SOURCE_CONTINUE;
}

export function startRimTilt(settings) {
    stopRimTilt();
    _settings = settings ?? null;
    _startUs = GLib.get_monotonic_time();
    _lastTilt = NaN;
    _backlightPath = null;
    _backlightCheckedAt = -Infinity;
    _brightness = null;
    _brightnessAt = -Infinity;
    if (_settings) {
        const refresh = () => { _lastTilt = NaN; };
        for (const key of ['glass-rim-tilt-mode', 'glass-rim-tilt-deg']) {
            try {
                _ids.push(_settings.connect(`changed::${key}`, refresh));
            }
            catch (e) {
                // A schema without the key leaves the default time mode.
            }
        }
    }
    _timerId = GLib.timeout_add(GLib.PRIORITY_DEFAULT, INTERVAL_MS, _tick);
    _tick();
}

export function stopRimTilt() {
    if (_timerId) {
        GLib.Source.remove(_timerId);
        _timerId = 0;
    }
    if (_settings) {
        for (const id of _ids)
            _settings.disconnect(id);
    }
    _ids = [];
    _settings = null;
    _lastTilt = NaN;
}
