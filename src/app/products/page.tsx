// // import { useState } from "react";
// // import ProductCard from "../components/productcard/ProductCard";
// // import { getProducts } from "../services/productService";

// // interface ProductsPageProps {
// //   searchParams: Promise<{
// //     search?: string;
// //   }>;
// // }

// // export default async function ProductsPage({
// //   searchParams,
// // }: ProductsPageProps) {
// //   const products = await getProducts();

// //   const { search = "" } = await searchParams;

// //   const[sort,setSort] = useState("default");

// //   const filteredProducts = products.filter((product) =>
// //     product.title.toLowerCase().includes(search.toLowerCase()),
// //   );

// //   return (
// //     <section className="max-w-7xl mx-auto px-6 py-10">
// //       <h1
// //         className="
// // text-4xl
// // font-bold
// // mb-8
// // "
// //       >
// //         Products
// //       </h1>


      
// //         <select
// //           value={sort}
// //           onChange={(e) => setSort(e.target.value)}
// //           className="sort-select"
// //         >
// //           <option value="default">Sort By</option>
// //           <option value="low">Price : Low → High</option>
// //           <option value="high">Price : High → Low</option>
// //           <option value="rating">Highest Rating</option>
// //         </select>

      

// //       <div
// //         className="
// // grid
// // grid-cols-1
// // sm:grid-cols-2
// // md:grid-cols-3
// // lg:grid-cols-4
// // gap-6
// // "
// //       >
// //         {filteredProducts.map((product) => (
// //           <ProductCard key={product.id} product={product} />
// //         ))}
// //       </div>
// //     </section>
// //   );
// // }


// import Link from "next/link";

// import ProductCard from "../components/productcard/ProductCard";
// import { getProducts } from "../services/productService";


// interface ProductsPageProps {

//   searchParams: Promise<{

//     search?: string;

//     sort?: string;

//   }>;

// }



// export default async function ProductsPage({

//   searchParams,

// }: ProductsPageProps) {



//   const products = await getProducts();



//   const {

//     search = "",

//     sort = "default",

//   } = await searchParams;





//   // Search Filter

//   let filteredProducts = products.filter((product) =>

//     product.title
//       .toLowerCase()
//       .includes(search.toLowerCase())

//   );





//   // Sorting

//   if(sort === "low"){

//     filteredProducts.sort(
//       (a,b)=>a.price-b.price
//     );

//   }


//   else if(sort === "high"){

//     filteredProducts.sort(
//       (a,b)=>b.price-a.price
//     );

//   }


//   else if(sort === "rating"){

//     filteredProducts.sort(
//       (a,b)=>b.rating-a.rating
//     );

//   }






//   return (


//     <section className="max-w-7xl mx-auto px-6 py-10">



//       <div className="flex justify-between items-center mb-8">


//         <h1 className="text-4xl font-bold">

//           Products

//         </h1>



//         {/* Sort Dropdown */}

//         <form>


//           <select

//             name="sort"

//             defaultValue={sort}

//             className="
//             border
//             rounded-lg
//             px-4
//             py-2
//             "

//           >


//             <option value="default">

//               Sort By

//             </option>


//             <option value="low">

//               Price : Low → High

//             </option>


//             <option value="high">

//               Price : High → Low

//             </option>


//             <option value="rating">

//               Highest Rating

//             </option>


//           </select>


//         </form>



//       </div>






//       {
//         filteredProducts.length === 0 && (

//           <h2 className="
//           text-center
//           text-2xl
//           py-20
//           ">

//             No Products Found

//           </h2>

//         )
//       }







//       <div className="
//         grid
//         grid-cols-1
//         sm:grid-cols-2
//         md:grid-cols-3
//         lg:grid-cols-4
//         gap-6
//       ">


//         {
//           filteredProducts.map((product)=>(


//             <ProductCard

//               key={product.id}

//               product={product}

//             />


//           ))
//         }



//       </div>



//     </section>


//   );

// }



// import ProductCard from "../components/productcard/ProductCard";
// import SortSelect from "../components/sort/SortSelect";
// import { getProducts } from "../services/productService";



// interface ProductsPageProps {

//   searchParams: Promise<{

//     search?: string;

//     sort?: string;

//   }>;

// }



// export default async function ProductsPage({

//   searchParams,

// }: ProductsPageProps) {



//   const products = await getProducts();



//   const {

//     search = "",

//     sort = "default",

//   } = await searchParams;





//   let filteredProducts = products.filter((product)=>

//     product.title
//     .toLowerCase()
//     .includes(search.toLowerCase())

//   );





//   // SORTING

//   if(sort === "low"){


//     filteredProducts.sort(

//       (a,b)=>a.price-b.price

//     );


//   }



//   else if(sort === "high"){


//     filteredProducts.sort(

//       (a,b)=>b.price-a.price

//     );


//   }



//   else if(sort === "rating"){


//     filteredProducts.sort(

//       (a,b)=>b.rating-a.rating

//     );


//   }





//   return (

//     <section className="
//       max-w-7xl
//       mx-auto
//       px-6
//       py-10
//     ">



//       <div className="
//       flex
//       justify-between
//       items-center
//       mb-8
//       ">



//         <h1 className="
//         text-4xl
//         font-bold
//         ">

//           Products

//         </h1>



//         <SortSelect />


//       </div>






//       {
//         filteredProducts.length === 0 && (

//           <h2 className="
//           text-center
//           text-2xl
//           py-20
//           ">

//             No Products Found

//           </h2>

//         )
//       }





//       <div className="
//         grid
//         grid-cols-1
//         sm:grid-cols-2
//         md:grid-cols-3
//         lg:grid-cols-4
//         gap-6
//       ">


//         {
//           filteredProducts.map((product)=>(


//             <ProductCard

//               key={product.id}

//               product={product}

//             />


//           ))
//         }


//       </div>



//     </section>

//   );

// }

import ProductCard from "../components/productcard/ProductCard";
import SortSelect from "../components/sort/SortSelect";
import { getProducts } from "../services/productService";


interface ProductsPageProps {

  searchParams: Promise<{

    search?: string;

    sort?: string;

  }>;

}



export default async function ProductsPage({

  searchParams,

}: ProductsPageProps) {


  const products = await getProducts();


  const {

    search = "",

    sort = "default",

  } = await searchParams;



  let filteredProducts = products.filter((product)=>


    product.title
    .toLowerCase()
    .includes(search.toLowerCase())


  );



  if(sort === "low"){

    filteredProducts.sort(
      (a,b)=>a.price-b.price
    );

  }



  if(sort === "high"){

    filteredProducts.sort(
      (a,b)=>b.price-a.price
    );

  }



  if(sort === "rating"){

    filteredProducts.sort(
      (a,b)=>b.rating-a.rating
    );

  }



  return (

    <section className="max-w-7xl mx-auto px-6 py-10">


      <div className="
      flex
      justify-between
      items-center
      mb-8
      ">


        <h1 className="text-4xl font-bold  text-mist-600">
          Products
        </h1>


        <SortSelect />


      </div>



      <div className="
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      gap-6
      ">


        {
          filteredProducts.map((product)=>(

            <ProductCard

              key={product.id}

              product={product}

            />

          ))
        }


      </div>


    </section>

  );

}