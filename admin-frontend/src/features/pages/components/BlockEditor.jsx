import BlockToolbar from "./BlockToolbar";
import HeadingBlock from "./blocks/HeadingBlock";
import ParagraphBlock from "./blocks/ParagraphBlock";
import ListBlock from "./blocks/ListBlock";
import QuoteBlock from "./blocks/QuoteBlock";
import ImageBlock from "./blocks/ImageBlock";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import SortableBlock from "./SortableBlock";

const BlockEditor = ({ blocks, setBlocks }) => {
  const addBlock = (type) => {
    let data = {};

    switch (type) {
      case "heading":
        data = {
          text: "",
          level: 1,
        };
        break;

      case "paragraph":
        data = {
          text: "",
        };
        break;

      case "list":
        data = {
          ordered: false,
          items: [],
        };
        break;

      case "quote":
        data = {
          text: "",
          author: "",
        };
        break;

      case "image":
        data = {
          url: "",
          alt: "",
          public_id: "",
        };
        break;

      default:
        data = {};
    }

    const newBlock = {
      id: Date.now(),
      type,
      data,
      order: blocks.length + 1,
    };

    setBlocks([...blocks, newBlock]);
  };

  const updateBlock = (id, data) => {
    setBlocks(
      blocks.map((block) =>
        block.id === id
          ? {
              ...block,
              data,
            }
          : block,
      ),
    );
  };

  const deleteBlock = (id) => {
    setBlocks(blocks.filter((block) => block.id !== id));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = blocks.findIndex((block) => block.id === active.id);

    const newIndex = blocks.findIndex((block) => block.id === over.id);

    setBlocks(arrayMove(blocks, oldIndex, newIndex));
  };

  return (
    <div className="space-y-6">
      <BlockToolbar onAdd={addBlock} />

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={blocks.map((block) => block.id)}
          strategy={verticalListSortingStrategy}
        >
          {blocks.map((block) => (
            <SortableBlock key={block.id} id={block.id}>
              <div className="relative rounded-lg border p-5 pl-12 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => deleteBlock(block.id)}
                  className="absolute top-3 right-3 text-red-500 hover:text-red-700"
                >
                  ✕
                </button>

                {/* Your existing Heading, Paragraph, List, Quote, Image blocks remain exactly the same */}

                {block.type === "heading" && (
                  <HeadingBlock
                    block={block}
                    onChange={(data) => updateBlock(block.id, data)}
                  />
                )}

                {block.type === "paragraph" && (
                  <ParagraphBlock
                    block={block}
                    onChange={(text) =>
                      updateBlock(block.id, {
                        ...block.data,
                        text,
                      })
                    }
                  />
                )}

                {block.type === "list" && (
                  <ListBlock
                    block={block}
                    onChange={(data) => updateBlock(block.id, data)}
                  />
                )}

                {block.type === "quote" && (
                  <QuoteBlock
                    block={block}
                    onChange={(data) => updateBlock(block.id, data)}
                  />
                )}

                {block.type === "image" && (
                  <ImageBlock
                    block={block}
                    onChange={(data) => updateBlock(block.id, data)}
                  />
                )}
              </div>
            </SortableBlock>
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default BlockEditor;
