import 'package:flutter/material.dart';

/// Accento misurato sull'app: #2d80fa.
const Color kAccent = Color(0xFF2D80FA);
const Color kBg = Color(0xFF07070B);
const Color kBgSoft = Color(0xFF15151C);
const Color kText = Color(0xFFF4F4F7);
const Color kTextDim = Color(0xFF9C9CA8);
const Color kTextFaint = Color(0xFF6A6A78);

const Color kGlassTint = Color(0x14FFFFFF);
const Color kGlassBorder = Color(0x2EFFFFFF);

const List<Color> kCoverPalette = <Color>[
  Color(0xFF3B2F63),
  Color(0xFF6A2C4E),
  Color(0xFF1F4A5C),
  Color(0xFF5C3B1F),
  Color(0xFF2A4A34),
  Color(0xFF4A2A5C),
  Color(0xFF24505C),
  Color(0xFF5C2424),
];

const TextStyle kTitleStyle = TextStyle(
  color: kText,
  fontSize: 34,
  height: 1.1,
  fontWeight: FontWeight.w800,
  letterSpacing: -0.5,
);

const TextStyle kSectionStyle = TextStyle(
  color: kText,
  fontSize: 20,
  fontWeight: FontWeight.w700,
  letterSpacing: -0.2,
);

const TextStyle kEyebrowStyle = TextStyle(
  color: kTextDim,
  fontSize: 11,
  fontWeight: FontWeight.w700,
  letterSpacing: 1.4,
);

const TextStyle kCardTitle = TextStyle(
  color: kText,
  fontSize: 13,
  height: 1.2,
  fontWeight: FontWeight.w600,
);

const TextStyle kCardSub = TextStyle(
  color: kTextDim,
  fontSize: 11.5,
  height: 1.2,
  fontWeight: FontWeight.w500,
);

const TextStyle kRowLabel = TextStyle(
  color: kText,
  fontSize: 15,
  fontWeight: FontWeight.w600,
);

ThemeData buildTheme() {
  final ThemeData base = ThemeData(
    useMaterial3: true,
    brightness: Brightness.dark,
    scaffoldBackgroundColor: kBg,
    colorScheme: const ColorScheme.dark(primary: kAccent, surface: kBgSoft),
  );
  return base.copyWith(
    textTheme: base.textTheme.apply(
      bodyColor: kText,
      displayColor: kText,
      fontFamilyFallback: const <String>['Roboto', 'Noto Sans'],
    ),
  );
}
