export const getPreviewImage = (blocks = []) => {
  const imageBlock = blocks.find((block) => block.type === "image");

  return imageBlock?.data?.url || null;
};
