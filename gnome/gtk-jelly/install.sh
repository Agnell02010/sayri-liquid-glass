#!/usr/bin/env bash
# Installa la GTK 4.24.2 "jelly" (semaforo + slider + toggle) in $HOME:
#   1. sorgenti in ~/.cache/gtk-jelly, patch, build, install in ~/.local/gtk-jelly
#   2. css/pulsar*.css in ~/.config/gtk-4.0 (li carica la GTK patchata)
#   3. demo in ~/.local/share/gtk-jelly-demo + ~/.local/bin/pulsar-jelly-demo
#   4. ~/.config/environment.d/gtk-jelly.conf per la sessione
# Nessun sudo. Dopo l'installazione serve un logout.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
VER=4.24.2
SRC="${SRC:-$HOME/.cache/gtk-jelly}"
PREFIX="${PREFIX:-$HOME/.local/gtk-jelly}"
CONFIG="${XDG_CONFIG_HOME:-$HOME/.config}"

say() { printf '\n== %s\n' "$*"; }
need() { command -v "$1" >/dev/null 2>&1 || { echo "manca $1"; exit 1; }; }

need curl
need patch
need meson
need ninja
need pkg-config

# ---- 1. sorgenti ------------------------------------------------------------
mkdir -p "$SRC"
cd "$SRC"
if [ ! -f "gtk-$VER.tar.xz" ]; then
    say "scarico gtk-$VER.tar.xz"
    curl -fL -o "gtk-$VER.tar.xz" \
        "https://download.gnome.org/sources/gtk/4.24/gtk-$VER.tar.xz"
fi
if [ ! -d "gtk-$VER" ]; then
    say "estraggo gtk-$VER"
    tar xf "gtk-$VER.tar.xz"
fi

# ---- 2. patch ---------------------------------------------------------------
cd "$SRC/gtk-$VER"
if patch -p1 --dry-run -s -f < "$HERE/gtk-jelly-$VER.patch" >/dev/null 2>&1; then
    say "applico la patch"
    patch -p1 < "$HERE/gtk-jelly-$VER.patch"
else
    say "patch gia' applicata (o non applicabile): proseguo con la build"
fi

# ---- 3. build ---------------------------------------------------------------
if [ ! -d build ]; then
    say "configuro (prefix $PREFIX)"
    meson setup build --prefix="$PREFIX" --buildtype=release \
        -Dx11-backend=true -Dwayland-backend=true \
        -Dmedia-gstreamer=disabled -Dprint-cpdb=disabled -Dprint-cups=disabled \
        -Dvulkan=disabled -Dcloudproviders=disabled -Dsysprof=disabled \
        -Dtracker=disabled -Dcolord=disabled -Daccesskit=disabled \
        -Dintrospection=disabled -Ddocumentation=false -Dman-pages=false \
        -Dscreenshots=false -Dbuild-demos=false -Dbuild-examples=false \
        -Dbuild-tests=false -Dbuild-testsuite=false
fi
say "compilo e installo in $PREFIX"
ninja -C build -j"$(nproc)" install

# ---- 4. CSS -----------------------------------------------------------------
say "installo il CSS Pulsar in $CONFIG/gtk-4.0"
mkdir -p "$CONFIG/gtk-4.0"
cp -f "$HERE/css/pulsar.css" "$HERE/css/pulsar-dark.css" "$CONFIG/gtk-4.0/"

# ---- 5. demo ----------------------------------------------------------------
DEMO="$HOME/.local/share/gtk-jelly-demo"
say "installo la demo in $DEMO"
mkdir -p "$DEMO" "$HOME/.local/bin"
cp -f "$HERE/demo/app.js" "$HERE/demo/liquid-glass.css" \
      "$HERE/demo/pulsar-jelly-demo" "$HERE/demo/debug-demo.sh" \
      "$HERE/demo/apply-liquid-glass.sh" "$DEMO/"
chmod +x "$DEMO/pulsar-jelly-demo" "$DEMO/debug-demo.sh" "$DEMO/apply-liquid-glass.sh"
ln -sf "$DEMO/pulsar-jelly-demo" "$HOME/.local/bin/pulsar-jelly-demo"
"$DEMO/apply-liquid-glass.sh" || true

# ---- 6. ambiente di sessione ------------------------------------------------
say "scrivo $CONFIG/environment.d/gtk-jelly.conf"
mkdir -p "$CONFIG/environment.d"
cat > "$CONFIG/environment.d/gtk-jelly.conf" <<EOF
# GTK patchata "jelly": semaforo, slider e toggle. Vale per tutte le app della
# sessione; togli questo file per tornare alla GTK di sistema.
LD_LIBRARY_PATH=$PREFIX/lib
EOF

cat <<EOF

Fatto. La lib patchata e' in $PREFIX/lib (GTK $VER).
Serve un LOGOUT (o un riavvio) perche' le app gia' aperte usano ancora la GTK
di sistema. Poi: pulsar-jelly-demo per provare la demo.
EOF
