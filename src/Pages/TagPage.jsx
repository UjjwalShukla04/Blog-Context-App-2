import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Pagination from '../components/Pagination';
import Blogs from '../components/Blogs';

const TagPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // slug from URL -> "web-development"
  const tagSlug = location.pathname.split("/").at(-1);
  // for display -> "web development"
  const tag = tagSlug.replaceAll("-", " ");

  return (
    <div>
      <Header />

      {/* 👇 this block is moved DOWN so it's not under the fixed header */}
      <div className="mt-20 w-11/12 max-w-[670px] mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 rounded-full border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100 transition"
        >
          ← Back
        </button>

        <h2 className="mt-3 text-xl font-semibold">
          Blogs tagged <span className="text-blue-600">#{tag}</span>
        </h2>

        <div className="mt-6">
          <Blogs />
          <Pagination />
        </div>
      </div>
    </div>
  );
}

export default TagPage;
