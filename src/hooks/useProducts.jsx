import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchProducts = async ({ pageParam = 0 }) => {
  const limit = 12;

  const res = await axios.get(
    `https://dummyjson.com/products?limit=${limit}&skip=${pageParam}`
  );

  return res.data;
};

export const useProducts = () => {
  return useInfiniteQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,

    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });
};