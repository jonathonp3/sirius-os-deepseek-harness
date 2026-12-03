# Pipeline plugins

Profile-scoped DSH bundles carried by this build repo.

| Plugin | Purpose | Install |
|---|---|---|
| `tool-json-repair` | Rewrites empty/truncated streamed tool arguments to `{}` before they enter provider history. | `./scripts/install-tool-json-repair.sh plugins/tool-json-repair desktop` |

These are not compiled into the application. Install them into the target DSH
profile after the RPM/AppImage upgrade and restart that profile.
