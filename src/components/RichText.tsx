import React from 'react';
import { Volume2 } from 'lucide-react';

interface RichTextProps {
  text: string;
  onSpeak?: (phrase: string) => void;
  onSelectPhrase?: (phrase: string) => void;
  highlightTerm?: string;
}

export const RichText: React.FC<RichTextProps> = ({
  text,
  onSpeak,
  onSelectPhrase,
  highlightTerm,
}) => {
  // Split by **...**
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          const phrase = part.slice(2, -2);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                onSpeak?.(phrase);
                onSelectPhrase?.(phrase);
              }}
              title="Bấm để nghe phát âm & xem nghĩa"
              className="collocation-chip mx-0.5 align-baseline"
            >
              <span>{phrase}</span>
              <Volume2 className="h-3 w-3 opacity-70" />
            </button>
          );
        }

        if (highlightTerm && part.toLowerCase().includes(highlightTerm.toLowerCase())) {
          const regex = new RegExp(`(${highlightTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
          const subParts = part.split(regex);
          return (
            <React.Fragment key={idx}>
              {subParts.map((sp, sIdx) =>
                sp.toLowerCase() === highlightTerm.toLowerCase() ? (
                  <mark
                    key={sIdx}
                    className="rounded bg-amber-200 px-1 py-0.5 font-medium text-slate-900 dark:bg-amber-400/90"
                  >
                    {sp}
                  </mark>
                ) : (
                  <React.Fragment key={sIdx}>{sp}</React.Fragment>
                )
              )}
            </React.Fragment>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};
