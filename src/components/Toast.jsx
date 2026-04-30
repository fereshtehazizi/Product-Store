import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { hideToast } from "../features/toastSlice";

export default function Toast() {
  const dispatch = useDispatch();
  const { open, message } = useSelector((state) => state.toast);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [open, dispatch]);

  if (!open) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl font-semibold shadow-xl border border-[#1E2028] bg-[#111217] text-[#F0F4F5] backdrop-blur-md animate-[slideUp_0.4s_ease]">
      
      <div className="flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-[#390007]" />
        <p className="text-sm text-[#F0F4F5]">
          {message}
        </p>
      </div>
    </div>
  );
}