# Tool-call JSON repair plugin

Providers occasionally stream a tool call whose accumulated `arguments` string
is empty or truncated. On the next request DeepSeek rejects the history with:

```text
tool input is invalid JSON
```

`plugins/tool-json-repair` is a host DSH bundle. It wraps the `llm/stream`
waterfall and, at each `block-end` tool call, rewrites malformed arguments to
`{}`. Valid JSON is passed through unchanged.

## Install

DSH plugins live in a profile, not in the packaged `app.asar`. After installing
or upgrading the desktop build:

```bash
./scripts/install-tool-json-repair.sh plugins/tool-json-repair desktop
```

Restart the `desktop` profile afterward. Verify the bundle is active:

```bash
dsh plugin --profile desktop why @local/tool-json-repair
```

## Contents

```text
plugins/tool-json-repair/package.json
plugins/tool-json-repair/cordis.patch.yml
plugins/tool-json-repair/index.js
```

This is a post-install profile step. A rebuilt RPM/AppImage does not embed it
automatically; doing that would require changing a shipped profile template.
