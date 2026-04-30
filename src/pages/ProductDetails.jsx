import { Modal } from "@mui/material";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { showToast } from "../features/toastSlice";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined"

import CloseIcon from "@mui/icons-material/Close";

export default function ProductDetails({ open, onClose, product }) {
  const dispatch = useDispatch();

  if (!product) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        />

        <div className="relative z-10 w-full max-w-xl max-h-[80vh] overflow-y-auto 
          bg-[#111217] border border-[#1E2028] rounded-2xl p-8 text-[#F0F4F5]
          animate-[fadeIn_0.3s_ease]

          [&::-webkit-scrollbar]:w-1.5
        [&::-webkit-scrollbar-track]:bg-[#111217]
          [&::-webkit-scrollbar-track]:my-2
        [&::-webkit-scrollbar-thumb]:bg-[#1E2028]
          [&::-webkit-scrollbar-thumb]:rounded-full
        hover:[&::-webkit-scrollbar-thumb]:bg-[#2a2d36]
        ">

          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold font-[Syne] mb-2">
                {product.name}
              </h2>

              <p className="text-sm text-[#eec407]">
                ★ {product.rating} ({product.reviews} reviews)
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#1a1a1a]"
            >
              <CloseIcon sx={{ color: "#9BA0AB" }} />
            </button>
          </div>

          <div className="w-full h-64 mb-6 rounded-xl overflow-hidden bg-[#0A0B0F]">
            <img
              src={product.thumbnail}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-[#9BA0AB] mb-6 leading-relaxed">
            {product.desc}
          </p>

          <div className="mb-6 pb-6 border-b border-[#1E2028]">
            <h4 className="text-xs uppercase tracking-widest text-[#9BA0AB] mb-3">
              Specifications
            </h4>
            <p className="text-sm text-[#9BA0AB]">
              {product.specs}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-3xl font-bold font-[Syne]">
              ${product.price}
            </p>

            <button
              onClick={() => {
                dispatch(addToCart(product));
                dispatch(showToast("Added to cart ✓"));

                setTimeout(() => {
                  onClose();
                }, 300);
              }}
              className="px-8 py-3 bg-[#390007] text-white rounded-xl font-bold hover:opacity-90 cursor-pointer"
            >
              <ShoppingBagOutlinedIcon sx={{ color: "#F0F4F5", mb: 1 }} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}