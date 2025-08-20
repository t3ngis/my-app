"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
const pageSize = 12;

const Page = () => {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [product, setProduct] = useState([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchData = async () => {
    const skip = pageSize * (currentPage - 1);
    let url = "";

    if (inputValue === "") {
      url = `https://dummyjson.com/products?limit=${pageSize}&skip=${skip}`;
    } else {
      url = `https://dummyjson.com/products/search?q=${inputValue}`;
    }

    const response = await fetch(url);
    const data = await response.json();
    setProduct(data.products);
    setTotal(data.total);
  };

  const myArray = Array.from(
    { length: Math.ceil(total / pageSize) },
    (_, i) => i + 1
  );

  useEffect(() => {
    fetchData();
  }, [currentPage, inputValue]);

  return (
    <div>
      <Input
        placeholder="search"
        onChange={(e) => setInputValue(e.target.value)}
      />
      <div className="flex flex-wrap gap-8 w-[1800px] justify-center ml-70">
        {product?.map((el, index) => {
          return (
            <div
              key={index}
              className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border  transition-all hover:shadow-lg w-100"
            >
              <img src={el.images[0]} />
              <div className="text-center font-bold">{el.title}</div>
              <div>{el.category}</div>
              <div>{el.price}</div>
              <Button
                variant="outline"
                className="w-25"
                onClick={() => router.push(`/${el.id}`)}
              >
                View Details
              </Button>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center gap-5 mt-5">
        {myArray.map((el) => {
          return (
            <Button key={el} onClick={() => setCurrentPage(el)}>
              {el}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default Page;
