// "use client";

// import { motion } from "framer-motion";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { useRef } from "react";
// import { PropertyCard } from "./PropertyCard";

// const properties = [
//   {
//     title: "Signature Sarvam at DXP Estate",
//     location: "Sector 37D, Dwarka Expressway",
//     price: "₹2.9 Cr",
//     landArea: "13.56 Acres",
//     possession: "Nov 2032",
//     paymentPlan: [20, 30, 50],
//     imageUrl:
//       "https://100acress-media-bucket.s3.ap-south-1.amazonaws.com/thumbnails/1760767763798-banner.webp",
//   },
//   {
//     title: "M3M Elie Saab at SCDA",
//     location: "Sector 111, Dwarka Expressway",
//     price: "₹14.6 Cr",
//     landArea: "15.99 Acres",
//     possession: "Jan 2032",
//     paymentPlan: [25, 25, 25, 25],
//     imageUrl:
//       "https://100acress-media-bucket.s3.ap-south-1.amazonaws.com/thumbnails/1761736939709-banner.webp",
//   },
//   {
//     title: "BPTP DownTown 66",
//     location: "Sector 66, Golf Course Extn Road",
//     price: "₹6.5 Cr",
//     landArea: "4.25 Acres",
//     possession: "Sep 2032",
//     paymentPlan: [30, 30, 40],
//     imageUrl:
//       "https://100acress-media-bucket.s3.ap-south-1.amazonaws.com/thumbnails/1759123018502-thumb.webp",
//   },
//   {
//     title: "Oberoi Three Sixty North",
//     location: "Sector 58, Golf Course Extn Road",
//     price: "₹23.1 Cr",
//     landArea: "15 Acres",
//     possession: "Feb 2032",
//     imageUrl:
//       "https://100acress-media-bucket.s3.ap-south-1.amazonaws.com/thumbnails/1740914919256-100acre/project/lyineq6pn9onfy6efs4v",
//   },
// ];

// export default function RecommendedSection() {
//   const scrollRef = useRef(null);

//   const scroll = (dir) => {
//     if (!scrollRef.current) return;

//     const amount = 360;

//     scrollRef.current.scrollBy({
//       left: dir === "left" ? -amount : amount,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <section className="py-16">
//       <div className="mx-auto max-w-7xl px-6">

//         {/* Header */}
//         <div className="mb-2 flex flex-col items-center text-center">

//           <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
//             <span className="text-primary">100acress</span>{" "}
//             <span className="text-card-foreground">Recommended</span>
//           </h2>

//           <div className="mt-3 h-1 w-16 rounded-full bg-destructive" />

//           <p className="mt-4 max-w-lg text-sm text-muted-foreground">
//             Discover premium properties handpicked for luxury living and exceptional investment returns
//           </p>

//         </div>

//         {/* Mobile swipe hint */}
//         <p className="mb-4 text-center text-xs text-muted-foreground md:hidden">
//           Swipe to explore →
//         </p>

//         <div className="relative">

//           {/* Left arrow */}
//           <button
//             onClick={() => scroll("left")}
//             className="absolute -left-4 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full bg-card shadow-lg h-10 w-10 md:flex hover:bg-secondary transition-colors"
//           >
//             <ChevronLeft className="h-5 w-5 text-card-foreground" />
//           </button>

//           {/* Right arrow */}
//           <button
//             onClick={() => scroll("right")}
//             className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full bg-card shadow-lg h-10 w-10 md:flex hover:bg-secondary transition-colors"
//           >
//             <ChevronRight className="h-5 w-5 text-card-foreground" />
//           </button>

//           <motion.div
//             ref={scrollRef}
//             className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
//             style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//             initial="hidden"
//             whileInView="show"
//             viewport={{ once: true }}
//             variants={{
//               hidden: { opacity: 0 },
//               show: {
//                 opacity: 1,
//                 transition: { staggerChildren: 0.08 },
//               },
//             }}
//           >
//             {properties.map((prop, i) => (

//               <motion.div
//                 key={i}
//                 variants={{
//                   hidden: { opacity: 0, y: 16 },
//                   show: { opacity: 1, y: 0 },
//                 }}
//                 className="flex-shrink-0"
//               >
//                 <PropertyCard {...prop} />
//               </motion.div>

//             ))}
//           </motion.div>

//         </div>

//       </div>
//     </section>
//   );
// }