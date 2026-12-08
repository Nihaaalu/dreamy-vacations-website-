/**
 * Pure TypeScript parser for internal contextual links embedded in editorial copy
 * using standard `[anchor text](/internal/path)` syntax.
 *
 * Security & scope:
 * - Strictly accepts relative internal paths beginning with a single `/` (never `//` or external protocols).
 * - Used by both prerendered static HTML (for crawlers/SEO), React rendering, and word-count calculation.
 */

export type InlineSegment =
  | { type: 'text'; text: string }
  | { type: 'link'; label: string; to: string };

const INTERNAL_LINK_REGEX = /\[([^\]]+)\]\((\/(?!\/)[a-zA-Z0-9\-_/#?=&%]*)\)/g;

export function parseInlineLinks(input: string): InlineSegment[] {
  if (!input || !input.includes('](')) {
    return [{ type: 'text', text: input }];
  }

  const segments: InlineSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  INTERNAL_LINK_REGEX.lastIndex = 0;
  while ((match = INTERNAL_LINK_REGEX.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', text: input.slice(lastIndex, match.index) });
    }
    segments.push({
      type: 'link',
      label: match[1],
      to: match[2],
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < input.length) {
    segments.push({ type: 'text', text: input.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ type: 'text', text: input }];
}

export function stripInlineLinks(input: string): string {
  if (!input || !input.includes('](')) return input;
  return input.replace(INTERNAL_LINK_REGEX, '$1');
}

export function renderInlineLinksHtml(
  input: string,
  escapeHtml: (value: string) => string
): string {
  const segments = parseInlineLinks(input);
  return segments
    .map((seg) =>
      seg.type === 'link'
        ? `<a href="${escapeHtml(seg.to)}">${escapeHtml(seg.label)}</a>`
        : escapeHtml(seg.text)
    )
    .join('');
}
