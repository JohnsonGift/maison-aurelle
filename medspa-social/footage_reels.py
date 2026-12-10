#!/usr/bin/env python3
"""Build vertical spa Reels from real treatment footage.

Each reel is a list of shots taken from royalty-free clips in build/clips (see CREDITS.md).
Pipeline per reel:
  1. ffmpeg: trim each shot, crop the landscape clip to 9:16 around the subject, add a slow
     push-in and a warm grade, then cross-fade the shots together  -> build/base/<reel>.mp4
  2. generate an animated transparent HTML overlay (titles, step labels, CTA) -> build/overlay/<reel>.html
  3. compose.js renders the overlay frame-by-frame on top of the footage (+ music) -> output/reels/

Usage: python3 footage_reels.py [preview|build] [reel ...]
"""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
CLIPS = os.path.join(ROOT, 'build/clips')
X = 0.45  # cross-fade length (s)

# shot = (clip, start_s, dur_s, subject_center_x_fraction, caption)
# caption kinds: hook {eyebrow,title} | step {n,title,sub} | cta {eyebrow,title,price,button}
REELS = {
  'facial-treatment': dict(music='calm', shots=[
    ('mk-52157', 3.0, 3.3, .45, dict(kind='hook', eyebrow='Spa day, step by step', title='Inside our<br><i>Signature</i> Facial')),
    ('mk-52146', 2.0, 2.9, .36, dict(kind='step', n='01', title='Double cleanse', sub='Melts away makeup, SPF and the day')),
    ('mk-52144', 1.0, 2.7, .55, dict(kind='step', n='02', title='Warm steam', sub='Softens skin and opens up pores')),
    ('mk-52145', 4.0, 2.9, .60, dict(kind='step', n='03', title='Ultrasonic exfoliation', sub='Lifts dead skin with zero irritation')),
    ('mk-52148', 2.0, 2.9, .55, dict(kind='step', n='04', title='Custom mask', sub='Hand-blended for your skin type')),
    ('mk-52164', 1.0, 2.7, .50, dict(kind='step', n='05', title='LED light therapy', sub='Calms redness, supports collagen')),
    ('mk-52159', 3.0, 2.9, .50, dict(kind='step', n='06', title='Lifting massage', sub='Sculpts, de-puffs and relaxes')),
    ('mk-52165', 4.0, 4.0, .45, dict(kind='cta', eyebrow='60 minutes · all skin types', title='Your glow is<br><i>waiting.</i>', price='Signature Facial $129', button='Book via link in bio')),
  ]),
  'massage': dict(music='calm', shots=[
    ('mk-4744', 3.0, 3.4, .36, dict(kind='hook', eyebrow='Massage therapy', title='POV: your shoulders<br><i>finally</i> drop')),
    ('mk-52147', 1.0, 2.8, .42, dict(kind='step', n='01', title='Warm aromatherapy oils', sub='Lavender, eucalyptus or unscented')),
    ('mk-52170', 3.0, 3.0, .62, dict(kind='step', n='02', title='Neck &amp; shoulder release', sub='Where desk-day tension lives')),
    ('mk-52150', 3.0, 2.9, .60, dict(kind='step', n='03', title='Pressure-point release', sub='Melts jaw and temple tension')),
    ('mk-52161', 3.0, 2.9, .62, dict(kind='step', n='04', title='Facial &amp; scalp finish', sub='Leave lighter than you arrived')),
    ('mk-52151', 4.0, 4.0, .45, dict(kind='cta', eyebrow='60 or 90 minutes', title='You deserve<br>a <i>reset.</i>', price='Signature Massage from $110', button='Book via link in bio')),
  ]),
  'nail-studio': dict(music='upbeat', shots=[
    ('cv-putting-nail-polish-on-5574', 2.0, 3.4, .70, dict(kind='hook', eyebrow='Nail studio', title='Fresh set,<br><i>fresh</i> mood')),
    ('cv-using-a-nail-file-8567', 2.0, 3.0, .52, dict(kind='step', n='01', title='Shape &amp; file', sub='Square, almond or coffin, you choose')),
    ('cv-putting-nail-polish-on-5574', 5.5, 3.0, .50, dict(kind='step', n='02', title='Two coats of colour', sub='100+ shades, from nudes to bold')),
    ('cv-putting-nail-polish-on-5574', 13.0, 3.0, .62, dict(kind='step', n='03', title='Glossy top coat', sub='Chip-resistant shine for weeks')),
    ('cv-beauty-salon-6561', 3.0, 4.0, .36, dict(kind='cta', eyebrow='Manicure · Gel · Nail art', title='Treat your<br><i>hands.</i>', price='Gel Manicure $45', button='Book via link in bio')),
  ]),
  'skincare-routine': dict(music='calm', shots=[
    ('mk-51169', 1.0, 3.3, .45, dict(kind='hook', eyebrow='Esthetician tips', title='Make your facial<br><i>last</i> longer')),
    ('mk-50408', 3.0, 2.9, .70, dict(kind='step', n='01', title='Gentle foam cleanse', sub='Morning and night, lukewarm water')),
    ('mk-51180', 4.0, 2.9, .70, dict(kind='step', n='02', title='Weekly clay mask', sub='Keeps pores clear between visits')),
    ('mk-51170', 4.0, 2.9, .50, dict(kind='step', n='03', title='Gua sha, 2 minutes', sub='Always glide up and outwards')),
    ('mk-51172', 3.0, 2.9, .56, dict(kind='step', n='04', title='Eye cream', sub='Tap it in with your ring finger')),
    ('mk-51187', 3.0, 4.0, .50, dict(kind='cta', eyebrow='Ask about our pro skincare', title='Glow between<br><i>visits.</i>', price='Book your next facial', button='Link in bio')),
  ]),
  'glow-tech': dict(music='upbeat', shots=[
    ('mk-52164', 3.0, 3.3, .50, dict(kind='hook', eyebrow='Advanced facials', title='The tech behind<br>your <i>glow</i>')),
    ('mk-52153', 2.0, 2.9, .45, dict(kind='step', n='01', title='Laser facial', sub='Smooths texture and evens tone')),
    ('mk-52171', 4.0, 2.9, .40, dict(kind='step', n='02', title='High-frequency wand', sub='Clarifies skin and refines pores')),
    ('mk-52166', 3.0, 2.9, .62, dict(kind='step', n='03', title='Microcurrent sculpt', sub='Lifts and tones, zero downtime')),
    ('mk-52154', 3.0, 2.9, .62, dict(kind='step', n='04', title='LED wand finish', sub='Calms and brightens instantly')),
    ('mk-52157', 8.0, 4.0, .45, dict(kind='cta', eyebrow='Results you can see', title='Upgrade your<br><i>facial.</i>', price='Add-ons from $35', button='Book via link in bio')),
  ]),
}


