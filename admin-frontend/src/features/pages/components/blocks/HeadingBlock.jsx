const HeadingBlock = ({ block, onChange }) => {
  const handleTextChange = (e) => {
    onChange({
      ...block.data,
      text: e.target.value,
    });
  };

  const handleLevelChange = (e) => {
    onChange({
      ...block.data,
      level: Number(e.target.value),
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block font-medium mb-2">Heading Level</label>

        <select
          value={block.data.level}
          onChange={handleLevelChange}
          className="border rounded-lg p-2"
        >
          <option value={1}>H1</option>
          <option value={2}>H2</option>
          <option value={3}>H3</option>
        </select>
      </div>

      <div>
        <label className="block font-medium mb-2">Heading Text</label>

        <input
          type="text"
          value={block.data.text}
          onChange={handleTextChange}
          placeholder="Enter heading..."
          className="w-full border rounded-lg p-3"
        />
      </div>
    </div>
  );
};

export default HeadingBlock;
