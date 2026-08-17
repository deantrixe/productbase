import { ArticleBlock } from "@/data/articles";

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={i}
                className="pt-8 font-sans text-2xl font-medium tracking-tight text-text md:text-[28px]"
              >
                {block.text}
              </h2>
            );

          case "paragraph":
            return (
              <p
                key={i}
                className="font-serif text-[19px] leading-[1.75] text-text md:text-[20px] md:leading-[1.8]"
              >
                {block.text}
              </p>
            );

          case "list":
            return (
              <ul key={i} className="space-y-4">
                {block.items.map((item, j) => (
                  <li
                    key={j}
                    className="flex gap-4 font-serif text-[19px] leading-[1.7] text-text md:text-[20px]"
                  >
                    <span className="mt-3 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );

          case "quote":
            return (
              <blockquote
                key={i}
                className="my-4 border-l-2 border-blue py-2 pl-7"
              >
                <p className="font-serif text-2xl font-medium italic leading-[1.5] text-text md:text-[26px]">
                  «{block.text}»
                </p>
                {block.author && (
                  <cite className="mt-4 block font-sans text-sm not-italic text-text-muted">
                    — {block.author}
                  </cite>
                )}
              </blockquote>
            );

          case "formula":
            return (
              <figure key={i} className="my-2">
                <div className="border border-border bg-bg-soft px-6 py-6 text-center">
                  <p className="font-mono text-base leading-relaxed text-text md:text-lg">
                    {block.text}
                  </p>
                </div>
                {block.caption && (
                  <figcaption className="mt-3 text-center font-sans text-xs text-text-muted">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "callout":
            return (
              <div
                key={i}
                className="border-l-2 border-blue bg-bg-soft px-6 py-5"
              >
                {block.title && (
                  <p className="mb-2 font-sans text-xs font-medium uppercase tracking-[0.15em] text-blue">
                    {block.title}
                  </p>
                )}
                <p className="font-serif text-[18px] leading-[1.7] text-text md:text-[19px]">
                  {block.text}
                </p>
              </div>
            );

          case "stats":
            return (
              <div
                key={i}
                className="my-4 grid grid-cols-1 divide-y divide-border border border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0"
              >
                {block.items.map((stat, j) => (
                  <div
                    key={j}
                    className="flex flex-col items-center px-6 py-8 text-center"
                  >
                    <span className="font-mono-num text-3xl font-light tracking-tight text-text md:text-4xl">
                      {stat.value}
                    </span>
                    <span className="mt-2 font-sans text-xs text-text-secondary">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            );

          case "table":
            return (
              <figure
                key={i}
                className="my-2"
                style={{
                  marginLeft:
                    "calc((100% - max(100%, min(960px, 100vw - 3rem))) / 2)",
                  marginRight:
                    "calc((100% - max(100%, min(960px, 100vw - 3rem))) / 2)",
                }}
              >
                {block.title && (
                  <figcaption className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.15em] text-text-muted">
                    {block.title}
                  </figcaption>
                )}
                <div className="divide-y divide-border border border-border">
                  {block.rows.map((row, j) => (
                    <div
                      key={j}
                      className="grid grid-cols-1 md:grid-cols-[220px_1fr]"
                    >
                      <div className="border-b border-border bg-bg-soft px-5 py-4 font-sans text-xs font-medium uppercase tracking-[0.12em] text-text-muted md:border-b-0 md:border-r">
                        {row.label}
                      </div>
                      <div className="whitespace-pre-line px-5 py-4 font-serif text-[16px] leading-[1.65] text-text md:text-[17px]">
                        {row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </figure>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
