import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import BlockEditor from "./components/BlockEditor";
import { addPage, editPage } from "./pagesSlice";
import { fetchPageById } from "./pagesSlice";

const PageForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();

  const { loading, page } = useSelector((state) => state.pages);

  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
  });

  const [blocks, setBlocks] = useState([]);

  useEffect(() => {
    if (isEdit) {
      dispatch(fetchPageById(id));
    } else {
      setFormData({
        title: "",
        slug: "",
      });

      setBlocks([]);
    }
  }, [dispatch, id, isEdit]);

  useEffect(() => {
    if (!isEdit || !page) return;

    setFormData({
      title: page.title,
      slug: page.slug,
    });

    const loadedBlocks = page.blocks.map((block, index) => ({
      ...block,
      id: index + 1,
    }));

    setBlocks(loadedBlocks);
  }, [page, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "title") {
      setFormData({
        ...formData,
        title: value,
        slug: value.toLowerCase().trim().replace(/\s+/g, "-"),
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await dispatch(
          editPage({
            id,
            data: {
              ...formData,
              blocks,
            },
          }),
        ).unwrap();
      } else {
        await dispatch(
          addPage({
            ...formData,
            blocks,
          }),
        ).unwrap();
      }

      navigate("/pages");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="bg-white shadow rounded-xl p-8">
        <h1 className="text-3xl font-bold mb-8">
          {isEdit ? "Edit Page" : "Create Page"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 font-medium">Title</label>

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Slug</label>

            <input
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />
          </div>
          <div>
            <label className="block mb-3 font-medium">Content</label>

            <BlockEditor blocks={blocks} setBlocks={setBlocks} />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
            >
              {loading ? "Saving..." : isEdit ? "Update Page" : "Save Page"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/pages")}
              className="border px-6 py-3 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PageForm;
