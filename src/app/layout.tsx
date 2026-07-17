// import type { Metadata } from "next";
// import "./globals.css";

// import Navbar from "./components/nav/Navbar";
// import Footer from "./components/footer/Footer";

// export const metadata: Metadata = {
//   title: "ShopEasy",
//   description: "Next.js E-Commerce App",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body className="bg-gray-100">
//         <Navbar />

//         <main>{children}</main>

//         <Footer />
//       </body>
//     </html>
//   );
// }

// import type { Metadata } from "next";
// import "./globals.css";

// import Navbar from "./components/nav/Navbar";
// import Footer from "./components/footer/Footer";

// import { CartProvider } from "./context/CartContext";

// export const metadata: Metadata = {
//   title: "mystore",
//   description: "Next.js E-Commerce App",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body>
//         <CartProvider>
//           <Navbar />

//           <main>{children}</main>

//           <Footer />
//         </CartProvider>
//       </body>
//     </html>
//   );
// }

import type { Metadata } from "next";

import "./globals.css";


import Navbar from "./components/nav/Navbar";
import Footer from "./components/footer/Footer";
import Providers from "./components/provider/Providers";



export const metadata: Metadata = {

  title: "mystore",

  description: "Next.js E-Commerce App",

};



export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {


  return (

    <html lang="en">


      <body>


        <Providers>


          <Navbar />


          <main>

            {children}

          </main>


          <Footer />


        </Providers>


      </body>


    </html>

  );


}