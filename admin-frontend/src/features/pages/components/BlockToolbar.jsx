const BlockToolbar = ({ onAdd }) => {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <button
        type="button"
        onClick={() => onAdd("heading")}
        className="border px-4 py-2 rounded-lg hover:bg-gray-100"
      >
        + Heading
      </button>

      <button
        type="button"
        onClick={() => onAdd("paragraph")}
        className="border px-4 py-2 rounded-lg hover:bg-gray-100"
      >
        + Paragraph
      </button>

      <button
        type="button"
        onClick={() => onAdd("list")}
        className="border px-4 py-2 rounded-lg hover:bg-gray-100"
      >
        + List
      </button>

      <button
        type="button"
        onClick={() => onAdd("quote")}
        className="border px-4 py-2 rounded-lg hover:bg-gray-100"
      >
        + Quote
      </button>
      <button
        type="button"
        onClick={() => onAdd("image")}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
      >
        + Image
      </button>
    </div>
  );
};

export default BlockToolbar;
