export default function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}) {
  const handleCategoryClick = (category) => {
    if (selectedCategory === category) {
      onCategoryChange("all");
    } else {
      onCategoryChange(category);
    }
  };

  return (
    <div className="flex gap-6">
      {categories?.map((category) => (
        <button
          key={category}
          onClick={() => handleCategoryClick(category)}
          className={`relative capitalize text-xl text-black transition-colors duration-300
            after:content-[''] after:absolute after:left-0 after:-bottom-1
            after:w-0 after:h-[2px] after:bg-black after:transition-all after:duration-300
            hover:after:w-full
            ${
              selectedCategory === category
                ? "font-semibold after:w-full"
                : "font-normal after:w-0"
            }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
