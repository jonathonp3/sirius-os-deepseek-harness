# Tool-call JSON repair plugin

Providers occasionally stream a tool call whose accumulated `arguments` string
is empty or truncated. On the next request DeepSeek rejects the history with:

```text
tool input is invalid JSON
```

Two layers fix this:

1. `source-patches/packages/llm/llm-deepseek/src/translate.ts.patch` changes the
   DeepSeek adapter itself. It no longer throws `malformed('tool input is invalid
   JSON')`; it replaces the unparseable argument string with `{}` and keeps the
   stream alive.
2. `plugins/tool-json-repair` is a host DSH bundle that wraps the `llm/stream`
   waterfall and repairs any malformed block that still reaches it.

The adapter patch is the important one: the original error is thrown before the
provider emits a stream chunk, so a waterfall plugin cannot catch it.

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
