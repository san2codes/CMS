import { useNavigate } from "react-router-dom";

const PageActions = ({ page, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="flex gap-4">
      <button
        onClick={() => navigate(`/pages/${page._id}/edit`)}
        className="text-blue-600 hover:text-blue-800"
      >
        Edit
      </button>

      <button
        onClick={() => {
          console.log("Delete clicked");
          onDelete(page);
        }}
        className="text-red-600 hover:text-red-800"
      >
        Delete
      </button>
    </div>
  );
};

export default PageActions;
