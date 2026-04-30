import { Drawer } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../features/cartSlice";
import { showToast } from "../features/toastSlice";

import CloseIcon from "@mui/icons-material/Close";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

export default function CartDrawer({ open, onClose }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiDrawer-paper": {
          width: {
            xs: "90%",
            sm: 200,
            md: 350,
            lg: 450,
          },
          maxWidth: "100%",
          backgroundColor: "#0A0B0F",
          color: "#F0F4F5",
          borderLeft: "1px solid #1E2028",
        },
      }}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#1E2028]">
          <h2 className="text-xl font-semibold">Shopping Cart</h2>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#111217]"
          >
            <CloseIcon fontSize="small" />
          </button>
        </div>
        <div
          className="
            flex-1 overflow-y-auto px-6 py-6 space-y-4

            [&::-webkit-scrollbar]:w-1
            [&::-webkit-scrollbar-track]:bg-[#0A0B0F]
            [&::-webkit-scrollbar-thumb]:bg-[#1E2028]
            [&::-webkit-scrollbar-thumb]:rounded-full
            hover:[&::-webkit-scrollbar-thumb]:bg-[#1E2028]
          "
        >

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-[#9BA0AB]">
              <div className="w-20 h-20 rounded-full bg-[#111217] flex items-center justify-center mb-4">
                <ShoppingBagOutlinedIcon sx={{ fontSize: 32 }} />
              </div>

              <p>Your cart is empty</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="
                  w-full p-4 rounded-2xl
                  bg-[#111217] border border-[#1E2028]
                  flex flex-col gap-4
                  transition hover:border-[#390007]
                "
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.thumbnail || "https://via.placeholder.com/60"}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {item.name}
                    </p>

                    <p className="text-xs text-[#9BA0AB]">
                      ${item.price}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => dispatch(decreaseQty(item.id))}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#0A0B0F] hover:bg-[#1E2028]"
                    >
                      <RemoveIcon fontSize="small" />
                    </button>

                    <span className="text-sm font-medium w-6 text-center">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => dispatch(increaseQty(item.id))}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#0A0B0F] hover:bg-[#1E2028]"
                    >
                      <AddIcon fontSize="small" />
                    </button>
                  </div>
                  <span className="text-sm font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      dispatch(showToast("Removed from cart"));
                    }}
                    className="p-2 text-[#9BA0AB] hover:text-red-500"
                  >
                    <DeleteOutlinedIcon fontSize="small" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="px-6 py-5 border-t border-[#1E2028] bg-[#0A0B0F]">

          <div className="flex justify-between mb-4 text-sm">
            <span className="text-[#9BA0AB]">Subtotal</span>

            <span className="font-semibold text-lg">
              ${total.toFixed(2)}
            </span>
          </div>

          <button className="w-full py-3 rounded-xl bg-[#390007] text-white font-semibold hover:bg-[#5a000b] transition">
            Checkout
          </button>
        </div>
      </div>
    </Drawer>
  );
}
