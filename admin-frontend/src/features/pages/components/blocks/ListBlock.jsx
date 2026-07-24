import { useState, useEffect } from "react";

const ListBlock = ({ block, onChange }) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    setValue((block.data.items || []).join("\n"));
  }, [block.id]);

  const handleChange = (e) => {
    const text = e.target.value;

    setValue(text);

    onChange({
      ...block.data,
      items: text.split("\n").filter((item) => item.trim() !== ""),
    });
  };

  return (
    <textarea
      rows={6}
      className="w-full border rounded-lg p-3"
      placeholder="One item per line"
      value={value}
      onChange={handleChange}
    />
  );
};

export default ListBlock;
