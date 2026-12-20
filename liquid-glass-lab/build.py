#!/usr/bin/env python3
"""Costruisce app.html: shell + css + js concatenati + shader XAPK inlinato."""
import pathlib, re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / 'src'

shader = (ROOT / 'shaders' / 'liquid_glass_render.frag').read_text()

js_parts = ['data.js', 'audio.js', 'glass.js', 'ui.js', 'main.js']
js = '\n\n'.join((SRC / p).read_text() for p in js_parts)

# lo shader va dentro un template literal: escape di \ ` e ${
shader_esc = shader.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
js = js.replace('__RENDER_FRAG__', shader_esc)

css = (SRC / 'style.css').read_text()
html = (SRC / 'shell.html').read_text()
html = html.replace('__CSS__', css).replace('__APP_JS__', js)

out = ROOT / 'app.html'
out.write_text(html)
print(f'app.html: {len(html)} bytes')
