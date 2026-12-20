import 'dart:math' as math;
import 'dart:ui' as ui;

import 'package:flutter/material.dart';

import '../theme.dart';

/// Vetro smerigliato: blur del fondale + tinta + bordo luminoso.
class GlassBox extends StatelessWidget {
  const GlassBox({
    super.key,
    required this.child,
    this.radius = 24,
    this.blur = 18,
    this.tint = kGlassTint,
    this.border = true,
    this.padding = EdgeInsets.zero,
  });

  final Widget child;
  final double radius;
  final double blur;
  final Color tint;
  final bool border;
  final EdgeInsets padding;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(radius),
      child: BackdropFilter(
        filter: ui.ImageFilter.blur(sigmaX: blur, sigmaY: blur),
        child: Container(
          padding: padding,
          decoration: BoxDecoration(
            color: tint,
            borderRadius: BorderRadius.circular(radius),
            border:
                border ? Border.all(color: kGlassBorder, width: 0.7) : null,
            gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: <Color>[
                Colors.white.withValues(alpha: 0.10),
                Colors.white.withValues(alpha: 0.02),
              ],
            ),
          ),
          child: child,
        ),
      ),
    );
  }
}

/// Copertina generata dal seed: gradiente + cerchi, nessuna immagine.
class CoverArt extends StatelessWidget {
  const CoverArt({
    super.key,
    required this.seed,
    required this.radius,
    this.label,
    this.showBadge = false,
  });

  final int seed;
  final double radius;
  final String? label;
  final bool showBadge;

  @override
  Widget build(BuildContext context) {
    final Color a = kCoverPalette[seed % kCoverPalette.length];
    final Color b = kCoverPalette[(seed * 3 + 2) % kCoverPalette.length];
    return ClipRRect(
      borderRadius: BorderRadius.circular(radius),
      child: Stack(
        fit: StackFit.expand,
        children: <Widget>[
          DecoratedBox(
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: <Color>[a, b],
              ),
            ),
          ),
          CustomPaint(painter: _CoverPainter(seed)),
          if (label != null)
            Positioned(
              left: 8,
              bottom: 8,
              right: 8,
              child: Text(
                label!,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 11,
                  fontWeight: FontWeight.w800,
                  letterSpacing: 0.4,
                  shadows: <Shadow>[
                    Shadow(blurRadius: 6, color: Color(0x99000000)),
                  ],
                ),
              ),
            ),
          if (showBadge)
            Positioned(
              left: 6,
              top: 6,
              child: Container(
                width: 22,
                height: 18,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: Colors.black.withValues(alpha: 0.55),
                  borderRadius: BorderRadius.circular(4),
                ),
                child: const Text(
                  'E',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 10,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _CoverPainter extends CustomPainter {
  _CoverPainter(this.seed);

  final int seed;

  @override
  void paint(Canvas canvas, Size size) {
    final Offset c = Offset(size.width * 0.5, size.height * 0.55);
    final Paint p = Paint()..color = Colors.white.withValues(alpha: 0.10);
    final int n = 3 + (seed % 3);
    for (int i = 0; i < n; i++) {
      final double r = size.width * (0.14 + 0.12 * i);
      final double dx = math.cos(seed + i.toDouble()) * size.width * 0.12;
      final double dy = math.sin(seed * 2.0 + i.toDouble()) * size.height * 0.10;
      canvas.drawCircle(c + Offset(dx, dy), r, p);
    }
    final Path path = Path()
      ..moveTo(0, size.height * 0.72)
      ..quadraticBezierTo(size.width * 0.5,
          size.height * (0.55 + (seed % 5) * 0.03), size.width, size.height * 0.78)
      ..lineTo(size.width, size.height)
      ..lineTo(0, size.height)
      ..close();
    canvas.drawPath(path, Paint()..color = Colors.black.withValues(alpha: 0.22));
  }

  @override
  bool shouldRepaint(covariant _CoverPainter old) => old.seed != seed;
}
