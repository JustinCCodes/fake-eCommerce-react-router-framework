import { useState } from "react";
import { useLoaderData } from "react-router";
import ProductList from "../product/ProductList";
import { homeLoader } from "../loaders";
import { useCart } from "../hooks/useCart";
import CategoryFilter from "../utils/CategoryFilter";
import HeaderIcons from "../utils/HeaderIcons";

export const loader = homeLoader;

export const meta = () => {
  return [{ title: "Dev Shop | Home" }];
};

export default function Home() {
  const { products, categories } = useLoaderData() || {};
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { cartItems } = useCart();

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products?.filter((product) => product.category === selectedCategory);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-center items-center my-8">
        <div className="flex items-center space-x-4">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
          <HeaderIcons cartItems={cartItems} />
        </div>
      </div>
      <ProductList products={filteredProducts || []} />
    </div>
  );
}
