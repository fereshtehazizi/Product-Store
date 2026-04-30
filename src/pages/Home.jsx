import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import ProductDetails from "./ProductDetails";
import SkeletonGrid from "../components/SkeletonGrid";
import Filters from "../components/Filters";

import { useState, useEffect, useRef, useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

export default function Home() {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useProducts();

  const { state = { search: "", category: "all", sort: "none" } } =
    useContext(SettingsContext);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [open, setOpen] = useState(false);

  const observerRef = useRef();
  const products = Array.isArray(data)
    ? data
    : data?.pages?.flatMap((page) => page.products) || [];

  const filteredProducts = products
    .filter((p) => {
      const matchesSearch =
        !state.search ||
        p.title.toLowerCase().includes(state.search.toLowerCase());

      const matchesCategory =
        state.category === "all" ||
        p.category.toLowerCase().includes(state.category.toLowerCase());

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (state.sort === "low-high") return a.price - b.price;
      if (state.sort === "high-low") return b.price - a.price;
      if (state.sort === "rating") return b.rating - a.rating;
      return 0;
    });

  const handleView = (product) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  if (error) {
    return (
      <p className="text-[#F0F4F5] p-6">
        Error loading products
      </p>
    );
  }

  return (
    <div className="bg-[#0A0B0F] min-h-screen text-[#F0F4F5]">
      <div className="px-6 py-10 text-center bg-linear-to-b from-[#111217] to-[#0A0B0F]">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-3 font-[Syne]">
          Essential Picks
        </h1>

        <p className="text-lg text-[#9BA0AB] max-w-md mx-auto">
          Clean design. Timeless products. No distractions.
        </p>
      </div>

      <div className="max-w-11/12 mx-auto px-6 mt-6">
        <Filters />
      </div>

      <div className="px-6 py-10 max-w-11/12 mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {isLoading && <SkeletonGrid />}

          {!isLoading &&
            filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={{
                  id: p.id,
                  name: p.title,
                  price: p.price,
                  thumbnail: p.thumbnail,
                  tag: p.brand,
                  desc: p.description,
                  specs: p.category,
                  rating: p.rating,
                  reviews: p.stock,
                }}
                onView={handleView}
              />
            ))}

          <div ref={observerRef} className="h-10 col-span-full" />
        </div>

        {isFetchingNextPage && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonGrid />
          </div>
        )}

        {!isLoading && filteredProducts.length === 0 && (
          <p className="text-center text-[#9BA0AB] mt-6">
            No products found
          </p>
        )}

        {!hasNextPage && !isLoading && filteredProducts.length > 0 && (
          <p className="text-center text-[#9BA0AB] mt-6">
            No more products
          </p>
        )}
      </div>

      <ProductDetails
        open={open}
        onClose={() => setOpen(false)}
        product={selectedProduct}
      />
    </div>
  );
}
