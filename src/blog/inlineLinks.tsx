import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { parseInlineLinks } from './inlineLinksCore';

export function renderInlineLinksReact(
  text: string,
  linkClassName = 'underline decoration-[#6b5b4b]/55 underline-offset-4 font-medium text-[#1A3C2B] hover:text-[#6b5b4b] hover:decoration-[#6b5b4b] transition-colors'
): ReactNode {
  if (!text || !text.includes('](')) {
    return text;
  }

  const segments = parseInlineLinks(text);
  if (segments.length === 1 && segments[0].type === 'text') {
    return text;
  }

  return segments.map((seg, idx) =>
    seg.type === 'link' ? (
      <Link key={`${seg.to}-${idx}`} to={seg.to} className={linkClassName}>
        {seg.label}
      </Link>
    ) : (
      <span key={`t-${idx}`}>{seg.text}</span>
    )
  );
}
