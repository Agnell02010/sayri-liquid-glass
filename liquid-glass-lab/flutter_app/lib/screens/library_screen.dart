import 'package:flutter/material.dart';

import '../data.dart';
import '../layout.dart';
import '../theme.dart';

class LibraryScreen extends StatelessWidget {
  const LibraryScreen({super.key});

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
                "Angelo Mario's Biblioteca",
                style: TextStyle(
                  color: kText,
                  fontSize: 27,
                  fontWeight: FontWeight.w800,
                  letterSpacing: -0.4,
                ),
              ),
            ),
          ),
        ),
        const SizedBox(height: M.rowsTop - M.listTop - M.titleH),
        ...List<Widget>.generate(kLibraryRows.length, (int i) {
          final bool first = i == 0;
          return SizedBox(
            height: M.rowH,
            child: InkWell(
              onTap: () => ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content: Text(kLibraryRows[i]),
                  duration: const Duration(seconds: 1),
                ),
              ),
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: M.gutter),
                child: Row(
                  children: <Widget>[
                    Icon(
                      first
                          ? Icons.graphic_eq_rounded
                          : Icons.chevron_right_rounded,
                      size: 20,
                      color: first ? kAccent : kTextFaint,
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        kLibraryRows[i],
                        style: kRowLabel.copyWith(
                          color: first ? kAccent : kText,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        }),
      ],
    );
  }
}
