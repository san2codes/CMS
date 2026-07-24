import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPageBySlug } from "../api/pagesApi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import RenderBlocks from "../components/RenderBlocks";

const Page = () => {
  const { slug } = useParams();

  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const response = await getPageBySlug(slug);
        setPage(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [slug]);

  if (loading) return <h2 className="p-10">Loading...</h2>;

  if (!page)
    return (
      <h2 className="text-center text-red-500 text-2xl mt-20">
        Page Not Found
      </h2>
    );
  const featuredImage = page.blocks.find((block) => block.type === "image");

  const contentBlocks = page.blocks.filter((block) => block !== featuredImage);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-10 items-start">
            {/* Left Side - Featured Image */}
            <div>
              {featuredImage && (
                <img
                  src={featuredImage.data.url}
                  alt={featuredImage.data.alt || page.title}
                  className="w-full rounded-2xl shadow-lg sticky top-24"
                />
              )}
            </div>

            {/* Right Side - Content */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8">
              <RenderBlocks blocks={contentBlocks} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Page;
