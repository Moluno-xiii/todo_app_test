import { useState } from "react";

interface Props {
  text: string;
  limit?: number;
}

const ExpandableText: React.FC<Props> = ({ text, limit = 255 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (text.length <= limit) return <article>{text}</article>;

  return (
    <div>
      {isExpanded ? (
        <article role="expandedText">{text}</article>
      ) : (
        <article role="unexpandedText">
          {text.split("").slice(0, 254).join("") + "..."}
        </article>
      )}
      <button onClick={() => setIsExpanded((e) => !e)}>
        {!isExpanded ? "Expand" : "Hide"}
      </button>
    </div>
  );
};

export default ExpandableText;
