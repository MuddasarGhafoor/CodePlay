import type { ContentBlock, RichTextNode } from "@/lib";

/* no interactivity, so this renders on the server page and inside the
   client screens (How it works) alike */

const renderNodes = (nodes: RichTextNode[], keyPrefix: string) =>
  nodes.map((node, i) => {
    const key = `${keyPrefix}-${i}`;

    switch (node.type) {
      case "bold":
        return (
          <strong key={key} className="rich-bold">
            {node.value}
          </strong>
        );

      case "highlight":
        return (
          <span key={key} className="rich-highlight">
            {node.value}
          </span>
        );

      case "link":
        return (
          <a
            key={key}
            href={node.href}
            target={node.external ? "_blank" : undefined}
            rel={node.external ? "noopener noreferrer" : undefined}
            className="rich-link"
          >
            {node.value}
          </a>
        );

      default:
        return <span key={key}>{node.value}</span>;
    }
  });

interface RichTextProps {
  blocks: ContentBlock[];
  idPrefix: string;
}

export default function RichText({ blocks, idPrefix }: RichTextProps) {
  return (
    <>
      {blocks.map((block, i) => {
        const key = `${idPrefix}-block-${i}`;

        switch (block.type) {
          case "paragraph":
            return (
              <p key={key} className="rich-paragraph">
                {renderNodes(block.content, key)}
              </p>
            );

          case "list":
            return (
              <ul
                key={key}
                className={`rich-list ${block.ordered ? "ordered" : "unordered"}`}
              >
                {block.items.map((item, idx) => (
                  <li key={`${key}-item-${idx}`}>
                    {renderNodes(item, `${key}-item-${idx}`)}
                  </li>
                ))}
              </ul>
            );

          case "linkBlock":
            return (
              <div key={key} className="rich-link-block">
                <a
                  href={block.href}
                  target={block.external ? "_blank" : undefined}
                  rel={block.external ? "noopener noreferrer" : undefined}
                >
                  {block.label}
                </a>
              </div>
            );

          case "callout":
            return (
              <div
                key={key}
                className={`rich-callout rich-callout-${block.variant || "info"}`}
              >
                {renderNodes(block.content, key)}
              </div>
            );

          default:
            return null;
        }
      })}
    </>
  );
}
