import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

function NewsCard() {
  const [news, setNews] = useState([]);
  const [loader, setLoader] = useState(false);

  const location = useLocation();
  const searchdata =
    new URLSearchParams(location.search).get("q") || "india";

  const fetchNews = async () => {
    try {
      setLoader(true);
      const response = await axios.get(
        `https://newsapi.org/v2/everything?q=${searchdata}&apiKey=03a0a32d5e0142cbac924c64e1f8400a`
      );
      setNews(response.data.articles || []);
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [searchdata]);

  return (
    <div className="px-4 sm:px-6 lg:px-10 mt-5 pt-20">
      {/* Loader */}
      {loader && (
        <div className="flex justify-center items-center my-10">
          <div
            className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full"
            role="status"
            aria-label="loading"
          />
        </div>
      )}

      {/* News Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {news.map((item, index) => (
          <Link
            key={index}
            to={item.url}
            target="_blank"
            className="block h-full"
          >
            <div className="bg-gray-100 rounded-lg shadow hover:shadow-lg transition duration-300 h-full flex flex-col">
              <img
                className="rounded-t-lg w-full h-44 object-cover"
                src={item.urlToImage || "/cardimg.jpg"}
                alt="news"
                onError={(e) => {
                  e.target.src = "/cardimg.jpg";
                }}
              />

              <div className="p-4 flex flex-col grow">
                <h3 className="text-sm font-bold text-blue-900 line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-700 mt-2 line-clamp-5">
                  {item.description || "No description available"}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {!loader && news.length === 0 && (
        <p className="text-center text-gray-500 mt-12">
          No news found.
        </p>
      )}
    </div>
  );
}

export default NewsCard;
