#!/usr/bin/env bash
# Installs the tuned Liquid Glass look: shader, modules, preferences, schema
# and settings into the already installed extension.
set -euo pipefail

UUID="liquid-glass@thinkingcoding1231.gmail.com"
SCHEMA="org.gnome.shell.extensions.$UUID"
# Il path dconf non contiene l'UUID: e' quello dichiarato dallo schema, e un
# dconf load sul path sbagliato non fa niente e non avvisa.
DCONF_PATH="/org/gnome/shell/extensions/liquid-glass/"
EXT="${XDG_DATA_HOME:-$HOME/.local/share}/gnome-shell/extensions/$UUID"
HERE="$(cd "$(dirname "$0")" && pwd)"

[ -d "$EXT/dist" ] || { echo "estensione non trovata in $EXT"; exit 1; }

copy() {
    local src="$HERE/$1" dst="$EXT/$2"
    [ -f "$src" ] || return 0
    mkdir -p "$(dirname "$dst")"
    cp "$src" "$dst"
}

# Area principale
copy extension.js extension.js

# Moduli in dist/
for f in applicationManager.js dockManager.js quickSettingsManager.js; do
    copy "$f" "dist/$f"
done
for f in rimTilt.js glassRenderer.js uniforms.js material.js blur.js cursorLight.js \
         backdropGlass.js stageCopy.js geometry.js toggleGlass.js; do
    copy "$f" "dist/rendering/$f"
done
copy diagnostics-glass.js dist/diagnostics/glass.js
copy glassBounds.js dist/actors/glassBounds.js
copy animation-jiggle.js dist/animation/jiggle.js
copy animation-menuSpring.js dist/animation/menuSpring.js
copy iconBackdrop.js dist/iconStyle/iconBackdrop.js

# Preferenze e shader
copy preferences-advanced.js preferences/advanced.js
copy preferences-pages.js preferences/pages.js
copy glass.frag shaders/glass.frag

# Schema e impostazioni
schema_src="$HERE/$SCHEMA.gschema.xml"
if [ -f "$schema_src" ]; then
    cp "$schema_src" "$EXT/schemas/"
    glib-compile-schemas "$EXT/schemas/"
fi

if [ -f "$HERE/settings.dconf" ]; then
    dconf load "$DCONF_PATH" < "$HERE/settings.dconf"
fi

gnome-extensions disable "$UUID" || true
sleep 1
gnome-extensions enable "$UUID"
echo "Fatto. Esci e rientra dalla sessione per caricare i moduli aggiornati."
