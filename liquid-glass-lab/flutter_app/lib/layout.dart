/// Geometria misurata sull'app reale con l'albero di semantica di Flutter.
/// Fonte: ../reference/MISURE.md — tutto in dp (px / 2.625).
library;

class M {
  // Schermo di riferimento
  static const double screenW = 411.4;
  static const double screenH = 911.2;

  // Barra inferiore
  static const double pillX = 15.0;
  static const double pillW = 309.0;
  static const double pillH = 69.0;
  static const double pillBottom = 14.2;
  static const double tabX0 = 19.0;
  static const double tabPitch = 100.6;
  static const double tabW = 100.6;
  static const double tabH = 64.0;
  static const double circleX = 332.6;
  static const double circleD = 64.0;
  static const double radius = 24.0;

  // Mini player
  static const double miniX = 14.9;
  static const double miniW = 381.7;
  static const double miniH = 53.7;
  static const double miniBottom = 85.7;
  static const double miniBtn = 48.0;

  // Home
  static const double gutter = 14.9;
  static const double avatarX = 346.3;
  static const double avatarY = 57.9;
  static const double avatarD = 50.0;
  static const double titleTop = 64.0;
  static const double titleH = 40.0;
  static const double sectionTop = 160.0;
  static const double headerH = 42.0;
  static const double headerChristmasH = 54.9;
  static const double slot = 137.13;
  static const double cardW = 137.13;
  static const double cardSmall = 120.0;
  static const double cardTall = 171.4;
  static const double quickRow = 57.1;

  // Biblioteca
  static const double listTop = 120.0;
  static const double rowH = 48.0;
  static const double rowsTop = 180.2;

  // Impostazioni
  static const double cardH = 89.9;
  static const double cardsTop = 374.1;

  // Player
  static const double handleTop = 54.0;
  static const double handleH = 44.0;
  static const double playerTitleTop = 478.0;
  static const double progressTop = 611.0;
  static const double transportTop = 687.0;
  static const double transportD = 48.0;
  static const double bottomRowTop = 851.0;
  static const double bottomIcon = 40.0;
}

/// Centro della tab i-esima (69.3 / 169.9 / 270.5).
double tabCenter(int i) => M.tabX0 + M.tabPitch * (i + 0.5);

/// Scala orizzontale rispetto al riferimento: il vetro deve restare
/// allineato anche se il dispositivo è leggermente diverso.
double sx(double dp, double width) => dp * (width / M.screenW);
