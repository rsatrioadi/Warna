# Warna

A small color-exploration tool. Pick a color with the native color picker and see a
9×5 grid of pigment-style mixes computed with [mixbox](https://github.com/scrtwpns/mixbox):

- **Column 1** holds the picked color (marked `x`, middle row), mixed upward with
  20/40/60/80 % black and downward with 20/40/60/80 % white.
- **Each row** extends rightward with 20/40/60/80 % neutral gray (`#808080`).
- Click any swatch to copy its hex code.

The app is plain HTML/CSS/JS with zero runtime dependencies besides the vendored
mixbox library — it works fully offline.

## Run in a browser

Open `src/index.html` directly, or serve the folder:

```sh
python3 -m http.server -d src 8000
```

## Build

```sh
./build.sh web       # copies the app to dist/web/ (deploy that folder anywhere)
./build.sh desktop   # macOS .app + .dmg via Tauri → src-tauri/target/release/bundle/
./build.sh dev       # Tauri dev window
```

The desktop build needs Rust and the Tauri v2 CLI (the script falls back to
`npx @tauri-apps/cli@2.11.4` if no `tauri`/`cargo tauri` is installed). There is no
frontend build step — Tauri bundles the `src/` folder as-is.

## Vendored library

`src/vendor/mixbox.js` is mixbox **v2.0.0**, copied verbatim from the npm package
(license: `src/vendor/MIXBOX-LICENSE`).

> ⚠️ mixbox is licensed **CC BY-NC 4.0** — free for non-commercial use only.
> For commercial use, contact mixbox@scrtwpns.com.

## License

The whole project is licensed **CC BY-NC 4.0** (see [LICENSE](LICENSE)), matching
the bundled mixbox library's non-commercial terms.
