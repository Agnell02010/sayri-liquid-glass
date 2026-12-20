import 'package:flutter/material.dart';

import '../data.dart';
import '../layout.dart';
import '../theme.dart';
import '../widgets/glass.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: <Widget>[
        const Positioned.fill(child: _Backdrop()),
        ListView(
          padding: const EdgeInsets.only(bottom: 150),
          children: const <Widget>[
            SizedBox(height: M.titleTop),
            _Header(),
            _Section(
              title: 'Ultima sessione',
              items: kLastSession,
              cardHeight: M.cardSmall,
              coverHeight: 96,
            ),
            _Section(
              title: 'New releases',
              items: kNewReleases,
              cardHeight: M.cardTall,
              coverHeight: 137.4,
            ),
            _Section(
              title: 'Christmas hits',
              eyebrow: '\u2019TIS THE SEASON',
              items: kChristmas,
              cardHeight: M.cardTall,
              coverHeight: 137.4,
            ),
            _Section(
              title: 'Speed dial',
              items: kSpeedDial,
              cardHeight: M.cardTall,
              coverHeight: 137.4,
            ),
            _QuickPicks(),
          ],
        ),
      ],
    );
  }
}

class _Backdrop extends StatelessWidget {
  const _Backdrop();

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: <Color>[Color(0xFF14142A), Color(0xFF0B0B12), kBg],
          stops: <double>[0, 0.42, 1],
        ),
      ),
    );
  }
}

class _Header extends StatelessWidget {
  const _Header();

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: M.sectionTop - M.titleTop, // 96: il titolo finisce a 160
      child: Padding(
        padding: const EdgeInsets.only(left: M.gutter, right: 14.8),
        child: Stack(
          children: <Widget>[
            const Positioned(
              left: 0,
              top: 0,
              child: Text('Ascolta ora', style: kTitleStyle),
            ),
            Positioned(
              right: 0,
              top: -6,
              child: GestureDetector(
                onTap: () => ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(
                    content: Text('Profilo demo'),
                    duration: Duration(seconds: 1),
                  ),
                ),
                child: Container(
                  width: M.avatarD,
                  height: M.avatarD,
                  decoration: const BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: LinearGradient(
                      colors: <Color>[Color(0xFF3A6BD8), Color(0xFF7A3AD8)],
                    ),
                  ),
                  child: const Center(
                    child: Text(
                      'A',
                      style: TextStyle(
                        color: Colors.white,
                        fontSize: 20,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _Section extends StatelessWidget {
  const _Section({
    required this.title,
    required this.items,
    required this.cardHeight,
    required this.coverHeight,
    this.eyebrow,
  });

  final String title;
  final String? eyebrow;
  final List<Album> items;
  final double cardHeight;
  final double coverHeight;

  @override
  Widget build(BuildContext context) {
    final bool hasEyebrow = eyebrow != null;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: <Widget>[
        SizedBox(
          height: hasEyebrow ? M.headerChristmasH : M.headerH,
          child: Padding(
            padding: const EdgeInsets.only(left: M.gutter, right: 14.8),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.end,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: <Widget>[
                if (hasEyebrow) ...<Widget>[
                  Text(eyebrow!, style: kEyebrowStyle),
                  const SizedBox(height: 3),
                ],
                Text(title, style: kSectionStyle),
                const SizedBox(height: 9),
              ],
            ),
          ),
        ),
        SizedBox(
          height: cardHeight,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.only(left: M.gutter, right: 14.8),
            itemCount: items.length,
            separatorBuilder: (_, __) => const SizedBox(width: 0),
            itemBuilder: (BuildContext context, int i) => _AlbumCard(
              album: items[i],
              coverHeight: coverHeight,
            ),
          ),
        ),
      ],
    );
  }
}

class _AlbumCard extends StatelessWidget {
  const _AlbumCard({required this.album, required this.coverHeight});

  final Album album;
  final double coverHeight;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: M.cardW,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          SizedBox(
            width: M.cardW,
            height: coverHeight,
            child: CoverArt(
              seed: album.seed,
              radius: 6,
              showBadge: album.explicit,
            ),
          ),
          const SizedBox(height: 4),
          Text(album.title, maxLines: 1, overflow: TextOverflow.ellipsis, style: kCardTitle),
          const SizedBox(height: 1),
          Text(album.artist, maxLines: 1, overflow: TextOverflow.ellipsis, style: kCardSub),
        ],
      ),
    );
  }
}

class _QuickPicks extends StatelessWidget {
  const _QuickPicks();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: <Widget>[
        const SizedBox(
          height: M.headerH,
          child: Padding(
            padding: EdgeInsets.only(left: M.gutter),
            child: Align(
              alignment: Alignment.bottomLeft,
              child: Padding(
                padding: EdgeInsets.only(bottom: 9),
                child: Text('Quick picks', style: kSectionStyle),
              ),
            ),
          ),
        ),
        ...kQuickPicks.map((Album a) => SizedBox(
              height: M.quickRow,
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: M.gutter),
                child: Row(
                  children: <Widget>[
                    SizedBox(
                      width: 42,
                      height: 42,
                      child: CoverArt(seed: a.seed, radius: 6),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: <Widget>[
                          Text(a.title, style: kCardTitle, maxLines: 1, overflow: TextOverflow.ellipsis),
                          const SizedBox(height: 2),
                          Text(a.artist, style: kCardSub, maxLines: 1, overflow: TextOverflow.ellipsis),
                        ],
                      ),
                    ),
                    const SizedBox(width: 12),
                  ],
                ),
              ),
            )),
      ],
    );
  }
}
