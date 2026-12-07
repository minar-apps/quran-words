# Quran Words

Word-by-word Quran study app: read the Quran word by word in Arabic with
transliteration, English and Urdu word meanings, and full-verse English and
Urdu translations, plus roots, grammar lessons and flashcards with spaced
repetition. All 114 surahs are bundled in `data/` and work offline via the
service worker.

Moved from Netlify (https://prismatic-fudge-4cdd82.netlify.app/) to GitHub
Pages in minar-apps on 2026-12-07, with a small audit fix pass.

## Fixes applied in the move (2026-12-07)

- 1:7, word 7 (`عَلَيْهِمْ`): gloss corrected from "on themselves" to
  "on them" — the same word at 1:7 word 4 is glossed "on them", and the
  attached pronoun is "them", not reflexive.
- Root and dictionary-word headings: added line-height so the large Arabic
  heading no longer clips the line beneath it.
- Removed the Netlify "hud" script and hosting comment (Netlify-only).
- Service-worker cache bumped to `quranwords-v4` so phones pick up the fixes.

## Audit notes (checked, no change made)

- All 114 `data/s/*.json` files present and valid; verse counts match
  `data/index.json` exactly; 77,429 words total; no empty glosses; no
  out-of-range lemma/root references.
- Sources as credited in the app: Quranic Arabic Corpus (morphology v0.4,
  GNU GPL); Arabic text Tanzil Uthmani (CC BY-ND); word-by-word English &
  Urdu and transliteration via Quran.com; verse translations English by
  Maulawi Sher Ali, Urdu by Hazrat Mirza Tahir Ahmad, Khalifatul Masih IV
  (rh); Amiri Quran font (SIL OFL). Surah summaries are marked "Draft" in
  the app — please verify before teaching from them.
- Known limitation, not changed: opening a long surah (e.g. Al-Baqarah,
  286 verses) renders the whole surah on one long page.

## Run

Open `index.html` from any static host, or use GitHub Pages. No build step,
no sign-in, no server. Flashcard progress is stored on the device only.
