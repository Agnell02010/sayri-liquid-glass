import 'package:flutter/material.dart';

import 'audio.dart';
import 'layout.dart';
import 'screens/home_screen.dart';
import 'screens/library_screen.dart';
import 'screens/player_screen.dart';
import 'screens/search_screen.dart';
import 'screens/settings_screen.dart';
import 'theme.dart';
import 'widgets/glass.dart';

void main() => runApp(const DrizlApp());

/// Stato condiviso: tab attiva, ricerca aperta, player, motore audio.
class AppState extends ChangeNotifier {
  AppState() {
    engine.addListener(notifyListeners);
  }

  final AudioEngine engine = AudioEngine();
  int tab = 0;
  bool searchOpen = false;
  bool playerOpen = false;

  void setTab(int i) {
    if (tab == i && !searchOpen) return;
    tab = i;
    searchOpen = false;
    notifyListeners();
  }

  void openSearch() {
    searchOpen = true;
    notifyListeners();
  }

  void openPlayer() {
    playerOpen = true;
    notifyListeners();
  }

  void closePlayer() {
    playerOpen = false;
    notifyListeners();
  }

  @override
  void dispose() {
    engine.removeListener(notifyListeners);
    engine.dispose();
    super.dispose();
  }
}

class AppScope extends InheritedNotifier<AppState> {
  const AppScope({
    super.key,
    required AppState app,
    required super.child,
  }) : super(notifier: app);

  static AppState of(BuildContext context) {
    final AppScope? scope =
        context.dependOnInheritedWidgetOfExactType<AppScope>();
    assert(scope != null, 'AppScope mancante');
    return scope!.notifier!;
  }
}

class DrizlApp extends StatefulWidget {
  const DrizlApp({super.key});

  @override
  State<DrizlApp> createState() => _DrizlAppState();
}

class _DrizlAppState extends State<DrizlApp> {
  final AppState _app = AppState();

  @override
  void dispose() {
    _app.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'DrizL Music',
      debugShowCheckedModeBanner: false,
      theme: buildTheme(),
      home: AppScope(app: _app, child: const Shell()),
    );
  }
}

class Shell extends StatelessWidget {
  const Shell({super.key});

  @override
  Widget build(BuildContext context) {
    final AppState app = AppScope.of(context);
    final Size size = MediaQuery.sizeOf(context);
    final Widget screen = app.searchOpen
        ? const SearchScreen()
        : switch (app.tab) {
            1 => const LibraryScreen(),
            2 => const SettingsScreen(),
            _ => const HomeScreen(),
          };

    return Scaffold(
      backgroundColor: kBg,
      body: Stack(
        children: <Widget>[
          Positioned.fill(child: screen),
          if (!app.playerOpen) ...<Widget>[
            Positioned(
              left: M.miniX,
              width: M.miniW,
              height: M.miniH,
              bottom: M.miniBottom,
              child: const MiniPlayer(),
            ),
            const NavBar(),
            const SearchCircle(),
          ],
          AnimatedPositioned(
            duration: const Duration(milliseconds: 340),
            curve: Curves.fastOutSlowIn,
            left: 0,
            width: size.width,
            height: size.height,
            top: app.playerOpen ? 0 : size.height,
            child: const PlayerScreen(),
          ),
        ],
      ),
    );
  }
}

class NavBar extends StatelessWidget {
  const NavBar({super.key});

  static const List<String> _labels = <String>[
    'Pagina principale',
    'Biblioteca',
    'Impostazioni',
  ];

  static const List<IconData> _icons = <IconData>[
    Icons.home_rounded,
    Icons.library_music_rounded,
    Icons.settings_rounded,
  ];

