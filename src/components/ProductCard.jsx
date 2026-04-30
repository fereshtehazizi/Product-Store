import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { showToast } from "../features/toastSlice";

export default function ProductCard({ product, onView }) {
  const dispatch = useDispatch();

  return (
    <div
      onClick={() => onView(product)}
      className="
        bg-[#111217] border border-[#1E2028]
        rounded-2xl overflow-hidden flex flex-col cursor-pointer
        transition duration-300
        hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.6)]
      "
    >
      <div className="w-full h-52 bg-[#0A0B0F] overflow-hidden">
        <img
          src={product.thumbnail || "https://via.placeholder.com/300"}
          alt={product.name || product.title}
          className="w-full h-full object-cover transition duration-500 hover:scale-105"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        {product.tag && (
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#9BA0AB] mb-2">
            {product.tag}
          </span>
        )}

        <h3 className="font-semibold text-base font-[Syne] text-[#F0F4F5] line-clamp-2">
          {product.name}
        </h3>

        <p className="mt-auto text-lg font-bold text-[#F0F4F5]">
          ${product.price}
        </p>

        <div className="flex gap-3 mt-4">

          <button
            onClick={(e) => {
              e.stopPropagation();
              onView(product);
            }}
            className="
              cursor-pointer
              flex-1 py-2.5 rounded-xl text-sm font-bold
              border border-[#1E2028]
              text-[#F0F4F5]
              bg-[#0A0B0F]
              hover:bg-[#1E2028]
              transition
            "
          >
            View
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              dispatch(addToCart(product));
              dispatch(showToast("Added to cart ✓"));
            }}
            className="
              cursor-pointer
              flex-1 py-2.5 rounded-xl text-sm font-bold
              bg-[#390007]
              text-white
              hover:bg-[#5a000b]
              transition
            "
          >
            Buy Now!
          </button>

        </div>
      </div>
    </div>
  );
}
