const RenderBlocks = ({ blocks }) => {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading": {
            const level = block.data.level || 1;

            const Tag = `h${level}`;

            const classes = {
              1: "text-5xl font-bold mb-6",
              2: "text-4xl font-bold mb-5",
              3: "text-3xl font-semibold mb-4",
            };

            return (
              <Tag key={index} className={classes[level]}>
                {block.data.text}
              </Tag>
            );
          }

          case "image":
            return (
              <img
                key={index}
                src={block.data.url}
                alt={block.data.alt}
                className="w-full rounded-xl my-8"
              />
            );

          case "paragraph":
            return (
              <p key={index} className="text-lg leading-8 mb-6">
                {block.data.text}
              </p>
            );

          case "list":
            return (
              <ul key={index} className="list-disc ml-8 mb-6">
                {block.data.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            );

          case "quote":
            return (
              <blockquote
                key={index}
                className="border-l-4 border-blue-600 pl-5 italic my-8"
              >
                <p>{block.data.text}</p>

                {block.data.author && (
                  <footer className="mt-2 text-gray-500">
                    — {block.data.author}
                  </footer>
                )}
              </blockquote>
            );

          default:
            return null;
        }
      })}
    </>
  );
};

export default RenderBlocks;
