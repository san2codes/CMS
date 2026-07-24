import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPublicPages } from "../api/pagesApi";
import { getPreviewText } from "../utils/getPreviewText";
import { getPreviewImage } from "../utils/getPreviewImage";

const Home = () => {
  const [pages, setPages] = useState([]);
  const [search, setSearch] = useState("");
  console.log(pages);
  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await getPublicPages();
        setPages(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPages();
  }, []);

  const filteredPages = pages.filter((page) =>
    page.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto text-center py-20 px-6">
        <h1 className="text-5xl md:text-6xl font-bold">
          Learn Modern Web Technologies
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Explore tutorials and documentation for HTML, CSS, JavaScript, React,
          Node.js, Express, MongoDB, and more. All content is managed through
          this block-based CMS.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="max-w-xl mx-auto mb-12 px-6">
          <input
            type="text"
            placeholder="Search technologies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <h2 className="text-3xl font-bold mb-8 text-center">
          Popular Technologies
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPages.map((page) => (
            <Link
              key={page._id}
              to={`/${page.slug}`}
              className="block bg-white rounded-2xl overflow-hidden shadow-md border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {getPreviewImage(page.blocks) && (
                <img
                  src={getPreviewImage(page.blocks)}
                  alt={page.title}
                  className="w-full h-52 object-cover"
                />
              )}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">{page.title}</h3>

                <p className="text-gray-600 leading-7 mb-5">
                  {getPreviewText(page.blocks)}
                </p>

                <span className="text-blue-600 font-semibold">Read More →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;
