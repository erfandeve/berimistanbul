/** Minimal renderer: blank-line separated paragraphs, "## " headings, "- " list items. */
export function RichText({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}|\n(?=## )/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="prose-fa">
      {blocks.map((b, i) => {
        if (b.startsWith("## ")) {
          const [h, ...rest] = b.split("\n");
          return (
            <div key={i}>
              <h2>{h.slice(3)}</h2>
              {rest.length > 0 && <p>{rest.join(" ")}</p>}
            </div>
          );
        }
        if (b.split("\n").every((l) => l.startsWith("- "))) return <ul key={i}>{b.split("\n").map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>;
        return <p key={i}>{b}</p>;
      })}
    </div>
  );
}
