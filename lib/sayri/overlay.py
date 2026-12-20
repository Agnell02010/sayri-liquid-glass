"""Sayri overlay: single transparent window containing the WebKit Siri Orb
and animated Chroma-Ring Cajita, pinned to the TOP-RIGHT corner of the monitor.
"""

import json
import os
import time

import gi

gi.require_version("Gtk", "4.0")
gi.require_version("WebKit", "6.0")
from gi.repository import Gdk, GLib, Gtk, WebKit  # noqa: E402

from .cajita import BAR_HEIGHT, BAR_WIDTH, SayriCajita
from .glass_host import GlassHost, liquid_glass_available
from .webkit import (
    clear_x11_attention,
    focus_x11_window,
    get_primary_geometry_gnome,
    pin_window,
    webview_setup,
    SCHEME,
    ensure_scheme,
)

BUBBLE_WIDTH = BAR_WIDTH
BUBBLE_HEIGHT = 620
GAP = 22
TOP_RATIO = 0.16


def _monitor_geometry() -> tuple[int, int, int, int]:
    geo = get_primary_geometry_gnome()
    if geo:
        return geo
    try:
        monitor = Gdk.Display.get_default().get_monitors().get_item(0)
        geom = monitor.get_geometry()
        return (geom.x, geom.y, geom.width, geom.height)
    except Exception:  # noqa: BLE001
        return (0, 0, 1920, 1080)


