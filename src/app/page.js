"use client"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation";
const Page = () => {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    const response = await fetch(
      "https://dummyjson.com/products?limit=4",
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setProducts(data.products);
  };
  const router = useRouter();
  useEffect(() => {
    fetchData();
  }, []);

  console.log(products)
  return (
    <div>
      <div className="flex flex-col items-center justify-center space-y-4 text-center">

        <div className="text-3xl">Featured Products</div>
        <div>Check out our most popular items that customers love.</div>
      </div>
      <div className="flex gap-8 justify-center mt-50">
        {products.map((el) => {
          return <div data-slot="card" className="bg-card flex flex-col gap-6 rounded-xl border py-6 shadow-sm overflow-hidden transition-all hover:shadow-lg w-100">
            <img src={el.images} />
            <div className="text-center font-bold" >{el.title}</div>
            <div>{el.category}</div>
            <div>{el.price}</div>
            <Button variant="outline" className="w-25 ">View Details</Button>
          </div>
        })}

      </div>
      <Button variant="outline" className="ml-300 mt-40" onClick={() => router.push(`./page`)}>View All Products</Button>
    </div>
  )


}

export default Page; 