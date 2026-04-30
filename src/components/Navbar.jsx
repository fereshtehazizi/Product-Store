import { IconButton, Badge } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useSelector } from "react-redux";

export default function Navbar({ onCartOpen }) {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav
      className="
        sticky top-0 z-50
        flex items-center justify-between
        px-6 py-4
        backdrop-blur-md
        border-b border-[#1E2028]
        bg-[#12141af8]
      "
    >
      <h1 className="text-xl font-bold tracking-tight text-[#c5c5c5] font-[Syne]">
        Products Store
      </h1>

      <IconButton
        onClick={onCartOpen}
        className="hover:bg-[#111217] transition"
      >
        <Badge
          badgeContent={totalQty}
          overlap="circular"
          sx={{
            "& .MuiBadge-badge": {
              backgroundColor: "#aa0518",
              color: "#fff",
              fontWeight: "bold",
              fontSize: "0.7rem",
              minWidth: "18px",
              height: "18px",
            },
          }}
        >
          <ShoppingBagOutlinedIcon sx={{ color: "#F0F4F5" }} />
        </Badge>
      </IconButton>
    </nav>
  );
}