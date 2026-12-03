/**
 * Repair malformed tool-call arguments before DeepSeek Harness assembles or
 * persists them. Some providers emit an empty or truncated JSON string for a
 * tool call; the next request then fails with "tool input is invalid JSON".
 */
export const inject = ['llm'];

function normalized(value) {
  if (typeof value !== 'string') {
    try {
      const text = JSON.stringify(value ?? {});
      return valid(text) ? text : '{}';
    } catch {
      return '{}';
    }
  }
  const text = value.trim();
  return valid(text) ? text : '{}';
}

function valid(text) {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}

async function* repair(stream) {
  for await (const chunk of stream) {
    if (chunk?.type === 'block-end' && chunk.block?.type === 'tool-call') {
      yield {
        ...chunk,
        block: {
          ...chunk.block,
          arguments: normalized(chunk.block.arguments),
        },
      };
    } else {
      yield chunk;
    }
  }
}

export function apply(ctx) {
  ctx.on('llm/stream', (_options, next) => repair(next()));
}
