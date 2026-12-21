# Self-hosted fonts

These files are loaded by `app/layout.tsx` through `next/font/local`, so builds and the dev server
do not fetch anything from Google Fonts.

| File | Family | Version | Weight axis | Copyright |
| :--- | :--- | :--- | :--- | :--- |
| `inter-latin.woff2` | Inter | 4.001 | 100 to 900 | Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) |
| `space-grotesk-latin.woff2` | Space Grotesk | 2.000 | 300 to 700 | Copyright 2020 The Space Grotesk Project Authors (https://github.com/floriankarsten/space-grotesk) |
| `jetbrains-mono-latin.woff2` | JetBrains Mono | 2.211 | 400 to 800 | Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono) |

Each is the variable-weight latin subset that Google Fonts served to `next/font/google` (copied from
a build's `.next/static/media` on 2026-12-20). All three are licensed under the SIL Open Font
License 1.1 (https://openfontlicense.org); the copyright and licence notices are also embedded in
each file's metadata.

The latin subset covers U+0000-00FF plus common punctuation (dashes, curly quotes, bullets, the
euro sign). Characters outside it, such as arrows and Latin Extended letters, fall back to the
system font. To add a subset, add its file here and a matching entry in `app/layout.tsx`.
