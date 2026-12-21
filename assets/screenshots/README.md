# EchoPath screenshots

Screenshots used by the website galleries (`ios/index.html`, `echopath/index.html`, `navigation/index.html`, driven by `gallery.js`).

Folder layout: `<platform>/<device>/[<position>/]`

- `ios/iphone-18-pro-max/`
- `ios/iphone-duo/unfolded-landscape/` and `ios/iphone-duo/folded-portrait/`
- `ipados/ipad-pro-13-inch/`
- `watchos/apple-watch-series-12-46mm/`

File names: `echopath-<screen>-<device>[-<position>]-<width>w.<avif|jpg>`.
Each screenshot has a small gallery size and a large size for the Enlarge view, in AVIF with a JPEG fallback.

To add a device: add a folder here, copy an existing `device-panel` block in `ios/index.html`, add a matching `picker-button` with the same `data-device-button` value, and write a short `alt` and a full description for every screenshot after looking at it.
