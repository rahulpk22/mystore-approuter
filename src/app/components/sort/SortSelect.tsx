"use client";

import { useRouter, useSearchParams } from "next/navigation";


export default function SortSelect() {


  const router = useRouter();

  const searchParams = useSearchParams();


  const currentSort = searchParams.get("sort") || "default";



  function handleSort(
    e: React.ChangeEvent<HTMLSelectElement>
  ) {


    const value = e.target.value;


    if(value === "default"){

      router.push("/products");

    }
    else{

      router.push(`/products?sort=${value}`);

    }


  }



  return (

    <select

      value={currentSort}

      onChange={handleSort}

      className="
      border
      rounded-lg
      bg-black
      text-white
      px-4
      py-2
      "

    >


      <option value="default">
        Sort By
      </option>


      <option value="low">
        Price : Low → High
      </option>


      <option value="high">
        Price : High → Low
      </option>


      <option value="rating">
        Highest Rating
      </option>


    </select>

  );

}