export default function ProductFilter({
  categories = [],
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div className="flex justify-center p-4 mb-8">
      <div className="join">
        <button
          className={`join-item btn ${
            selectedCategory === "all" ? "btn-active" : ""
          }`}
          onClick={() => onCategoryChange("all")}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category}
            className={`join-item btn ${
              selectedCategory === category ? "btn-active" : ""
            }`}
            onClick={() => onCategoryChange(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}
