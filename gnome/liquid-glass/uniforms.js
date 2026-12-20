import { setUniformArray } from '../shellVersion.js';
// Mac glass rim: the crisp white line on the top/bottom edges and the black
// inner AO edge on the sides, the same edge the Mac control centre has. It is
// applied to every Liquid Glass surface while the Mac style is selected; in
// PulsarOS the original values are restored.
const MAC_RIM = {
    ao_intensity: 0.78,
    ao_radius: 2.4,
    rim_directional_power: 2.0,
    light_angle_deg: 270.0,
    rim_intensity: 1.0,
    rim_light_color_intensity: 1.0,
    rim_width: 2.4,
    rim_power: 3.0,
};
const MAC_RIM_KEYS = Object.keys(MAC_RIM);
const allStates = new Set();
let macRimOn = false;
export function setMacRimEnabled(on) {
    on = !!on;
    if (on === macRimOn)
        return;
    macRimOn = on;
    for (const state of allStates)
        state._syncMacRim();
}
if (typeof globalThis !== 'undefined')
    globalThis.__pulsarLgMacRim = setMacRimEnabled;
export class UniformState {
    _pipeline = null;
    _isDock = false;
    _macRimOrig = new Map();
    _macRimSkip = false;
    constructor() {
        allStates.add(this);
    }
    get values() { return this._pendingUniforms; }
    attach(pipeline) {
        this._pipeline = pipeline;
        this._compUniforms.clear();
        this._compUniformArrays.clear();
        // A new pipeline holds none of the buffered values yet.
        this._appliedUniforms.clear();
        this._appliedUniformArrays.clear();
        if (pipeline)
            this.flush();
    }
    takeDirty() {
        const changed = this._uniformsDirty;
        this._uniformsDirty = false;
        return changed;
    }
    clear() {
        this.attach(null);
        this._pendingUniforms.clear();
        this._pendingUniformArrays.clear();
        this._uniformsDirty = false;
        this._isDock = false;
        this._macRimOrig.clear();
        allStates.delete(this);
    }
    // Uniform locations in the current pipeline.
    _compUniforms = new Map();
    _compUniformArrays = new Map();
    // Every value set so far, kept so a new pipeline can be seeded with them.
    _pendingUniforms = new Map();
    _pendingUniformArrays = new Map();
    // What the pipeline currently holds, so flush() (every paint) writes only
    // changed values instead of about 60 scalars and 8 arrays.
    _appliedUniforms = new Map();
    _appliedUniformArrays = new Map();
    // Set when a value actually changed; the glass repaints only then.
    // Changes behind the glass arrive through the relays, not here.
    _uniformsDirty = false;
    // Sets a float uniform, buffered until attach() provides a pipeline.
    set(name, value) {
        if (name === 'isDock') {
            this._isDock = value > 0.5;
            this._writeRaw(name, value);
            if (macRimOn)
                this._syncMacRim();
            return;
        }
        if (macRimOn && !this._isDock && !this._macRimSkip) {
            if (name === 'mac_rim') {
                if (!this._macRimOrig.has(name))
                    this._macRimOrig.set(name, value);
                value = 1.0;
            } else if (Object.prototype.hasOwnProperty.call(MAC_RIM, name)) {
                if (!this._macRimOrig.has(name) || value !== MAC_RIM[name])
                    this._macRimOrig.set(name, value);
                value = MAC_RIM[name];
            }
        }
        this._writeRaw(name, value);
    }
    _syncMacRim() {
        if (this._macRimSkip)
            return;
        if (macRimOn && !this._isDock) {
            for (const k of MAC_RIM_KEYS) {
                if (!this._pendingUniforms.has(k))
                    continue;
                if (!this._macRimOrig.has(k))
                    this._macRimOrig.set(k, this._pendingUniforms.get(k));
                this._writeRaw(k, MAC_RIM[k]);
            }
            if (!this._macRimOrig.has('mac_rim')) {
                this._macRimOrig.set('mac_rim',
                    this._pendingUniforms.has('mac_rim') ? this._pendingUniforms.get('mac_rim') : 0.0);
            }
            this._writeRaw('mac_rim', 1.0);
        } else {
            for (const [k, v] of this._macRimOrig)
                this._writeRaw(k, v);
            this._macRimOrig.clear();
        }
    }
    _writeRaw(name, value) {
        if (this._pendingUniforms.get(name) === value)
            return;
        this._pendingUniforms.set(name, value);
        this._uniformsDirty = true;
        if (this._pipeline) {
            this._applyUniform(name, value);
        }
    }
    _applyUniform(name, value) {
        if (!this._pipeline)
            return;
        if (this._appliedUniforms.get(name) === value)
            return;
        let loc = this._compUniforms.get(name);
        if (loc === undefined) {
            loc = this._pipeline.get_uniform_location(name);
            this._compUniforms.set(name, loc);
        }
        this._pipeline.set_uniform_1f(loc, value);
        this._appliedUniforms.set(name, value);
    }
    flush() {
        for (const [name, value] of this._pendingUniforms) {
            this._applyUniform(name, value);
        }
        for (const [name, values] of this._pendingUniformArrays) {
            this._applyUniformArray(name, values);
        }
    }
    // Sets a float array uniform (e.g. region_x[16]), buffered like set().
    setArray(name, values) {
        const prev = this._pendingUniformArrays.get(name);
        if (prev && prev.length === values.length) {
            let same = true;
            for (let i = 0; i < values.length; i++) {
                if (prev[i] !== values[i]) {
                    same = false;
                    break;
                }
            }
            if (same)
                return;
        }
        // Callers reuse their arrays, so keep a copy to compare against.
        this._pendingUniformArrays.set(name, values.slice());
        this._uniformsDirty = true;
        if (this._pipeline) {
            this._applyUniformArray(name, values);
        }
    }
    _applyUniformArray(name, values) {
        if (!this._pipeline)
            return;
        const applied = this._appliedUniformArrays.get(name);
        if (applied && applied.length === values.length) {
            let same = true;
            for (let i = 0; i < values.length; i++) {
                if (applied[i] !== values[i]) {
                    same = false;
                    break;
                }
            }
            if (same)
                return;
        }
        let loc = this._compUniformArrays.get(name);
        if (loc === undefined) {
            loc = this._pipeline.get_uniform_location(name);
            this._compUniformArrays.set(name, loc);
        }
        setUniformArray(this._pipeline, loc, name, values);
        this._appliedUniformArrays.set(name, values.slice());
    }
}
