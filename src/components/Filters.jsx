import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

export default function Filters() {
  const { state, dispatch } = useContext(SettingsContext);

  return (
    <div className="flex flex-col md:flex-row gap-3 p-4 bg-[#111217] border border-[#1E2028] rounded-xl">
      <input
        placeholder="Search products..."
        value={state.search}
        onChange={(e) =>
          dispatch({
            type: "SET_SEARCH",
            payload: e.target.value,
          })
        }
        className="bg-[#0A0B0F] border border-[#1E2028] text-[#F0F4F5] placeholder:text-[#9BA0AB] p-2 rounded w-full outline-none focus:border-[#390007] focus:ring-1 focus:ring-[#390007] transition"
      />

      <select
        value={state.category}
        onChange={(e) =>
          dispatch({
            type: "SET_CATEGORY",
            payload: e.target.value,
          })
        }
        className="bg-[#0A0B0F] border border-[#1E2028] text-[#F0F4F5] p-2 rounded outline-none focus:border-[#390007] focus:ring-1 focus:ring-[#390007] transition"
      >
        <option value="all">All</option>
        <option value="furniture">Furniture</option>
        <option value="groceries">Groceries</option>
        <option value="laptops">Laptops</option>
        <option value="fragrances">Fragrances</option>
        <option value="beauty">Beauty</option>
        <option value="home-decoration">Home Decoration</option>
        <option value="mens-shirts">Shirts</option>
        <option value="mens-shoes">Men's Shoes</option>
        <option value="watch">Accessories</option>
      </select>

      <select
        value={state.sort}
        onChange={(e) =>
          dispatch({
            type: "SET_SORT",
            payload: e.target.value,
          })
        }
        className="bg-[#0A0B0F] border border-[#1E2028] text-[#F0F4F5] p-2 rounded outline-none focus:border-[#390007] focus:ring-1 focus:ring-[#390007] transition"
      >
        <option value="none">Default</option>
        <option value="low-high">Price: Low → High</option>
        <option value="high-low">Price: High → Low</option>
        <option value="rating">Top Rated</option>
      </select>

    </div>
  );
}