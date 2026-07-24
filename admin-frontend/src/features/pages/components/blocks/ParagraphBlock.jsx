const ParagraphBlock = ({ block, onChange }) => {
  return (
    <textarea
      rows={5}
      className="w-full border rounded-lg p-3"
      placeholder="Write paragraph..."
      value={block.data.text}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default ParagraphBlock;
