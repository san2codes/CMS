export const getPreviewText = (blocks = []) => {
  const paragraph = blocks.find((block) => block.type === "paragraph");

  if (!paragraph) {
    return "No description available.";
  }

  const text = paragraph.data.text;

  return text.length > 120 ? text.substring(0, 120) + "..." : text;
};
