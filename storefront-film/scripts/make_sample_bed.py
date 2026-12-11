"""Procedurally generated placeholder music bed for the style sample (original, no licence needed).
The final film uses a licensed track; this only demonstrates pacing and sync points.
Usage: python3 scripts/make_sample_bed.py public/audio/sample-bed.wav"""
import sys, wave
import numpy as np

SR = 48000
DUR = 15.0
t = np.arange(int(SR * DUR)) / SR
out = np.zeros((len(t), 2))

def note(f): return 440.0 * 2 ** ((f - 69) / 12)

def pad(midi, start, length, amp):
    n = np.zeros(len(t))
    m = (t >= start) & (t < start + length + 2.5)
    tt = t[m] - start
    env = np.minimum(1, tt / 1.6) * np.where(tt > length, np.exp(-(tt - length) * 1.8), 1)
    for det in (-0.07, 0, 0.07):
        f = note(midi + det)
        n[m] += (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * 2 * f * tt)) * env
    return n * amp / 3

chords = [  # (start s, midi notes)
    (0.0, [50, 57, 62, 66, 69]),   # D
    (3.4, [47, 54, 62, 66, 71]),   # Bm9-ish
    (6.8, [43, 55, 62, 66, 69]),   # Gmaj9
    (10.4, [45, 57, 61, 64, 69]),  # A
]
for i, (s, notes) in enumerate(chords):
    length = (chords[i + 1][0] if i + 1 < len(chords) else DUR) - s
    for j, nn in enumerate(notes):
        p = pad(nn, s, length, 0.05 if nn > 55 else 0.07)
        pan = 0.5 + (j - 2) * 0.12
        out[:, 0] += p * (1 - pan); out[:, 1] += p * pan

# soft plucked pulse (eighth notes @ 100bpm) from the title onward
beat = 60 / 100 / 2
arp = [74, 78, 81, 78]
k = 0
for s in np.arange(3.5, DUR - 0.5, beat):
    m = (t >= s) & (t < s + 0.6)
    tt = t[m] - s
    v = np.sin(2 * np.pi * note(arp[k % 4]) * tt) * np.exp(-tt * 9) * 0.035
    pan = 0.35 if k % 2 else 0.65
    out[m, 0] += v * (1 - pan); out[m, 1] += v * pan
    k += 1

# sync accents: title reveal swell (4.0s), lead travel whoosh (11.1s), arrival chime (12.6s)
def noise_swell(centre, width, amp):
    m = np.abs(t - centre) < width
    tt = (t[m] - (centre - width)) / (2 * width)
    env = np.sin(np.pi * tt) ** 2
    nz = np.random.default_rng(1).standard_normal(m.sum())
    nz = np.convolve(nz, np.ones(40) / 40, mode='same')
    out[m, 0] += nz * env * amp; out[m, 1] += nz * env * amp
noise_swell(4.2, 0.45, 1.1)   # whip into title
noise_swell(7.9, 0.5, 0.9)    # fly into lead card
noise_swell(11.6, 0.5, 0.8)   # lead travels to CRM
def click(at):
    m = (t >= at) & (t < at + 0.05)
    tt = t[m] - at
    out[m] += (np.sin(2 * np.pi * 2200 * tt) * np.exp(-tt * 120) * 0.12)[:, None]
for at in (8.93, 11.07):          # cursor clicks
    click(at)
for f, d in ((note(86), 0.0), (note(93), 0.08)):
    s = 12.6 + d
    m = (t >= s) & (t < s + 1.5)
    tt = t[m] - s
    v = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 4) * 0.06
    out[m] += v[:, None]

# simple stereo reverb (feedback delays)
for d, g in ((0.043, 0.35), (0.071, 0.3), (0.113, 0.25), (0.167, 0.2)):
    n = int(d * SR)
    out[n:, 0] += out[:-n, 1] * g
    out[n:, 1] += out[:-n, 0] * g

fade = np.minimum(1, np.minimum(t / 0.3, (DUR - t) / 1.2))
out *= fade[:, None]
out /= np.max(np.abs(out)) / 0.6
pcm = (out * 32767).astype(np.int16)
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('wrote', sys.argv[1])
