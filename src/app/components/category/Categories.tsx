


import Link from "next/link";
import Image from "next/image";


const categories = [
  {
    name: "Electronics",
    image: "/images/electronics.jpg",
    link: "electronics",
  },

  {
    name: "Jewellery",
    image: "/images/jewellery.jpg",
    link: "jewelery",
  },

  {
    name: "Men's Fashion",
    image: "/images/Men's Fashion.jpg",
    link: "men's clothing",
  },

  {
    name: "Women's Fashion",
    image: "/images/Women's Fashion.jpg",
    link: "women's clothing",
  },
];


export default function Categories() {

  return (

    <section className="max-w-7xl mx-auto px-6 py-14">


      <div className="flex justify-between items-center mb-8">

        <h2 className="text-3xl font-bold text-mist-600">
          Shop By Category
        </h2>


        <Link
          href="/products"
          className="text-yellow-600 font-semibold"
        >
          View All
        </Link>

      </div>



      <div className="
      grid 
      grid-cols-2
      md:grid-cols-4
      gap-6
      ">


        {
          categories.map((category)=>(


            <Link
              key={category.name}
              href={`/products?category=${category.link}`}
            >


              <div
                className="
                bg-white
                rounded-xl
                shadow
                overflow-hidden
                hover:shadow-xl
                transition
                "
              >


                {/* Image */}

                <div className="
                h-40
                bg-gray-100
                flex
                items-center
                justify-center
                ">


                  <Image

                    src={category.image}

                    alt={category.name}

                    width={150}

                    height={150}

                    className="
                    object-contain
                    "

                  />


                </div>




                {/* Content */}

                <div className="
                p-5
                text-center
                ">


                  <h3 className="
                  text-xl
                  font-bold
                  ">
                    {category.name}
                  </h3>


                  <p className="
                  text-gray-500
                  mt-2
                  ">
                    Explore Collection
                  </p>


                </div>



              </div>


            </Link>


          ))
        }


      </div>


    </section>

  );
}