def timeline(shots):
    t, out = 0.0, []
    for i, s in enumerate(shots):
        start = t - (X * i if i else 0)
        out.append(start)
        t += s[2]
    total = t - X * (len(shots) - 1)
    return out, total


def shot_filter(i, clip, ss, d, f):
    # crop a 9:16 window centred on the subject, then a slow push-in + warm grade
    cx = max(0.0, min(1.0, (f - 0.158) / 0.684))
    return (f"[{i}:v]trim=start={ss}:duration={d},setpts=PTS-STARTPTS,fps=30,"
            f"crop='min(iw,ih*9/16)':ih:'(iw-ow)*{cx:.3f}':0,"
            f"scale=1080:1920,setsar=1,scale=w='trunc(1080*(1.01+0.07*t/{d})/2)*2':h='trunc(1920*(1.01+0.07*t/{d})/2)*2':eval=frame,crop=1080:1920,setsar=1,"
            f"eq=contrast=1.04:saturation=1.06:gamma=1.02,colorbalance=rs=.03:gs=.01:bs=-.03,format=yuv420p[v{i}]")


def build_base(name, shots, out):
    starts, total = timeline(shots)
    args = ['ffmpeg', '-y', '-loglevel', 'error']
    for c, ss, d, f, _ in shots:
        args += ['-i', os.path.join(CLIPS, c + '.mp4')]
    fc = [shot_filter(i, c, ss, d, f) for i, (c, ss, d, f, _) in enumerate(shots)]
    prev = 'v0'
    for i in range(1, len(shots)):
        fc.append(f"[{prev}][v{i}]xfade=transition=fade:duration={X}:offset={starts[i]:.3f}[x{i}]")
        prev = f'x{i}'
    args += ['-filter_complex', ';'.join(fc), '-map', f'[{prev}]', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', out]
    subprocess.run(args, check=True)
    return total


def caption_html(c):
    k = c['kind']
    if k == 'hook':
        return f'''<div class="shade-b"></div>
      <div class="abs" style="left:90px;right:90px;bottom:470px">
        <div class="pill a fade" data-d=".15">{c['eyebrow']}</div>
        <h1 class="hook words" data-d=".3" data-step=".1">{c['title']}</h1>
      </div>'''
    if k == 'step':
        return f'''<div class="shade-b a fade" data-d="0"></div>
      <div class="abs" style="left:90px;right:90px;bottom:430px">
        <div class="stepn a left" data-d=".1"><span>Step</span> {c['n']}</div>
        <div class="stept a up" data-d=".2">{c['title']}</div>
        <div class="steps a fade" data-d=".45">{c['sub']}</div>
      </div>'''
    return f'''<div class="dim a fade" data-d="0" style="--dur:.8s"></div>
      <div class="card a up" data-d=".05" style="--dur:.9s"></div>
      <div class="abs center" style="left:90px;right:90px;top:600px">
        <div class="eyebrow a fade" data-d=".2" style="color:var(--clay)">{c['eyebrow']}</div>
        <div class="serif a blurin" data-d=".3" style="font-size:132px;line-height:.95;margin-top:34px;color:var(--cocoa)">{c['title']}</div>
        <div class="hairline a grow" data-d=".8" style="width:200px;margin:56px auto 0;color:var(--gold);opacity:1;transform-origin:center"></div>
        <div class="a up" data-d=".9" style="margin-top:44px;font-family:Cormorant;font-size:64px;color:var(--cocoa)">{c['price']}</div>
        <div class="btn shimmer a up" data-d="1.1" style="margin-top:70px;background:var(--cocoa);color:var(--cream)">{c['button']} <span style="font-size:40px">&rarr;</span></div>
      </div>'''


def build_overlay(name, shots, out):
    starts, total = timeline(shots)
    scenes = []
    for i, s in enumerate(shots):
        tin = starts[i] + (X / 2 if i else 0)
        tout = starts[i + 1] + X / 2 if i + 1 < len(shots) else total
        if s[4]['kind'] == 'cta':
            tout = total
        scenes.append(f'  <section class="scene" data-in="{tin:.3f}" data-out="{tout:.3f}" data-fade=".35">\n      {caption_html(s[4])}\n  </section>')
    nsteps = sum(1 for s in shots if s[4]['kind'] == 'step')
    html = f'''<!DOCTYPE html>
<html><head><meta charset="utf-8"><link rel="stylesheet" href="../../src/base.css">
<style>
html,body{{background:transparent}}
.stage{{width:1080px;height:1920px;color:#fff}}
.shade-t{{position:absolute;left:0;right:0;top:0;height:420px;background:linear-gradient(rgba(20,12,10,.55),transparent)}}
.shade-b{{position:absolute;left:0;right:0;bottom:0;height:1100px;background:linear-gradient(transparent,rgba(24,14,11,.25) 30%,rgba(24,14,11,.78))}}
.dim{{position:absolute;inset:0;background:rgba(30,18,14,.28)}}
.card{{position:absolute;left:70px;right:70px;top:470px;height:1010px;border-radius:56px;background:rgba(251,245,239,.92);box-shadow:0 40px 120px rgba(0,0,0,.35)}}
.pill{{display:inline-block;padding:14px 30px;border-radius:999px;background:rgba(255,255,255,.18);border:1.5px solid rgba(255,255,255,.55);font-size:26px;letter-spacing:.3em;text-transform:uppercase;font-weight:500;backdrop-filter:blur(4px)}}
.hook{{font-family:'Cormorant';font-weight:500;font-size:140px;line-height:.98;margin-top:40px;text-shadow:0 6px 40px rgba(0,0,0,.35)}}
.hook i{{color:var(--gold-lt)}}
.stepn{{font-size:28px;letter-spacing:.34em;text-transform:uppercase;font-weight:600;color:var(--gold-lt)}}
.stepn span{{font-weight:400;opacity:.8}}
.stept{{font-family:'Cormorant';font-weight:500;font-size:112px;line-height:1;margin-top:18px;text-shadow:0 6px 40px rgba(0,0,0,.35)}}
.steps{{font-size:36px;margin-top:20px;opacity:.92;font-weight:400}}
</style></head>
<body data-duration="{total:.3f}">
<div class="stage">
  <div class="shade-t"></div>
{chr(10).join(scenes)}
  <div class="abs center" style="top:200px;left:0;right:0;color:#fff;text-shadow:0 2px 20px rgba(0,0,0,.3)"><div class="brand">Solène<small>Med Spa · Skin Studio</small></div></div>
</div>
<script src="../../src/engine.js"></script>
</body></html>'''
    open(out, 'w').write(html)
    return total


def preview(name, shots, out):
    from PIL import Image
    ims = []
    for c, ss, d, f, _ in shots:
        cx = max(0.0, min(1.0, (f - 0.158) / 0.684))
        p = f'/tmp/claude-prev-{c}-{ss}.jpg'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(ss + d / 2), '-i', os.path.join(CLIPS, c + '.mp4'), '-frames:v', '1',
                        '-vf', f"crop='min(iw,ih*9/16)':ih:'(iw-ow)*{cx:.3f}':0,scale=270:480", p], check=True)
        ims.append(Image.open(p))
    w = Image.new('RGB', (270 * len(ims), 480))
    for i, im in enumerate(ims):
        w.paste(im, (i * 270, 0))
    w.save(out)


if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'build'
    names = sys.argv[2:] or list(REELS)
    for d in ('build/base', 'build/overlay', 'output/reels'):
        os.makedirs(os.path.join(ROOT, d), exist_ok=True)
    for n in names:
        r = REELS[n]
        if mode == 'preview':
            preview(n, r['shots'], os.path.join(ROOT, f'build/preview-{n}.jpg'))
            continue
        base = os.path.join(ROOT, f'build/base/{n}.mp4')
        ov = os.path.join(ROOT, f'build/overlay/{n}.html')
        total = build_base(n, r['shots'], base)
        build_overlay(n, r['shots'], ov)
        music = os.path.join(ROOT, f"build/music/{r['music']}.mp3")
        cmd = ['node', os.path.join(ROOT, 'compose.js'), ov, base, os.path.join(ROOT, f'output/reels/spa-{n}.mp4')]
        if os.path.exists(music):
            cmd.append(music)
        subprocess.run(cmd, check=True)
        print(f'{n}: {total:.1f}s')
