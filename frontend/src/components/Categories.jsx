import { ChevronLeft, ChevronRight } from "lucide-react";

const Categories = () => {
  return (
    <div className="mt-10">

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">
          Select Categories
        </h2>

        <div className="flex gap-3">
          <ChevronLeft size={18} />
          <ChevronRight size={18} />
        </div>
      </div>

      <div className="flex gap-3 mt-5 flex-wrap">

        <button className="px-5 py-2 rounded-full bg-teal-600">
          All
        </button>

        <button className="px-5 py-2 rounded-full border border-gray-700">
          Relax
        </button>

        <button className="px-5 py-2 rounded-full border border-gray-700">
          Sad
        </button>

        <button className="px-5 py-2 rounded-full border border-gray-700">
          Party
        </button>

        <button className="px-5 py-2 rounded-full border border-gray-700">
          Romance
        </button>

        <button className="px-5 py-2 rounded-full border border-gray-700">
          Jazz
        </button>

      </div>
    </div>
  );
};

export default Categories;