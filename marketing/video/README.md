# Akada promo video (30 s, 1080×1920)

- `akada-promo-30s.mp4`: with a simple built-in beat.
- `akada-promo-30s-no-music.mp4`: silent, so you can add a trending sound inside TikTok / Instagram / CapCut (recommended — trending audio gets more reach).

## Scenes
1. 0–3 s **Hook:** "JAMB 2027 is coming. Are you ready?"
2. 3–7 s **Pain:** Reading all night. Failing every mock. No idea what to fix. → "There's a smarter way."
3. 7–10 s **Reveal:** Meet akada — Your study AI.
4. 10–14 s **Type any subject** (GST 101, JAMB Biology, ICAN).
5. 14–17 s **Practise like the real CBT** (timer, question map).
6. 17–21 s **Know exactly what to fix** (82% result, topic bars, next step).
7. 21–25 s **Your own AI tutor, 24/7.**
8. 25–28 s **For every student:** JAMB, WAEC, NECO, GST 101, BIO 201, MTH 202, ICAN, any topic.
9. 28–32 s **CTA:** Everybody fit be Akada. Take the FREE JAMB mock now. Founding spots are limited.

## Optional voiceover (record on your phone, ~30 s, energetic)
> JAMB 2027 is coming. Are you ready?
> Reading all night… failing every mock… and still no idea what to fix?
> Meet Akada. Your study AI.
> Type any subject. Practise like the real CBT. Know exactly what to fix.
> And ask your own AI tutor anything — any time.
> JAMB, WAEC, uni courses — everybody fit be Akada.
> Take the free JAMB mock now. Link in bio.

## Caption
> JAMB 2027 is closer than you think 👀 Meet Akada — the study AI that shows you exactly what to fix. Take the FREE JAMB mock now (link in bio). Founding spots are limited. #JAMB2027 #UTME #WAEC2027 #NaijaStudents #Akada

## Editing and re-rendering
Edit the text in `promo.html`, then from this folder (needs Node with Playwright, Python with numpy, and ffmpeg):
```bash
node render.cjs        # writes frames/ (960 JPEGs)
python3 beat.py        # writes beat.wav
ffmpeg -framerate 30 -i frames/f%04d.jpg -i beat.wav -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -shortest -movflags +faststart akada-promo-30s.mp4
```
