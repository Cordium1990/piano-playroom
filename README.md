# Piano Playroom

English touch-friendly piano teaching games for George Piano Studio.

**Play:** https://cordium1990.github.io/piano-playroom/

- **Note Detective:** treble/bass single-note reading at three levels.
- **Chord Puzzle:** Roman-numeral harmony in C major, not constituent-note selection. Easy: Ⅰ / Ⅳ / Ⅴ7, exactly three choices. Medium adds ii, iii, V, vi, vii°. Hard includes sevenths, secondary dominants and borrowed chords, such as Imaj7, ii7, V7/V and iv. Medium and Hard show four candidates per question. The optional **Include inversions** switch mixes root position with first/second inversions and, for seventh chords, third inversion. Off keeps root position only. The answer remains the chord's Roman numeral; V7 always has all four notes. Root-only and inversion-enabled rounds have separate boards and progress baselines.
- **Rhythm Lab:** five levels, four-beat count-ins and three two-bar patterns per challenge.
- Student first/last names, timed leaderboards, personal bests and attempt-by-attempt progress.

## iPad

Open the link in Safari. Optionally use Share → Add to Home Screen. Open once online and wait for **Ready offline** before disconnecting. Speaker/wired audio is recommended; Bluetooth latency can affect rhythm scores. The app assesses taps, pitch-name choices and harmonic-function choices, not recorded piano performances.

## Records and privacy

Student names and results remain in this browser's local storage. They are **not uploaded to GitHub**, and leaderboards are not shared across devices. The app has no login, analytics or cloud synchronization. GitHub serves the website and may process ordinary hosting request metadata.

Use **Backup & restore → Export backup** regularly and check that the JSON file is saved. Backups contain student names: keep them private and never commit them to this repository. Clearing site data, Private Browsing, storage eviction or device loss can remove records.

If moving from a local/LAN address to this website, export from the old address and restore the JSON file here. Changing origin (host, protocol or port) changes the storage area. Safari and Home Screen apps may also have separate storage: export/import when switching.

## Ranking rules

Correct note/chord answers show a check and automatically advance after 400 ms, with Excellent / Great / Good speed feedback. Mistakes give a short red shake and a gentle error sound. Game sounds can be muted; reduced-motion preferences are respected.

New auto-next / harmonic-function rounds have separate boards from the old manual-Next / constituent-note game. Choose **Challenge version → Previous version** to view old results. Existing student records are retained. Close old app tabs and reopen after an update; do not clear website data to update.

Complete 10 correct note/chord answers; every wrong submission adds 3 seconds. Rhythm challenges require three passes of at least 80 points each; count-ins, retries and time between patterns count toward the total. Boards separate game, clef and difficulty; rhythm boards additionally separate tempo and metronome settings. Each student has one best unassisted entry per board. Assisted completed rounds remain in history but are excluded from rankings and unassisted progress comparisons.

## Deployment

This repository contains only the built static English website, not student records, test backups or local tooling. GitHub Pages serves the root of `main`; `.nojekyll` keeps the files unchanged. Relative manifest and service-worker URLs support the project subpath.

The bundled notation dependency is VexFlow 4.2.5. Its license is embedded in `index.html` and included as `VEXFLOW-LICENSE.txt`.
