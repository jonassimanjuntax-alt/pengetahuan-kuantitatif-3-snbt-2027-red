import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'inline-math'; value: string }
  | { kind: 'block-math'; value: string };

function parseSegments(input: string): Segment[] {
  const result: Segment[] = [];
  // Matches $$...$$ first, then $...$ (non-greedy)
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      result.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      result.push({ kind: 'block-math', value: match[1].trim() });
    } else if (match[2] !== undefined) {
      result.push({ kind: 'inline-math', value: match[2].trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    result.push({ kind: 'text', value: input.slice(lastIndex) });
  }
  return result;
}

function renderInlineFormatting(text: string, keyPrefix: string): React.ReactNode[] {
  // Handle **bold**, *italic*, and newlines safely as React nodes
  const lines = text.split('\n');
  const nodes: React.ReactNode[] = [];

  lines.forEach((line, lineIdx) => {
    if (lineIdx > 0) {
      nodes.push(<br key={`${keyPrefix}-br-${lineIdx}`} />);
    }

    const tokenRegex = /\*\*([^*]+)\*\*|\*([^*]+)\*/g;
    let cursor = 0;
    let m: RegExpExecArray | null;
    let tokenIdx = 0;

    while ((m = tokenRegex.exec(line)) !== null) {
      if (m.index > cursor) {
        nodes.push(line.slice(cursor, m.index));
      }
      if (m[1] !== undefined) {
        nodes.push(
          <strong key={`${keyPrefix}-b-${lineIdx}-${tokenIdx}`} className="font-semibold text-slate-900">
            {m[1]}
          </strong>
        );
      } else if (m[2] !== undefined) {
        nodes.push(
          <em key={`${keyPrefix}-i-${lineIdx}-${tokenIdx}`} className="italic text-slate-700">
            {m[2]}
          </em>
        );
      }
      cursor = tokenRegex.lastIndex;
      tokenIdx++;
    }

    if (cursor < line.length) {
      nodes.push(line.slice(cursor));
    }
  });

  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const rendered = useMemo(() => {
    const segments = parseSegments(text);
    return segments.map((seg, idx) => {
      if (seg.kind === 'text') {
        return <React.Fragment key={`t-${idx}`}>{renderInlineFormatting(seg.value, `t-${idx}`)}</React.Fragment>;
      }

      const isBlock = seg.kind === 'block-math';
      try {
        const html = katex.renderToString(seg.value, {
          displayMode: isBlock,
          throwOnError: false,
          strict: false,
          trust: false,
        });
        if (isBlock) {
          return (
            <span
              key={`mb-${idx}`}
              className="block my-3 overflow-x-auto text-slate-900"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <span
            key={`mi-${idx}`}
            className="inline-block align-middle mx-0.5 text-slate-900"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        return (
          <span key={`err-${idx}`} className="font-mono-num text-sm text-rose-600">
            {seg.value}
          </span>
        );
      }
    });
  }, [text]);

  return <span className={className}>{rendered}</span>;
};
