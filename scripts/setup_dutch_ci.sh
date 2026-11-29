#!/usr/bin/env bash
set -euo pipefail
chrome=$(command -v google-chrome || command -v chromium)
"$chrome" --version
font_dir="${XDG_DATA_HOME:-$HOME/.local/share}/fonts/jianmu"
mkdir -p "$font_dir"
font=NotoSansCJKsc-Regular.otf
curl -fsSL --retry 3 --max-time 90 \
  "https://raw.githubusercontent.com/notofonts/noto-cjk/Sans2.004/Sans/OTF/SimplifiedChinese/$font" \
  -o "$RUNNER_TEMP/$font"
printf '%s  %s\n' 2c76254f6fc379fddfce0a7e84fb5385bb135d3e399294f6eeb6680d0365b74b \
  "$RUNNER_TEMP/$font" | sha256sum --check
install -m 644 "$RUNNER_TEMP/$font" "$font_dir/$font"
fc-cache "$font_dir"
fc-match -f '%{family}\n' 'Noto Sans CJK SC' | grep -Fx 'Noto Sans CJK SC'
python -m pip install CairoSVG==2.8.2
browser_modules="$RUNNER_TEMP/jianmu-browser"
npm install --prefix "$browser_modules" playwright@1.58.2
{
  printf 'NODE_PATH=%s/node_modules\n' "$browser_modules"
  printf 'JIANMU_CHROMIUM=%s\n' "$chrome"
} >> "$GITHUB_ENV"
