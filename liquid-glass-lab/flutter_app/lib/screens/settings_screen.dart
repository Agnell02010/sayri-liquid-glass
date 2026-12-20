import 'package:flutter/material.dart';

import '../data.dart';
import '../layout.dart';
import '../theme.dart';
import '../widgets/glass.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.only(bottom: 150),
      children: <Widget>[
        const SizedBox(height: M.listTop),
        const Padding(
          padding: EdgeInsets.symmetric(horizontal: M.gutter),
          child: SizedBox(
            height: M.titleH,
            child: Align(
              alignment: Alignment.centerLeft,
              child: Text(
                'Impostazioni',
                style: TextStyle(
                  color: kText,
                  fontSize: 30,
                  fontWeight: FontWeight.w800,
                  letterSpacing: -0.4,
                ),
              ),
            ),
          ),
        ),
        // tab strip "Generale"
        const SizedBox(
          height: 276.2 - M.listTop - M.titleH,
          child: Center(
            child: SizedBox(
              width: 72.4,
              height: 21.3,
              child: DecoratedBox(
                decoration: BoxDecoration(
                  color: Color(0x1FFFFFFF),
                  borderRadius: BorderRadius.all(Radius.circular(11)),
                ),
                child: Center(
                  child: Text(
                    'Generale',
                    style: TextStyle(
                      color: kText,
                      fontSize: 12.5,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        const Padding(
          padding: EdgeInsets.only(left: M.gutter, right: M.gutter),
          child: SizedBox(
            height: 339.0 - 276.2,
            child: Align(
              alignment: Alignment.bottomLeft,
              child: Text(
                'Aspetto e comportamento dell\u2019app',
                style: TextStyle(color: kTextDim, fontSize: 12.5),
              ),
            ),
          ),
        ),
        const SizedBox(height: 374.1 - 339.0),
        ...List<Widget>.generate(kSettingsCards.length, (int i) {
          return Padding(
            padding: const EdgeInsets.fromLTRB(M.gutter, 0, 14.8, 25),
            child: GestureDetector(
              onTap: () => Navigator.of(context).push(
                MaterialPageRoute<void>(
                  builder: (_) => _SettingsDetail(
                    title: kSettingsCards[i],
                    subtitle: kSettingsSub[i],
                  ),
                ),
              ),
              child: SizedBox(
                height: M.cardH,
                child: GlassBox(
                  radius: 18,
                  blur: 16,
                  tint: const Color(0x14FFFFFF),
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  child: Row(
                    children: <Widget>[
                      Expanded(
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: <Widget>[
                            Text(kSettingsCards[i], style: kRowLabel),
                            const SizedBox(height: 4),
                            Text(kSettingsSub[i], style: kCardSub),
                          ],
                        ),
                      ),
                      const Icon(
                        Icons.chevron_right_rounded,
                        color: kTextFaint,
                        size: 22,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          );
        }),
      ],
    );
  }
}

class _SettingsDetail extends StatelessWidget {
  const _SettingsDetail({required this.title, required this.subtitle});

  final String title;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: kBg,
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        foregroundColor: kText,
        title: Text(title),
      ),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Text(subtitle, style: kCardSub),
      ),
    );
  }
}
