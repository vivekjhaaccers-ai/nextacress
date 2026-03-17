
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







"use client";
import { Suspense } from "react"
import PropertyTabs from "@/components/PropertyTabs"
import PropertyList from "@/components/PropertyList"
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import NavbarSearchBar from "@/components/NavbarSearchBar";
import DynamicHeroBanner from "@/components/DynamicHeroBanner";
import SearchBar from "@/components/SearchBar";
// import SmallBannerSection from "@components/Smallbanner"
import SmallBannerSection from "@/components/Smallbanner";
// import ModernRecommendedSection from "../components/ModernRecommendedSection";
// import RecommendedSection from "@/components/RecommendedSection";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [type,setType] = React.useState("buy")

  const cities = [
    { name: "Gurgaon", path: "/city/gurgaon" },
    { name: "Delhi", path: "/city/delhi" },
    { name: "Noida", path: "/city/noida" },
    { name: "Mumbai", path: "/city/mumbai" },
    {name: "Goa", path:"city/goa"},
    {name:"Ayodhya", path:"city/ayodhya"},
    {name:"panipat",path:"/city/panipat"},
    {name:"panchkula",path:"city/panchkula"},
    {name:"ksauli",path:"city/kasauli"}
  ];

  return (
    <>
    {console.log("ModernRecommendedSection mounted")}
      {/* Navbar */}
      <div className="flex items-center justify-between px-6 py-4 bg-red-500 relative">
        {/* Left Logo */}
        <Image
          src="/logowhite.webp"
          alt="Logo"
          width={160}
          height={60}
          priority
        />

        {/* Center: City Dropdown and Search Bar */}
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
                  const slug = city.name.toLowerCase().replace(/\s+/g, "-");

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

        {/* Right Login Button */}
        <div className="flex flex-row justify-evenly">
          <button className="bg-red-500 text-white px-4 py-2 font-semibold flex items-center gap-2 rounded-full hover:bg-red-600 transition">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M12 12c2.485 0 4.5-2.015 4.5-4.5S14.485 3 12 3 7.5 5.015 7.5 7.5 9.515 12 12 12Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M4 20.25c1.9-3.3 5.2-4.75 8-4.75s6.1 1.45 8 4.75"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            Login
          </button>
        </div>
      </div>

      {/* Dynamic hero banner below navbar */}
      <DynamicHeroBanner />
      {/* Search bar below slider */}
      {/* <div className="flex justify-center mt-2 px-4">
         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full flex justify-center">
        <SearchBar />
      </div>
      </div> */}
       <div className="flex justify-center -mt-12 relative z-10">
        <SearchBar />
      </div>
      {/*Small banner section below search bar */}
      <div className=" mt-20 pl-60 pr-60 relative z-10
      ">
          <SmallBannerSection/>

      </div>
      {/* <ModernRecommendedSection /> */}
       {/* <RecommendedSection /> */}
      

    </>
  );
}
