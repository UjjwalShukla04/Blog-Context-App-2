import React from "react";
import Blogs from "../components/Blogs";
import Header from "../components/Header";
import Pagination from "../components/Pagination";

// const Home = () => {
//   return (
//     <div className="min-h-screen bg-white flex flex-col">
//       {/* Header */}
//       <Header />

//       {/* Blog List + Pagination */}
//       <div className="max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1">
//         <Blogs />
//       </div>

//       {/* Pagination at Bottom */}
//       <div className="border-t border-gray-300">
//         <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8">
//           <Pagination />
//         </div>
//       </div>
//     </div>
//   );
// };

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header (fixed) */}
      <Header />

      {/* Blog List */}
      <main className="flex-1 mt-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-3xl space-y-6">
          <Blogs />
        </div>
      </main>

      {/* Pagination at Bottom */}
      <footer className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Pagination />
        </div>
      </footer>
    </div>
  );
};


export default Home;
