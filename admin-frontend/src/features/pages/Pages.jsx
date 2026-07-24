import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ConfirmModal from "../../components/common/confirmModal";
import { removePage, fetchPages } from "./pagesSlice";
import SearchBar from "./components/SearchBar";
import PageTable from "./components/PageTable";
import Pagination from "./components/Pagination";

const Pages = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    pages = [],
    loading,
    totalPages,
    currentPage,
  } = useSelector((state) => state.pages);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedPage, setSelectedPage] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(
      fetchPages({
        page,
        search,
      }),
    );
  }, [dispatch, page, search]);

  const handleDeleteClick = (pageData) => {
    console.log("Pages.jsx received:", pageData);

    setSelectedPage(pageData);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    try {
      await dispatch(removePage(selectedPage._id)).unwrap();

      setShowModal(false);
      setSelectedPage(null);

      dispatch(
        fetchPages({
          page,
          search,
        }),
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Pages</h1>

          <p className="text-gray-500 mt-1">Manage website pages</p>
        </div>

        <button
          onClick={() => navigate("/pages/new")}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          New Page
        </button>
      </div>

      {/* Search */}

      <div className="flex justify-between items-center mb-6">
        <SearchBar value={search} onChange={setSearch} />

        <span className="text-gray-500">{pages?.length || 0} Page(s)</span>
      </div>

      {/* Loading */}

      {loading ? (
        <div className="bg-white rounded-xl shadow p-20 text-center">
          Loading...
        </div>
      ) : pages.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-20 text-center">
          <h2 className="text-xl font-semibold">No Pages Found</h2>

          <p className="text-gray-500 mt-2">Create your first page.</p>
        </div>
      ) : (
        <>
          <PageTable pages={pages} onDelete={handleDeleteClick} />

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      <ConfirmModal
        isOpen={showModal}
        title="Delete Page"
        message={`Are you sure you want to delete "${selectedPage?.title}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setShowModal(false)}
      />
    </div>
  );
};

export default Pages;
