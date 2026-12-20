import 'package:flutter/material.dart';

import '../data.dart';
import '../layout.dart';
import '../main.dart';
import '../theme.dart';
import '../widgets/glass.dart';

class SearchScreen extends StatelessWidget {
  const SearchScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final AppState app = AppScope.of(context);
    final double w = MediaQuery.sizeOf(context).width;

    return ListView(
      padding: const EdgeInsets.only(bottom: 150),
      children: <Widget>[
        const SizedBox(height: M.listTop),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: M.gutter),
          child: SizedBox(
            height: M.titleH,
            child: Row(
              children: <Widget>[
                const Text(
                  'Ricerca',
                  style: TextStyle(
                    color: kText,
                    fontSize: 30,
                    fontWeight: FontWeight.w800,
                    letterSpacing: -0.4,
                  ),
                ),
                const Spacer(),
                IconButton(
                  onPressed: () => app.setTab(app.tab),
                  icon: const Icon(Icons.close_rounded, color: kTextDim),
                ),
              ],
            ),
          ),
        ),
        const Padding(
          padding: EdgeInsets.only(left: M.gutter, bottom: 12),
          child: Text(
            'Nuovi album e singoli',
            style: kSectionStyle,
          ),
        ),
        SizedBox(
          height: 171.4 * 2,
          child: GridView.builder(
            padding: EdgeInsets.zero,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 3,
              mainAxisExtent: 171.4,
              crossAxisSpacing: 0,
              mainAxisSpacing: 0,
              childAspectRatio: w / 3 / 171.4,
            ),
            itemCount: kSearch.length,
            itemBuilder: (BuildContext context, int i) {
              final Album a = kSearch[i];
              return SizedBox(
                width: w / 3,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: <Widget>[
                    SizedBox(
                      width: w / 3,
                      height: 137.13,
                      child: CoverArt(seed: a.seed, radius: 6),
                    ),
                    const SizedBox(height: 4),
                    Padding(
                      padding: const EdgeInsets.only(left: M.gutter, right: 4),
                      child: Text(
                        a.title,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: kCardTitle,
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.only(left: M.gutter, right: 4),
                      child: Text(
                        a.artist,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: kCardSub,
                      ),
                    ),
                  ],
                ),
              );
            },
          ),
        ),
      ],
    );
  }
}
