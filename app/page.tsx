
// // Gurugram
// // Delhi
// // Noida
// // Goa
// // Ayodhya
// // Mumbai
// // Panipat
// // Panchkula
// // Kasauli
// // Sonipat
// // Karnal
// // Pune





// "use client";

// import React, { useState,useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";

// import NavbarSearchBar from "@/components/NavbarSearchBar";
// import DynamicHeroBanner from "@/components/DynamicHeroBanner";
// import SearchBar from "@/components/SearchBar";
// import SmallBannerSection from "@/components/Smallbanner"; // ✅ FIXED NAME

// export default function Home() {
//   const [open, setOpen] = useState(false);
//   const [type, setType] = useState("buy");
//   const [projects,setprojects] = useState([]);
//   useEffect(()=>{
//     const fetchData = async ()=>{
//       const res = await fetch("https://www.100acress.com/api/project/spotlight");
//       const data = await res.json();
//       setprojects(data.data);
//     };
//     fetchData();
//   },[])

//   const cities = [
//     { name: "Gurgaon", path: "/city/gurgaon" },
//     { name: "Delhi", path: "/city/delhi" },
//     { name: "Noida", path: "/city/noida" },
//     { name: "Mumbai", path: "/city/mumbai" },
//     { name: "Goa", path: "city/goa" },
//     { name: "Ayodhya", path: "city/ayodhya" },
//     { name: "panipat", path: "/city/panipat" },
//     { name: "panchkula", path: "city/panchkula" },
//     { name: "kasauli", path: "city/kasauli" },
//   ];

//   return (
//     <>
//       <div>
//         {/* Navbar */}
//         <div className="flex items-center justify-between px-6 py-4 bg-red-500 relative">
//           {/* Logo */}
//           <Image
//             src="/logowhite.webp"
//             alt="Logo"
//             width={160}
//             height={60}
//             priority
//           />

//           {/* City + Search */}
//           <div className="flex items-center space-x-4">
//             <div className="relative">
//               <button
//                 onClick={() => setOpen(!open)}
//                 className="bg-red-500 text-white px-5 py-2 rounded font-semibold"
//               >
//                 City ▾
//               </button>

//               {open && (
//                 <div className="absolute mt-2 w-40 bg-white shadow-lg rounded z-10">
//                   {cities.map((city) => {
//                     const slug = city.name
//                       .toLowerCase()
//                       .replace(/\s+/g, "-");

//                     return (
//                       <Link
//                         key={city.name}
//                         href={`https://www.100acress.com/projects-in-${slug}/`}
//                         className="block px-4 py-2 hover:bg-gray-100"
//                       >
//                         🏙 {city.name}
//                       </Link>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>

//             <NavbarSearchBar />
//           </div>

//           {/* Login */}
//           <div className="flex">
//             <button className="bg-red-500 text-white px-4 py-2 font-semibold flex items-center gap-2 rounded-full hover:bg-red-600 transition">
//               <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
//                 <path
//                   d="M12 12c2.485 0 4.5-2.015 4.5-4.5S14.485 3 12 3 7.5 5.015 7.5 7.5 9.515 12 12 12Z"
//                   stroke="currentColor"
//                   strokeWidth="1.6"
//                 />
//                 <path
//                   d="M4 20.25c1.9-3.3 5.2-4.75 8-4.75s6.1 1.45 8 4.75"
//                   stroke="currentColor"
//                   strokeWidth="1.6"
//                 />
//               </svg>
//               Login
//             </button>
//           </div>
//         </div>

//         {/* Hero */}
//         <DynamicHeroBanner />

//         {/* Search */}
//         <div className="flex justify-center -mt-12 relative z-10">
//           <SearchBar />
//         </div>

//         {/* Small Banner */}
//         <div className="mt-20 pl-60 pr-60 relative z-10">
//           <SmallBannerSection />

//           {/* Heading */}
//           <div className="flex flex-col items-center justify-center text-center mb-4 px-4 pt-0">
//             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-tight mb-3">
//               <span className="text-red-600">100acress</span> Recommended
//             </h2>

//             <div className="h-1.5 w-32 bg-gradient-to-r from-red-500 to-red-600 rounded-full"></div>
//              <p className="hidden sm:block text-gray-600 text-base max-w-2xl mx-auto">
//           Discover premium properties handpicked for luxury living and exceptional investment returns
//         </p>
//           </div>
//           {/* // its data shaow from api */}
//           <div>
            
//             {projects.map((item, index) => (
//   <div
//     key={index}
//     className="flex items-center justify-between text-left mb-4 mt-6 border-b pb-4"
//   >
//     <div>
//       <h2 className="text-lg font-semibold">
//         {item.projectName}
//       </h2>

