"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";

const Page = () => {
  const params = useParams();
  const id = params.Products;
  const [products, setProducts] = useState([]);
  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/products/id");
    const data = await response.json();
    setProducts(data.products);

    useEffect(() => {
      fetchData();
    }, []);

    return (
      <div>
        <div>
          <div>Home</div>
          <div>Products</div>
        </div>
        <div>
          <div>{products.title}</div>
          <div>{products.price}</div>
          <div>{products.description}</div>
          <div>test</div>
        </div>
      </div>
    );
  };
};
export default Page;
