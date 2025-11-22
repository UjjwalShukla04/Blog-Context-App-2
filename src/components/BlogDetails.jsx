import React from "react";
import { NavLink } from "react-router-dom";

const BlogDetails = ({ post }) => {
  return (
    <div className="w-full border-b border-gray-200 py-6">
      {/* Title */}
      <NavLink to={`/blog/${post.id}`}>
        <span className="block text-2xl font-semibold text-gray-900 hover:underline cursor-pointer">
          {post.title}
        </span>
      </NavLink>

      {/* Author + Category */}
      <p className="mt-1 text-sm text-gray-600">
        By{" "}
        <span className="italic">{post.author}</span>
        {" "}on{" "}
        <NavLink to={`/categories/${post.category.replaceAll(" ", "-")}`}>
          <span className="font-semibold underline hover:text-blue-600">
            {post.category}
          </span>
        </NavLink>
      </p>

      {/* Date */}
      <p className="text-xs text-gray-500 mt-1 mb-3">
        Posted on {post.date}
      </p>

      {/* Content */}
      <p className="text-[15px] leading-relaxed text-gray-800 mb-3">
        {post.content}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag, index) => (
          <NavLink
            key={index}
            to={`/tags/${tag.replaceAll(" ", "-")}`}
            className="text-1g font-semibold text-blue-600 hover:underline"
          >
            #{tag}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default BlogDetails;
