import 'dart:async';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/foundation.dart';

import 'data.dart';

/// Motore audio della demo.
///
/// L'app reale trasmette da YouTube: qui il suono è sintetizzato in locale
/// (un loop WAV generato a runtime). La posizione mostrata è un orologio
/// della demo, non lo stream originale — è dichiarato nella scheda "Info".
class AudioEngine extends ChangeNotifier {
  AudioEngine() {
    _player.setReleaseMode(ReleaseMode.loop);
    _player.onPlayerComplete.listen((_) => next());
  }

  final AudioPlayer _player = AudioPlayer();

  int _index = 0;
  bool _playing = false;
  Duration _elapsed = Duration.zero;
  Timer? _clock;
  bool _audioOk = true;
  int _generation = 0;

  int get index => _index;
  bool get playing => _playing;
  bool get audioOk => _audioOk;
  Duration get elapsed => _elapsed;
  Track get track => kQueue[_index];
  Duration get duration => track.duration;
  double get progress {
    final int total = duration.inMilliseconds;
    if (total <= 0) return 0;
    return (_elapsed.inMilliseconds / total).clamp(0.0, 1.0).toDouble();
  }

  Future<void> play() async {
    _playing = true;
    _startClock();
    await _load();
    notifyListeners();
  }

  Future<void> pause() async {
    _playing = false;
    _clock?.cancel();
    _clock = null;
    try {
      await _player.pause();
    } catch (_) {}
    notifyListeners();
  }

  Future<void> toggle() async => _playing ? pause() : play();

  Future<void> next() async {
    _index = (_index + 1) % kQueue.length;
    _elapsed = Duration.zero;
    notifyListeners();
    if (_playing) await _load();
  }

  Future<void> previous() async {
    if (_elapsed.inSeconds > 3) {
      await seek(Duration.zero);
      return;
    }
    _index = (_index - 1 + kQueue.length) % kQueue.length;
    _elapsed = Duration.zero;
    notifyListeners();
    if (_playing) await _load();
  }

  Future<void> seek(Duration to) async {
    _elapsed = to;
    notifyListeners();
    if (!_playing) return;
    try {
      await _player.stop();
      await _load();
    } catch (_) {}
  }

  void _startClock() {
    _clock?.cancel();
    _clock = Timer.periodic(const Duration(milliseconds: 200), (Timer t) {
      if (!_playing) return;
      _elapsed += const Duration(milliseconds: 200);
      if (_elapsed >= duration) {
        next();
        return;
      }
      notifyListeners();
    });
  }

  /// Carica il loop sintetico della traccia corrente. Se il plugin audio
  /// non è disponibile la UI continua a funzionare (modalità silenziosa).
  Future<void> _load() async {
    final int gen = ++_generation;
    final Uint8List wav = synthLoop(track.seed);
    try {
      await _player.setSource(BytesSource(wav, mimeType: 'audio/wav'));
      if (gen != _generation) return;
      await _player.resume();
      _audioOk = true;
    } catch (e) {
      _audioOk = false;
      debugPrint('audio non disponibile: $e');
    }
  }

  @override
  void dispose() {
    _clock?.cancel();
    _player.dispose();
    super.dispose();
  }
}

/// Genera ~8 s di loop a 22050 Hz mono: pad, basso e un "click" ritmico.
/// Puro calcolo: nessun asset nel pacchetto.
Uint8List synthLoop(int seed) {
  const int rate = 22050;
  const double seconds = 8.0;
  final int frames = (rate * seconds).round();
  final math.Random rnd = math.Random(seed * 7919 + 13);

  final double root = 110.0 * math.pow(2, (seed % 12) / 12.0).toDouble();
  final List<double> partials = <double>[1.0, 1.5, 2.0, 2.5];
  final List<double> amps = <double>[0.32, 0.18, 0.12, 0.07];
  final Float64List buf = Float64List(frames);

  for (int i = 0; i < frames; i++) {
    final double t = i / rate;
    double v = 0;
    for (int p = 0; p < partials.length; p++) {
      final double f = root * partials[p] * (1 + 0.002 * math.sin(t * 0.7));
      v += amps[p] * math.sin(2 * math.pi * f * t + p);
    }
    // pad lento che respira
    v *= 0.55 + 0.45 * math.sin(2 * math.pi * t / seconds * 0.5);
    // click di batteria ogni 0.5 s
    final double beat = (t % 0.5);
    if (beat < 0.08) {
      final double env = math.pow(1 - beat / 0.08, 3).toDouble(); // 0..1
      v += 0.5 * env * math.sin(2 * math.pi * 55 * beat);
      v += 0.18 * env * (rnd.nextDouble() * 2 - 1);
    }
    // dissolvenza ai bordi per il loop
    final double fade = math.min(1.0, math.min(t, seconds - t) / 0.05);
    buf[i] = (v * fade).clamp(-1.0, 1.0).toDouble();
  }

  final ByteData out = ByteData(44 + frames * 2);
  void str(int off, String s) {
    for (int i = 0; i < s.length; i++) {
      out.setUint8(off + i, s.codeUnitAt(i));
    }
  }

  str(0, 'RIFF');
  out.setUint32(4, 36 + frames * 2, Endian.little);
  str(8, 'WAVE');
  str(12, 'fmt ');
  out.setUint32(16, 16, Endian.little);
  out.setUint16(20, 1, Endian.little);
  out.setUint16(22, 1, Endian.little);
  out.setUint32(24, rate, Endian.little);
  out.setUint32(28, rate * 2, Endian.little);
  out.setUint16(32, 2, Endian.little);
  out.setUint16(34, 16, Endian.little);
  str(36, 'data');
  out.setUint32(40, frames * 2, Endian.little);
  for (int i = 0; i < frames; i++) {
    out.setInt16(44 + i * 2, (buf[i] * 32000).round(), Endian.little);
  }
  return out.buffer.asUint8List();
}
