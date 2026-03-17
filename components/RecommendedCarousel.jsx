// "use client";

// import React, { useState, useRef } from "react";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Navigation } from "swiper/modules";

// import PropertyCard from "./PropertyCard";

// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/navigation";

// export default function RecommendedCarousel({ spotlight }) {

//   const [hoveredCard, setHoveredCard] = useState(null);
//   const swiperRef = useRef(null);

//   return (
//     <div className="carousel-container">

//       <Swiper
//         ref={swiperRef}
//         modules={[Pagination, Navigation]}
//         slidesPerView={1}
//         spaceBetween={15}
//         pagination={{ clickable: true }}
//         breakpoints={{
//           640: { slidesPerView: 2 },
//           768: { slidesPerView: 3 },
//           1024: { slidesPerView: 4 }
//         }}
//       >

//         {spotlight.map((project, index) => (

//           <SwiperSlide key={project._id || index}>

//             <PropertyCard
//               project={project}
//               isHovered={hoveredCard === project._id}
//               onHover={() => setHoveredCard(project._id)}
//               onLeave={() => setHoveredCard(null)}
//             />

//           </SwiperSlide>

//         ))}

//       </Swiper>

//     </div>
//   );
// }