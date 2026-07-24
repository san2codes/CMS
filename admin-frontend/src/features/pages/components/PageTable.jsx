import PageActions from "./PageActions";

const PageTable = ({ pages, onDelete }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow">
      <table className="min-w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left">Title</th>
            <th className="px-6 py-3 text-left">Slug</th>
            <th className="px-6 py-3 text-left">Updated</th>
            <th className="px-6 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {pages.map((page) => (
            <tr key={page._id} className="border-t">
              <td className="px-6 py-4">{page.title}</td>

              <td className="px-6 py-4">{page.slug}</td>

              <td className="px-6 py-4">
                {new Date(page.updatedAt).toLocaleDateString()}
              </td>

              <td className="px-6 py-4 text-center">
                <PageActions page={page} onDelete={onDelete} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PageTable;
