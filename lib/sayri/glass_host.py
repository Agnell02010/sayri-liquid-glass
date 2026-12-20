"""Transparent host windows for the GNOME Liquid Glass extension.

The extension paints its glass *behind* a window, so the only way to get real
compositor glass under Sayri's bar and response card is to put a transparent
window exactly there and let the extension paint it.  The real overlay stays
above these hosts (it is always-on-top) and its translucent surfaces reveal
the glass underneath.

Only NORMAL / DIALOG / MODAL_DIALOG windows are painted by the extension, so
the hosts are X11 NORMAL windows.  They are click-through, never take focus and
never appear in the task switcher.
"""

from __future__ import annotations

import os

import gi

gi.require_version("Gtk", "4.0")
gi.require_version("Gdk", "4.0")
gi.require_version("Gio", "2.0")

from gi.repository import Gdk, Gio, Gtk  # noqa: E402

from .webkit import move_glass_host, pin_glass_host  # noqa: E402

EXTENSION_UUID = "liquid-glass@thinkingcoding1231.gmail.com"
EXTENSION_SCHEMA = f"org.gnome.shell.extensions.{EXTENSION_UUID}"

_GLASS_HOST_CSS = b"""
window.sayri-glass-host,
window.sayri-glass-host.background,
window.sayri-glass-host > contents,
window.sayri-glass-host decoration {
    background: none;
    background-color: transparent;
    background-image: none;
    border: none;
    box-shadow: none;
    outline: none;
}
"""

_css_installed = False


def _install_css() -> None:
    global _css_installed
    if _css_installed:
        return
    try:
        provider = Gtk.CssProvider()
        provider.load_from_data(_GLASS_HOST_CSS)
        display = Gdk.Display.get_default()
        if display is not None:
            Gtk.StyleContext.add_provider_for_display(
                display, provider, Gtk.STYLE_PROVIDER_PRIORITY_USER
            )
        _css_installed = True
    except Exception:  # noqa: BLE001
        pass


def _extension_settings() -> Gio.Settings | None:
    """Load the extension's GSettings schema, wherever it is installed."""
    candidates = [
        os.path.expanduser(
            f"~/.local/share/gnome-shell/extensions/{EXTENSION_UUID}/schemas"
        ),
        f"/usr/share/gnome-shell/extensions/{EXTENSION_UUID}/schemas",
    ]
    default = Gio.SettingsSchemaSource.get_default()
    for directory in candidates:
        if not os.path.isfile(os.path.join(directory, "gschemas.compiled")):
            continue
        try:
            source = Gio.SettingsSchemaSource.new_from_directory(
                directory, default, False
            )
            schema = source.lookup(EXTENSION_SCHEMA, True)
            if schema is not None:
                return Gio.Settings.new_full(schema, None, None)
        except Exception:  # noqa: BLE001
            continue
    try:
        schema = default.lookup(EXTENSION_SCHEMA, True) if default else None
        if schema is not None:
            return Gio.Settings.new_full(schema, None, None)
    except Exception:  # noqa: BLE001
        pass
    return None


def _extension_enabled() -> bool:
    """Whether GNOME Shell currently lists the extension as enabled."""
    try:
        shell = Gio.Settings.new("org.gnome.shell")
        enabled = shell.get_strv("enabled-extensions")
        disabled = shell.get_strv("disabled-extensions")
    except Exception:  # noqa: BLE001
        return True  # cannot tell: let the schema checks decide
    return EXTENSION_UUID in enabled and EXTENSION_UUID not in disabled


def _extension_file() -> str | None:
    for base in (
        os.path.expanduser(
            f"~/.local/share/gnome-shell/extensions/{EXTENSION_UUID}"
        ),
        f"/usr/share/gnome-shell/extensions/{EXTENSION_UUID}",
    ):
        path = os.path.join(base, "dist", "applicationManager.js")
        if os.path.isfile(path):
            return path
    return None


def _x11_backend() -> bool:
    """The glass hosts must be X11/XWayland windows to be positioned and typed."""
    try:
        display = Gdk.Display.get_default()
        return display is not None and "X11" in type(display).__name__
    except Exception:  # noqa: BLE001
        return False


def _sayri_exclusion_present() -> bool:
    path = _extension_file()
    if path is None:
        return False
    try:
        with open(path, "r", encoding="utf-8", errors="ignore") as handle:
            return '_wm.includes("sayri")' in handle.read()
    except Exception:  # noqa: BLE001
        return False


