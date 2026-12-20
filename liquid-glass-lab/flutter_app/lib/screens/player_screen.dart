import 'dart:ui' as ui;

import 'package:flutter/material.dart';

import '../audio.dart';
import '../data.dart';
import '../layout.dart';
import '../main.dart';
import '../theme.dart';
import '../widgets/glass.dart';

class PlayerScreen extends StatelessWidget {
  const PlayerScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final AppState app = AppScope.of(context);
    final AudioEngine audio = app.engine;
    final Track t = audio.track;

    return GestureDetector(
      onVerticalDragEnd: (DragEndDetails d) {
        if ((d.primaryVelocity ?? 0) > 240) app.closePlayer();
      },
      child: Stack(
        children: <Widget>[
          Positioned.fill(
            child: DecoratedBox(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: <Color>[
                    kCoverPalette[t.seed % kCoverPalette.length],
                    kBg,
                  ],
                ),
              ),
            ),
          ),
          Positioned.fill(
            child: BackdropFilter(
              filter: ui.ImageFilter.blur(sigmaX: 60, sigmaY: 60),
              child: const ColoredBox(color: Color(0x66000000)),
            ),
          ),
          // maniglia / chiudi
          Positioned(
            top: M.handleTop,
            left: (M.screenW - 65) / 2,
            width: 65,
            height: M.handleH,
            child: GestureDetector(
              onTap: app.closePlayer,
              child: Center(
                child: Container(
                  width: 44,
                  height: 5,
                  decoration: BoxDecoration(
                    color: Colors.white.withValues(alpha: 0.55),
                    borderRadius: BorderRadius.circular(3),
                  ),
                ),
              ),
            ),
          ),
          Positioned(
            top: 150,
            left: 60,
            right: 60,
            height: 300,
            child: CoverArt(seed: t.seed, radius: 18, label: t.artist),
          ),
          Positioned(
            top: M.playerTitleTop,
            left: 15,
            width: 220,
            child: Text(
              t.title,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(
                color: kText,
                fontSize: 26,
                fontWeight: FontWeight.w800,
                letterSpacing: -0.3,
              ),
            ),
          ),
          Positioned(
            top: 526,
            left: 15,
            width: 210,
            child: Text(
              '${t.artist} · Singolo',
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: kCardSub,
            ),
          ),
          Positioned(
            top: 523,
            left: 238,
            child: _IconAction(
              icon: Icons.favorite_border_rounded,
              onTap: () => _toast(context, 'Salvato nei preferiti'),
            ),
          ),
          Positioned(
            top: 521,
            left: 286,
            child: _IconAction(
              icon: Icons.playlist_add_rounded,
              onTap: () => _toast(context, 'Aggiunto alla coda'),
            ),
          ),
          Positioned(
            top: 525,
            left: 338,
            child: _IconAction(
              icon: Icons.more_horiz_rounded,
              onTap: () => _toast(context, 'Altre opzioni'),
            ),
          ),
          // barra di avanzamento
          Positioned(
            top: M.progressTop - 8,
            left: 15,
            right: 15,
            child: Column(
              children: <Widget>[
                SliderTheme(
                  data: SliderTheme.of(context).copyWith(
                    trackHeight: 3,
                    activeTrackColor: Colors.white,
                    inactiveTrackColor: Colors.white24,
                    thumbColor: Colors.white,
                    overlayColor: Colors.white24,
                    thumbShape:
                        const RoundSliderThumbShape(enabledThumbRadius: 5),
                    overlayShape:
                        const RoundSliderOverlayShape(overlayRadius: 14),
                  ),
                  child: Slider(
                    value: audio.progress,
                    onChanged: (double v) => audio.seek(
                      Duration(
                        milliseconds: (audio.duration.inMilliseconds * v).round(),
                      ),
                    ),
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 6),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: <Widget>[
                      Text(fmt(audio.elapsed),
                          style: kCardSub.copyWith(fontSize: 11)),
                      Text(fmt(audio.duration),
                          style: kCardSub.copyWith(fontSize: 11)),
                    ],
                  ),
                ),
              ],
            ),
          ),
          // trasporto
          Positioned(
            top: M.transportTop,
            left: 182,
            child: _Round(
              icon: Icons.skip_previous_rounded,
              size: M.transportD,
              onTap: () => audio.previous(),
            ),
          ),
          Positioned(
            top: M.transportTop,
            left: 263,
            child: _Round(
              icon: audio.playing ? Icons.pause_rounded : Icons.play_arrow_rounded,
              size: M.transportD,
              filled: true,
              onTap: () => audio.toggle(),
            ),
          ),
          Positioned(
            top: M.transportTop,
            left: 329,
            child: _Round(
              icon: Icons.skip_next_rounded,
              size: M.transportD,
              onTap: () => audio.next(),
            ),
          ),
          // riga inferiore
          Positioned(
            top: M.bottomRowTop,
            left: 69,
            child: _IconAction(
              icon: Icons.devices_rounded,
              onTap: () => _toast(context, 'Riproduzione sul dispositivo'),
            ),
          ),
          Positioned(
            top: M.bottomRowTop,
            left: 186,
            child: _IconAction(
              icon: Icons.share_rounded,
              onTap: () => _toast(context, 'Condivisione demo'),
            ),
          ),
          Positioned(
            top: M.bottomRowTop,
            left: 303,
            child: _IconAction(
              icon: audio.audioOk ? Icons.volume_up_rounded : Icons.volume_off_rounded,
              onTap: () => _toast(
                context,
                audio.audioOk
                    ? 'Volume di sistema'
                    : 'Sintesi audio non disponibile',
              ),
            ),
          ),
        ],
      ),
    );
  }

  void _toast(BuildContext context, String msg) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(msg), duration: const Duration(seconds: 1)),
    );
  }
}

class _IconAction extends StatelessWidget {
  const _IconAction({required this.icon, required this.onTap});

  final IconData icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 48,
      height: 48,
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: onTap,
        child: Icon(icon, size: 24, color: kText),
      ),
    );
  }
}

class _Round extends StatelessWidget {
  const _Round({
    required this.icon,
    required this.size,
    required this.onTap,
    this.filled = false,
  });

  final IconData icon;
  final double size;
  final VoidCallback onTap;
  final bool filled;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: size,
        height: size,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          color: filled ? Colors.white : Colors.transparent,
        ),
        child: Icon(
          icon,
          size: filled ? 30 : 34,
          color: filled ? kBg : kText,
        ),
      ),
    );
  }
}
