const QuoteBlock = ({ block, onChange }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block font-medium mb-2">Quote</label>

        <textarea
          rows={4}
          value={block.data.text}
          onChange={(e) =>
            onChange({
              ...block.data,
              text: e.target.value,
            })
          }
          placeholder="Enter quote..."
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">Author</label>

        <input
          type="text"
          value={block.data.author}
          onChange={(e) =>
            onChange({
              ...block.data,
              author: e.target.value,
            })
          }
          placeholder="Author name"
          className="w-full border rounded-lg p-3"
        />
      </div>
    </div>
  );
};

export default QuoteBlock;