  @override
  Widget build(BuildContext context) {
    final AppState app = AppScope.of(context);
    final double labelW = _measure(
      _labels[app.tab],
      const TextStyle(fontSize: 11, fontWeight: FontWeight.w600),
    );
    final double capsuleW = (labelW + 52).clamp(96.0, 132.0).toDouble();
    final double cx = tabCenter(app.tab) - M.pillX;
    final double capsuleLeft =
        (cx - capsuleW / 2).clamp(2.0, M.pillW - capsuleW - 2).toDouble();

    return Positioned(
      left: M.pillX,
      width: M.pillW,
      height: M.pillH,
      bottom: M.pillBottom,
      child: GlassBox(
        radius: 24,
        blur: 22,
        tint: const Color(0x1FFFFFFF),
        child: Stack(
          children: <Widget>[
            AnimatedPositioned(
              duration: const Duration(milliseconds: 300),
              curve: Curves.easeOutCubic,
              left: capsuleLeft,
              top: (M.pillH - 60) / 2,
              width: capsuleW,
              height: 60,
              child: DecoratedBox(
                decoration: BoxDecoration(
                  color: kAccent,
                  borderRadius: BorderRadius.circular(20),
                  boxShadow: <BoxShadow>[
                    BoxShadow(
                      color: kAccent.withValues(alpha: 0.45),
                      blurRadius: 18,
                      spreadRadius: -4,
                    ),
                  ],
                ),
              ),
            ),
            Row(
              children: List<Widget>.generate(3, (int i) {
                final bool active = app.tab == i && !app.searchOpen;
                return SizedBox(
                  width: M.tabW,
                  height: M.pillH,
                  child: GestureDetector(
                    behavior: HitTestBehavior.opaque,
                    onTap: () => app.setTab(i),
                    child: Center(
                      child: active
                          ? FittedBox(
                              fit: BoxFit.scaleDown,
                              child: Row(
                                mainAxisSize: MainAxisSize.min,
                                children: <Widget>[
                                  Icon(_icons[i], size: 15, color: Colors.white),
                                  const SizedBox(width: 6),
                                  Text(
                                    _labels[i],
                                    maxLines: 1,
                                    style: const TextStyle(
                                      color: Colors.white,
                                      fontSize: 11,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                ],
                              ),
                            )
                          : Icon(_icons[i], size: 19, color: kTextDim),
                    ),
                  ),
                );
              }),
            ),
          ],
        ),
      ),
    );
  }

  static double _measure(String text, TextStyle style) {
    final TextPainter tp = TextPainter(
      text: TextSpan(text: text, style: style),
      textDirection: TextDirection.ltr,
    )..layout();
    return tp.width;
  }
}

/// Cerchio di ricerca, fuori dalla pillola.
class SearchCircle extends StatelessWidget {
  const SearchCircle({super.key});

  @override
  Widget build(BuildContext context) {
    return Positioned(
      left: M.circleX,
      width: M.circleD,
      height: M.circleD,
      bottom: M.pillBottom + 2.6,
      child: GestureDetector(
        onTap: AppScope.of(context).openSearch,
        child: const GlassBox(
          radius: 32,
          blur: 22,
          tint: Color(0x1FFFFFFF),
          child: Center(
            child: Icon(Icons.search_rounded, size: 26, color: kText),
          ),
        ),
      ),
    );
  }
}

class MiniPlayer extends StatelessWidget {
  const MiniPlayer({super.key});

  @override
  Widget build(BuildContext context) {
    final AppState app = AppScope.of(context);
    final AudioEngine audio = app.engine;
    return GestureDetector(
      onTap: app.openPlayer,
      child: GlassBox(
        radius: 22,
        blur: 24,
        tint: const Color(0x1FFFFFFF),
        child: Row(
          children: <Widget>[
            const SizedBox(width: 8),
            ClipRRect(
              borderRadius: BorderRadius.circular(10),
              child: SizedBox(
                width: 38,
                height: 38,
                child: CoverArt(seed: audio.track.seed, radius: 10),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: <Widget>[
                  Text(
                    audio.track.title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: kCardTitle,
                  ),
                  const SizedBox(height: 2),
                  Text(
                    audio.track.artist,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: kCardSub,
                  ),
                ],
              ),
            ),
            _MiniButton(
              icon: audio.playing
                  ? Icons.pause_rounded
                  : Icons.play_arrow_rounded,
              onTap: () => audio.toggle(),
            ),
            _MiniButton(icon: Icons.skip_next_rounded, onTap: () => audio.next()),
            const SizedBox(width: 4),
          ],
        ),
      ),
    );
  }
}

class _MiniButton extends StatelessWidget {
  const _MiniButton({required this.icon, required this.onTap});

  final IconData icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: M.miniBtn,
      height: M.miniBtn,
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: onTap,
        child: Icon(icon, size: 26, color: kText),
      ),
    );
  }
}
