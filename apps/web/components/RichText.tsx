import { Fragment } from "react";

type RichTextProps = {
  text: string;
};

/**
 * Safely renders inline backtick code spans (`token`) as styled <code> elements
 * without injecting raw HTML or leaving markdown backticks in visible prose.
 */
export function RichText({ text }: RichTextProps) {
  if (!text.includes("`")) {
    return <>{text}</>;
  }

  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          return (
            <code key={idx} className="inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