def liquid_glass_available() -> tuple[bool, int]:
    """Return (extension active, shadow reach in pixels).

    The extension enlarges the glass actor by its padding (shadow radius + 20)
    around the window, then insets the visible glass body by the same padding:
    the glass body therefore matches the *window rect*.  Only the drop shadow
    can extend outside that rect, up to `shadow-radius`.  Hosts are inset by
    this reach so the shadow stays inside the bar/card silhouette.

    The hard-coded Sayri exclusion is also checked: if the extension was
    updated and the exclusion came back, the hosts would be ignored and the
    bar would only lose its own blur.  Reporting "not available" keeps the
    current Cairo look intact until `liquid-glass-ext-compat.sh on` is run.
    """
    if not _x11_backend():
        # On a pure Wayland surface the host windows cannot be positioned and
        # cannot be given the right window type, so keep the Cairo fallback.
        return False, 0
    if not _extension_enabled():
        return False, 0
    settings = _extension_settings()
    if settings is None:
        return False, 0
    try:
        enabled = settings.get_boolean("enable-application-glass")
        all_windows = settings.get_boolean("application-glass-all-windows")
        if not enabled or not all_windows:
            return False, 0
        radius = float(settings.get_double("shadow-radius"))
        intensity = float(settings.get_double("shadow-intensity"))
    except Exception:  # noqa: BLE001
        return False, 0
    if _sayri_exclusion_present():
        return False, 0
    if radius > 0 and intensity > 0:
        # The shadow can reach `radius` px outside the window rect.
        reach = max(0, min(100, int(radius + 0.999)))
    else:
        reach = 0
    return True, reach


class GlassHost:
    """One transparent NORMAL window used as a Liquid Glass backdrop."""

    def __init__(self, on_shown=None, title: str | None = None) -> None:
        _install_css()
        self._on_shown = on_shown
        self._enabled = True
        self._visible = False
        self._rect: tuple[int, int, int, int] | None = None
        self._opacity = 1.0
        self._pinned = False

        self.win = Gtk.Window()
        self.win.set_decorated(False)
        self.win.set_resizable(False)
        self.win.set_can_focus(False)
        if title:
            # The extension reads this title to give this host its own corner
            # radius (capsule for the pill, concentric radius for the card).
            self.win.set_title(title)
        try:
            self.win.set_focusable(False)
        except Exception:  # noqa: BLE001
            pass
        self.win.add_css_class("sayri-glass-host")
        self.win.set_child(Gtk.Box())
        self.win.set_default_size(1, 1)
        self.win.set_visible(False)

        self.win.connect("realize", self._on_realize)
        self.win.connect("map", self._on_map)

    # ── geometry ────────────────────────────────────────────────────
    def _apply(self) -> None:
        # Realize/map can arrive after the animation has already moved the
        # host.  Re-apply the *current* rect and opacity: a late event must
        # never snap the glass back to the drop position or to alpha 0.
        rect = self._rect
        if rect is not None and self._visible and move_glass_host(
            self.win, left_margin=rect[0], top_margin=rect[1],
            width=rect[2], height=rect[3], opacity=self._opacity,
        ):
            return
        fn = getattr(self.win, "_reassert_x11_position", None)
        if fn is not None:
            fn()

    def _on_realize(self, *_args) -> None:
        # Full pin exactly once, now that the X surface exists: window type,
        # EWMH states, input hints and the initial opacity.  Later frames use
        # the cheap move_glass_host() path.
        fn = getattr(self.win, "_reassert_x11_position", None)
        if fn is not None:
            fn()
        else:
            self._apply()

    def _on_map(self, *_args) -> None:
        self._apply()
        if self._on_shown is not None:
            self._on_shown()

    def set_enabled(self, enabled: bool) -> None:
        enabled = bool(enabled)
        if enabled == self._enabled:
            return
        self._enabled = enabled
        if not enabled:
            self.hide()

    def set_geometry(self, x: int, y: int, width: int, height: int,
                     opacity: float | None = None) -> bool:
        """Move/resize/fade the host; return True when it mapped or changed."""
        if not self._enabled or width <= 0 or height <= 0:
            self.hide()
            return False
        rect = (int(x), int(y), int(width), int(height))
        alpha = self._opacity if opacity is None else max(
            0.0, min(1.0, float(opacity))
        )
        mapped = not self._visible
        changed = rect != self._rect or abs(alpha - self._opacity) > 0.002
        if not mapped and not changed:
            return False
        size_changed = self._rect is None or rect[2:] != self._rect[2:]
        self._rect = rect
        self._opacity = alpha
        if size_changed:
            self.win.set_default_size(width, height)
        if mapped or not self._pinned:
            # First geometry (and every re-map): full pin with type, EWMH
            # states, input hints and opacity, before the window is shown.
            # The opacity is written before the map below, so the first
            # composited frame already matches the Cairo surface behind it.
            pin_glass_host(
                self.win, top_margin=y, left_margin=x,
                width=width, height=height, opacity=alpha,
            )
            self._pinned = True
        elif not move_glass_host(
            self.win, left_margin=x, top_margin=y,
            width=width, height=height, opacity=alpha,
        ):
            # Surface not ready yet: fall back to the full path once.
            pin_glass_host(
                self.win, top_margin=y, left_margin=x,
                width=width, height=height, opacity=alpha,
            )
        if mapped:
            # set_visible(True) maps the window without asking for activation.
            self.win.set_visible(True)
            self._visible = True
        else:
            self._apply()
        return mapped or changed

    # ── visibility ──────────────────────────────────────────────────
    def hide(self) -> None:
        if self._visible:
            self.win.set_visible(False)
            self._visible = False

    def destroy(self) -> None:
        try:
            self.win.destroy()
        except Exception:  # noqa: BLE001
            pass
        self._visible = False
