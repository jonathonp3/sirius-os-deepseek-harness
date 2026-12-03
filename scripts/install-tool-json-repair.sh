#!/usr/bin/env bash
# Install the streamed tool-call JSON repair plugin into a DSH profile.
# Usage: scripts/install-tool-json-repair.sh [plugin-dir] [profile]
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
plugin="${1:-$root/plugins/tool-json-repair}"
profile="${2:-${DSH_PROFILE:-desktop}}"
if [[ ! -f "$plugin/package.json" ]]; then
  echo "install-tool-json-repair: missing plugin at $plugin" >&2
  exit 1
fi
if ! command -v dsh >/dev/null 2>&1; then
  echo "install-tool-json-repair: dsh is not on PATH" >&2
  exit 1
fi
dsh plugin --profile "$profile" add "$plugin"
echo "installed @local/tool-json-repair into profile $profile; restart the profile"