def _overlay_metrics(width: int, height: int) -> tuple[int, int]:
    """Return (left_margin, top_margin) for a centred Siri-style bar."""
    _mx, _my, mon_w, mon_h = _monitor_geometry()
    left = max(0, (mon_w - BUBBLE_WIDTH) // 2)
    top = int(mon_h * TOP_RATIO)
    top = max(16, min(top, mon_h - height - 16))
    return left, top


class SayriOverlay:
    """Single transparent window with both the native orb and the animated chroma cajita."""

    def __init__(self, app) -> None:
        self.app = app
        self.cfg = app.cfg

        # The floating WebKit orb is off by default: the bar already carries its
        # own mic button, so the orb only added a second WebKit process tree for
        # a decoration. SAYRI_SHOW_ORB=1 brings it back; SAYRI_DEV_NO_ORB=1 keeps
        # it off explicitly (used by the headless preview).
        self._no_orb = os.environ.get("SAYRI_SHOW_ORB", "0") != "1"
        if os.environ.get("SAYRI_DEV_NO_ORB") == "1":
            self._no_orb = True

        orb_size = self.cfg.get_int("ui", "orb_size")
        if orb_size < 100 or orb_size > 300:
            orb_size = 140

        width = BUBBLE_WIDTH + 24 if self._no_orb else BUBBLE_WIDTH + GAP + orb_size + 24
        height = BUBBLE_HEIGHT
        self._left_margin, self._top_margin = _overlay_metrics(width, height)

        # ── window ──────────────────────────────────────────────────
        self.win = Gtk.ApplicationWindow(application=app)
        self.win.set_default_size(width, height)
        self.win.set_resizable(False)
        self.win.set_decorated(False)
        self.win.add_css_class("sayri-overlay")

        try:
            css = Gtk.CssProvider()
            css.load_from_data(
                b"window.sayri-overlay, "
                b"window.sayri-overlay.background, "
                b"window.sayri-overlay.csd, "
                b"window.sayri-overlay decoration, "
                b"window.sayri-overlay > contents, "
                b"window.sayri-overlay > box, "
                b".sayri-overlay, "
                b".sayri-overlay.background { "
                b"    background: none; "
                b"    background-color: transparent; "
                b"    background-image: none; "
                b"    border: none; "
                b"    box-shadow: none; "
                b"    outline: none; "
                b"}"
            )
            Gtk.StyleContext.add_provider_for_display(
                Gdk.Display.get_default(), css,
                Gtk.STYLE_PROVIDER_PRIORITY_USER)
        except Exception:  # noqa: BLE001
            pass

        self.win.connect("close-request", lambda *_: (self.win.set_visible(False), True)[-1])

        # ── pin to the top-centre of the primary monitor ──────────────
        pin_window(self.win, top_margin=self._top_margin,
                   left_margin=self._left_margin,
                   width=width, height=height)

        # ── layout: horizontal box [ cajita · orb ] ─────────────────
        self.hbox = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=GAP)
        self.hbox.set_halign(Gtk.Align.START)
        self.hbox.set_valign(Gtk.Align.START)
        self.hbox.set_hexpand(False)
        self.hbox.set_vexpand(False)

        # 1. Cajita with Chroma-Ring animated border
        self.cajita = SayriCajita(app)
        self.cajita.set_valign(Gtk.Align.START)
        self.cajita.set_hexpand(False)
        self.hbox.append(self.cajita)

        # 2. WebKit-based animated Siri Orb (React Native/Skia)
        self._orb_size = orb_size
        self._orb_ready = False
        self._orb_pending: list[tuple[str, dict]] = []
        self.web = None
        self._orb_box = None
        if not self._no_orb:
            self.web = WebKit.WebView.new()
            ensure_scheme(self.web.get_context())
            ucm = webview_setup(self.web, on_message=self._on_orb_message)
            # Wrap WebKit in a fixed-size container (WebKit ignores set_size_request)
            self._orb_box = Gtk.Box()
            self._orb_box.set_size_request(orb_size, orb_size)
            self._orb_box.set_halign(Gtk.Align.END)
            self._orb_box.set_valign(Gtk.Align.START)
            self._orb_box.set_hexpand(False)
            self._orb_box.set_vexpand(False)
            self._orb_box.append(self.web)
            self.web.set_hexpand(True)
            self.web.set_vexpand(True)
            self.web.load_uri(f"{SCHEME}://app/index.html?mode=orb")
            self.hbox.append(self._orb_box)

        self.win.set_child(self.hbox)

        # The glass samples the wallpaper under the pill, so it needs the
        # window's real position on the monitor.
        self._sync_glass_origin()

        # ── Liquid Glass extension hosts ─────────────────────────────
        # Transparent DIALOG windows placed exactly under the bar and under the
        # response card.  The GNOME extension paints its blurred glass behind
        # them; the real overlay (always-on-top) reveals it through the
        # translucent surfaces.
        self._lg_available, self._lg_shadow_reach = liquid_glass_available()
        # The window title carries the corner radius for the patched
        # extension: the pill asks for a capsule (the shader clamps the huge
        # value to half the shorter side), the card for a radius concentric
        # with its 26 px Cairo corner.
        card_radius = max(1.0, 26.0 - self._lg_inset())
        self._lg_host_bar = GlassHost(
            on_shown=self._on_glass_host_shown, title="sayri-glass-r9999"
        )
        self._lg_host_card = GlassHost(
            on_shown=self._on_glass_host_shown,
            title=f"sayri-glass-r{card_radius:g}",
        )
        self._lg_bar_enabled = True
        self._lg_card_enabled = True
        self._lg_last_check = 0.0
        self._lg_anim_source = 0
        for _widget in (self.cajita.pill_bg, self.cajita.card_bg):
            # Streaming text grows the card between animation frames; keep the
            # glass under it without waiting for the next 140 ms poll.
            _widget.connect("notify::width", lambda *_: self._lg_sync_hosts())
            _widget.connect("notify::height", lambda *_: self._lg_sync_hosts())
        self.apply_glass_settings()
        GLib.timeout_add(140, self._lg_tick)

        # Auto-hide on unfocus / click outside
        self._was_active = False
        self._lg_focus_grace = 0.0

        def _do_auto_hide() -> None:
            # A Liquid Glass host was just mapped and may briefly take focus;
            # ignore that focus change while the entry is being re-focused.
            if time.monotonic() - getattr(self, "_lg_focus_grace", 0.0) < 0.5:
                return
            if hasattr(self.app, "_settings_proc") and self.app._settings_proc and self.app._settings_proc.poll() is None:
                return
            cfg = getattr(self.app, "cfg", None)
            if cfg is None or cfg.get_bool("ui", "close_on_click_outside"):
                self._was_active = False
                if hasattr(self, "cajita") and hasattr(self.cajita, "card_overlay"):
                    self.cajita.hide_card()
                self.hide()

        def _on_overlay_active_changed(win, _param):
            if win.is_active():
                self._was_active = True
                return
            if not getattr(self, "_was_active", False):
                if time.monotonic() - getattr(self, "_just_shown", 0.0) < 0.4:
                    return
            _do_auto_hide()

        self.win.connect("notify::is-active", _on_overlay_active_changed)

        focus_ctrl = Gtk.EventControllerFocus.new()
        def _on_focus_leave(_ctrl):
            if not getattr(self, "_was_active", False):
                if time.monotonic() - getattr(self, "_just_shown", 0.0) < 0.4:
                    return
            _do_auto_hide()
        focus_ctrl.connect("leave", _on_focus_leave)
        self.win.add_controller(focus_ctrl)

    def _sync_glass_origin(self) -> None:
        try:
            self.cajita.pill_bg.set_screen_origin(self._left_margin, self._top_margin)
            card_y = self._top_margin + BAR_HEIGHT + 4
            self.cajita.card_bg.set_screen_origin(self._left_margin, card_y)
        except Exception:
            pass

    # ── Liquid Glass extension hosts ────────────────────────────────
    def _lg_tick(self) -> bool:
        # Pick up extension enable/disable or a re-applied compatibility patch
        # without requiring a Sayri restart.  Reading the schema/file every
        # 140 ms would be wasteful, so do it at most every two seconds.
        now = time.monotonic()
        if now - getattr(self, "_lg_last_check", 0.0) >= 2.0:
            self._lg_last_check = now
            before = (self._lg_available, self._lg_shadow_reach)
            self.refresh_glass_availability()
            if (self._lg_available, self._lg_shadow_reach) != before:
                self.apply_glass_settings()
        if getattr(self, "_lg_available", False):
            self._lg_sync_hosts()
            if not self._lg_anim_done():
                self._lg_start_anim()
        return True

    # ── Liquid Glass animation driver ──────────────────────────────
    def _lg_start_anim(self) -> None:
        """Drive the hosts at 60 fps while a surface is animating."""
        if not getattr(self, "_lg_available", False) or not self.is_visible:
            return
        if not getattr(self, "_lg_anim_source", 0):
            self._lg_anim_source = GLib.timeout_add(16, self._lg_anim_tick)

    def _lg_anim_tick(self) -> bool:
        if not self.is_visible or not getattr(self, "_lg_available", False):
            self._lg_anim_source = 0
            return False
        self._lg_sync_hosts()
        if self._lg_anim_done():
            self._lg_anim_source = 0
            return False
        return True

    def _lg_anim_done(self) -> bool:
        """True once the pill entrance and the card animation are over."""
        pill = getattr(self.cajita, "pill_bg", None)
        if pill is not None:
            if getattr(pill, "_appear_tag", None):
                return False
            if float(getattr(pill, "_drop", 1.0)) < 0.999:
                return False
        if getattr(self.cajita, "_card_anim_tag", None):
            return False
        return True

    def _lg_bounds(self, widget):
        """Widget rect in window coordinates (None while not allocated)."""
        try:
            ok, rect = widget.compute_bounds(self.win)
            if not ok:
                return None
            return (
                rect.get_x(), rect.get_y(),
                rect.get_width(), rect.get_height(),
            )
        except Exception:  # noqa: BLE001
            return None

    def _lg_inset(self) -> int:
        # No inset: the extension draws its glass body exactly on the host
        # window rect (it only adds `padding` around it for blur/refraction
        # and the shadow).  Insetting the host made the glass visibly smaller
        # than the pill/card it sits behind, so the host must match the drawn
        # body one-to-one.  The faint drop shadow can spill a few pixels
        # outside the silhouette, which is far less noticeable than a smaller
        # glass body.
        return 0

    def _set_external_glass(self, bar: bool, card: bool) -> None:
        """Switch each Cairo body between wallpaper blur and compositor glass."""
        try:
            pill = self.cajita.pill_bg
            if pill.external_glass != bar:
                pill.external_glass = bar
                pill.queue_draw()
            card_bg = self.cajita.card_bg
            if card_bg.external_glass != card:
                card_bg.external_glass = card
                card_bg.queue_draw()
        except Exception:  # noqa: BLE001
            pass

    def _lg_sync_hosts(self) -> None:
        if not getattr(self, "_lg_available", False) or not self.is_visible:
            self._lg_host_bar.hide()
            self._lg_host_card.hide()
            self._set_external_glass(False, False)
            return

        inset = self._lg_inset()
        bar_enabled = bool(getattr(self, "_lg_bar_enabled", True))
        card_enabled = bool(getattr(self, "_lg_card_enabled", True))
        self._lg_host_bar.set_enabled(bar_enabled)
        self._lg_host_card.set_enabled(card_enabled)

        # The host follows the *drawn* body every frame (position, size and
        # opacity), so the compositor glass appears, grows and fades together
        # with the pill and the card instead of popping in afterwards.
        bar_on = False
        if bar_enabled:
            pill = self.cajita.pill_bg
            body = pill.body_rect()
            bounds = self._lg_bounds(pill)
            if body is not None and bounds is not None:
                bx, by, bw, bh = body
                width = int(round(bw - 2 * inset))
                height = int(round(bh - 2 * inset))
                if width > 2 and height > 2:
                    # bounds are window-relative; the hosts are positioned in
                    # monitor coordinates, so add the overlay's own margin.
                    self._lg_host_bar.set_geometry(
                        int(round(self._left_margin + bounds[0] + bx + inset)),
                        int(round(self._top_margin + bounds[1] + by + inset)),
                        width, height,
                        opacity=pill.body_alpha(),
                    )
                    bar_on = True
        if not bar_on:
            self._lg_host_bar.hide()

        card_on = False
        if card_enabled and self.cajita.is_card_visible():
            card = self.cajita.card_bg
            # Before the first expose the card has not drawn yet; use the
            # body it is about to draw so the glass is there from frame one.
            body = card.body_rect() or card.expected_body_rect()
            bounds = self._lg_bounds(card)
            if body is not None and bounds is not None:
                bx, by, bw, bh = body
                width = int(round(bw - 2 * inset))
                height = int(round(bh - 2 * inset))
                if width > 2 and height > 2:
                    self._lg_host_card.set_geometry(
                        int(round(self._left_margin + bounds[0] + bx + inset)),
                        int(round(self._top_margin + bounds[1] + by + inset)),
                        width, height,
                        opacity=self.cajita.card_overlay.get_opacity(),
                    )
                    card_on = True
        if not card_on:
            self._lg_host_card.hide()

        # Switch the Cairo body to compositor glass as soon as the host is
        # mapped, even at opacity 0: the surface is invisible at that moment,
        # so the switch cannot pop in the middle of the animation.
        self._set_external_glass(bar_on, card_on)

    def _on_glass_host_shown(self) -> None:
        """A host window was mapped: keep the entry focused and don't auto-hide.

        The extension only paints DIALOG/NORMAL windows, and mapping one can
        make Mutter focus it for a moment.  The bar must not interpret that as
        "the user clicked outside", so a short grace period suppresses the
        auto-hide while the focus is handed back to the input field.
        """
        self.reassert_position()
        self._schedule_refocus()

    def _schedule_refocus(self) -> None:
        """Re-focus the overlay after a host map/move, debounced by generation."""
        self._lg_focus_grace = time.monotonic()
        generation = getattr(self, "_lg_refocus_gen", 0) + 1
        self._lg_refocus_gen = generation

        def _refocus() -> bool:
            if generation != getattr(self, "_lg_refocus_gen", 0):
                return False
            for host in (self._lg_host_bar, self._lg_host_card):
                try:
                    clear_x11_attention(host.win)
                except Exception:  # noqa: BLE001
                    pass
            self._refocus_entry()
            return False

        GLib.timeout_add(30, _refocus)
        GLib.timeout_add(140, _refocus)
        GLib.timeout_add(300, _refocus)

    def _refocus_entry(self) -> bool:
        if self.is_visible:
            try:
                self.win.present()
                # present() is not enough when Mutter already activated a
                # DIALOG host; set X input focus directly on X11/XWayland.
                focus_x11_window(self.win)
                self.cajita.entry.grab_focus()
                self.cajita.entry.set_position(-1)
            except Exception:  # noqa: BLE001
                pass
        return False

    def refresh_glass_availability(self) -> None:
        """Re-read the extension state (it may have been enabled or updated)."""
        available, shadow_reach = liquid_glass_available()
        self._lg_available = available
        self._lg_shadow_reach = shadow_reach

    def apply_glass_settings(self) -> None:
        # The extension can be enabled/reloaded while Sayri is running, so do
        # not cache the answer from startup.
        self.refresh_glass_availability()
        cfg = getattr(self, "cfg", None)
        if cfg is not None:
            self._lg_bar_enabled = cfg.get_bool("ui", "liquid_glass_bar", True)
            self._lg_card_enabled = cfg.get_bool("ui", "liquid_glass_card", True)
        else:
            self._lg_bar_enabled = True
            self._lg_card_enabled = True

        # _lg_sync_hosts() also switches each body from the Cairo wallpaper
        # blur to the compositor glass as soon as its host is mapped (even at
        # alpha 0), so the hand-off cannot pop mid-animation.
        self._lg_sync_hosts()

    def _on_orb_message(self, text: str) -> None:
        try:
            msg = json.loads(text)
        except Exception:  # noqa: BLE001
            return
        if msg.get("type") == "ready":
            self._orb_ready = True
            for s, o in self._orb_pending:
                self._orb_set_state(s, o)
            self._orb_pending = []
        elif msg.get("type") == "click":
            self.app.on_orb_click()

    def _orb_set_state(self, state: str, opts: dict | None = None) -> None:
        opts = opts or {}
        if self.web is None:  # orb removed: nothing to drive, nothing to queue
            return
        if not self._orb_ready:
            self._orb_pending.append((state, opts))
            return
        js = (f"window.sayriBridge && window.sayriBridge.setState("
              f"{json.dumps(state)}, {json.dumps(opts)})")
        self.web.evaluate_javascript(js, len(js), None, f"{SCHEME}://app", None, None, None)

    def set_state_sync(self, state: str, _opts: dict | None = None) -> None:
        self._orb_set_state(state, {"size": self._orb_size})
        if state == "speaking":
            self.cajita.set_speaking(True)
        else:
            self.cajita.set_speaking(False)
        if state in ("listening", "activated"):
            self.cajita.pill_bg.set_mode("active")
        elif state == "thinking":
            self.cajita.pill_bg.set_mode("rotating")
        elif state == "idle":
            if not self.cajita.entry.get_text().strip():
                self.cajita.pill_bg.set_mode("idle")

    def set_audio_level(self, level: float) -> None:
        if not self._orb_ready:
            return
        lvl = max(0.0, min(1.0, float(level)))
        js = f"window.sayriBridge && window.sayriBridge.setAudioLevel && window.sayriBridge.setAudioLevel({lvl:.3f})"
        self.web.evaluate_javascript(js, len(js), None, f"{SCHEME}://app", None, None, None)

    def set_content(self, kind: str, text: str) -> None:
        self.cajita.set_content(kind, text)

    def set_mic(self, active: bool) -> None:
        self.cajita.set_mic(active)

    def set_busy(self, busy: bool) -> None:
        self.cajita.set_busy(busy)

    def clear(self) -> None:
        self.cajita.clear()

    @property
    def is_visible(self) -> bool:
        return getattr(self, "_is_visible", False) or bool(self.win.get_visible())

    def reassert_position(self) -> bool:
        fn = getattr(self.win, "_reassert_x11_position", None)
        if fn:
            fn()
        return GLib.SOURCE_REMOVE

    def show(self) -> None:
        self._is_visible = True
        self._just_shown = time.monotonic()
        self._was_active = False
        self._orb_set_state("idle", {"size": self._orb_size})
        self.win.set_visible(True)
        try:
            self.win.present_with_time(0)
        except Exception:
            self.win.present()
        self._sync_glass_origin()
        # Start the entrance first, then the glass driver: the hosts follow the
        # drop from its first frame instead of waiting for it to open.
        self.cajita.animate_in()
        self.apply_glass_settings()
        self._lg_start_anim()
        self.reassert_position()
        GLib.timeout_add(50, self.reassert_position)
        GLib.timeout_add(150, self.reassert_position)
        def _focus():
            self.cajita.entry.grab_focus()
            self.cajita.entry.set_position(-1)
        GLib.idle_add(_focus)
        if hasattr(self, "app") and self.app and hasattr(self.app, "on_shown"):
            self.app.on_shown()

    def hide(self) -> None:
        self._is_visible = False
        self._was_active = False
        if getattr(self, "_lg_anim_source", 0):
            GLib.source_remove(self._lg_anim_source)
            self._lg_anim_source = 0
        self.win.set_visible(False)
        try:
            self._lg_host_bar.hide()
            self._lg_host_card.hide()
            self._set_external_glass(False, False)
        except Exception:
            pass
        if hasattr(self, "app") and self.app and hasattr(self.app, "on_hidden"):
            self.app.on_hidden()

    def toggle(self) -> None:
        if self.is_visible:
            self.hide()
        else:
            self.show()

    def apply_config(self) -> None:
        self.apply_glass_settings()
        if self._no_orb:
            return
        orb_size = self.cfg.get_int("ui", "orb_size")
        if orb_size < 100 or orb_size > 300:
            orb_size = 140
        self._orb_size = orb_size
        width = BUBBLE_WIDTH + 24 if self._no_orb else BUBBLE_WIDTH + GAP + orb_size + 24
        height = max(BUBBLE_HEIGHT, orb_size)
        self._left_margin, self._top_margin = _overlay_metrics(width, height)
        if self._orb_box is not None:
            self._orb_box.set_size_request(orb_size, orb_size)
        self.win.set_default_size(width, height)
        pin_window(self.win, top_margin=self._top_margin,
                   left_margin=self._left_margin,
                   width=width, height=height)
        self._sync_glass_origin()
        self.reassert_position()
        self._lg_sync_hosts()