//       <p className="text-sm text-gray-600">
//         {item.projectAddress}
//       </p>

//       <p className="text-sm">
//         Land Area: {item.totalLandArea} Acres
//       </p>

//       <p className="text-sm">
//         Possession: {new Date(item.possessionDate).getFullYear()}
//       </p>

//       <p className="text-sm">
//         Payment Plan: {item.paymentPlan}
//       </p>

//       <p className="text-sm font-medium text-green-600">
//         Starting From ₹ {item.minPrice} Cr
//       </p>
//     </div>
//   </div>
// ))}

















        

//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
// this is new code for page.tsx
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import NavbarSearchBar from "@/components/NavbarSearchBar";
import DynamicHeroBanner from "@/components/DynamicHeroBanner";
import SearchBar from "@/components/SearchBar";
import SmallBannerSection from "@/components/Smallbanner";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("buy");
  const [projects, setprojects] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://www.100acress.com/api/project/spotlight"
        );
        const data = await res.json();

        // ✅ important line
        setprojects(data?.data || []);
      } catch (error) {
        console.log("API Error:", error);
      }
    };

    fetchData();
  }, []);

  const cities = [
    { name: "Gurgaon", path: "/city/gurgaon" },
    { name: "Delhi", path: "/city/delhi" },
    { name: "Noida", path: "/city/noida" },
    { name: "Mumbai", path: "/city/mumbai" },
    { name: "Goa", path: "city/goa" },
    { name: "Ayodhya", path: "city/ayodhya" },
    { name: "panipat", path: "/city/panipat" },
    { name: "panchkula", path: "city/panchkula" },
    { name: "kasauli", path: "city/kasauli" },
  ];

  return (
    <>
      <div>
        {/* Navbar */}
        <div className="flex items-center justify-between px-6 py-4 bg-red-500 relative">
          <Image
            src="/logowhite.webp"
            alt="Logo"
            width={160}
            height={60}
            priority
          />

          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="bg-red-500 text-white px-5 py-2 rounded font-semibold"
              >
                City ▾
              </button>

              {open && (
                <div className="absolute mt-2 w-40 bg-white shadow-lg rounded z-10">
                  {cities.map((city) => {
                    const slug = city.name
                      .toLowerCase()
                      .replace(/\s+/g, "-");

                    return (
                      <Link
                        key={city.name}
                        href={`https://www.100acress.com/projects-in-${slug}/`}
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        🏙 {city.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <NavbarSearchBar />
          </div>

          <div className="flex">
            <button className="bg-red-500 text-white px-4 py-2 font-semibold flex items-center gap-2 rounded-full hover:bg-red-600 transition">
              Login
            </button>
          </div>
        </div>

        {/* Hero */}
        <DynamicHeroBanner />

        {/* Search */}
        <div className="flex justify-center -mt-12 relative z-10">
          <SearchBar />
        </div>

        {/* Small Banner */}
        <div className="mt-20 pl-60 pr-60 relative z-10">
          <SmallBannerSection />

          {/* Heading */}
          <div className="flex flex-col items-center justify-center text-center mb-4 px-4 pt-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-tight mb-3">
              <span className="text-red-600">100acress</span> Recommended
            </h2>

            <div className="h-1.5 w-32 bg-gradient-to-r from-red-500 to-red-600 rounded-full"></div>

            <p className="hidden sm:block text-gray-600 text-base max-w-2xl mx-auto">
              Discover premium properties handpicked for luxury living and exceptional investment returns
            </p>
          </div>

          {/* ✅ API DATA */}
          <div>
            {projects?.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between text-left mb-4 mt-6 border-b pb-4"
              >
                <div>
                  {/* ✅ IMAGE FROM API */}
                  {item?.thumbnailImage?.url && (
                    <img
                      src={item.thumbnailImage.url}
                      alt={item.projectName}
                      className="w-40 h-24 object-cover mb-2 rounded"
                    />
                  )}

                  <h2 className="text-lg font-semibold">
                    {item?.projectName}
                  </h2>

                  <p className="text-sm text-gray-600">
                    {item?.projectAddress}
                  </p>

                  <p className="text-sm">
                    Land Area: {item?.totalLandArea} Acres
                  </p>

                  <p className="text-sm">
                    Possession:{" "}
                    {item?.possessionDate
                      ? new Date(item.possessionDate).getFullYear()
                      : "N/A"}
                  </p>

                  <p className="text-sm">
                    Payment Plan: {item?.paymentPlan || "N/A"}
                  </p>

                  <p className="text-sm font-medium text-green-600">
                    Starting From ₹ {item?.minPrice} Cr
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
