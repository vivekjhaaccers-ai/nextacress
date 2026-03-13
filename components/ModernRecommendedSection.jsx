"use client";

import React, { useState, useRef } from "react";
import { useSelector } from "react-redux";
import { Skeleton } from "antd";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import {
  MdFavoriteBorder,
  MdFavorite,
  MdBed,
  MdSquareFoot,
  MdVerifiedUser
} from "react-icons/md";

import { FaWhatsapp } from "react-icons/fa";

import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function ModernRecommendedSection() {

  const spotlight = useSelector((store) => store?.project?.spotlight);

  const [hoveredCard, setHoveredCard] = useState(null);
  const swiperRef = useRef(null);

  if (!spotlight || spotlight.length === 0) {
    return (
      <SectionWrapper>
        <div className="container">
          <Skeleton active />
        </div>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper>

      <div className="heading">
        {}
        <h2>
          <span>100acress</span> Recommended
        </h2>
        <p>
          Discover premium properties handpicked for luxury living
        </p>
      </div>

      <div className="carousel-container">

        <Swiper
          ref={swiperRef}
          modules={[Pagination, Navigation]}
          slidesPerView={1}
          spaceBetween={15}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 }
          }}
        >
          

          {spotlight.map((project, index) => (

            <SwiperSlide key={project._id || index}>

              <PropertyCard
                project={project}
                isHovered={hoveredCard === project._id}
                onHover={() => setHoveredCard(project._id)}
                onLeave={() => setHoveredCard(null)}
              />

            </SwiperSlide>

          ))}

        </Swiper>

      </div>
      {console.log("its render again")}

    </SectionWrapper>
  );
}


function PropertyCard({ project, onHover, onLeave }) {

  const [fav, setFav] = useState(false);

  const toggleFav = (e) => {
    e.stopPropagation();
    setFav(!fav);
  };

  const shareWhatsapp = (e) => {
    e.stopPropagation();

    const text = `Check this property ${project?.projectName}`;
    const url = `${window.location.origin}/${project?.project_url}`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`
    );
  };

  return (

    <CardWrapper
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >

      <div className="rera">
        <MdVerifiedUser />
        RERA
      </div>

      <div className="actions">

        <button onClick={toggleFav}>
          {fav ? <MdFavorite /> : <MdFavoriteBorder />}
        </button>

        <button onClick={shareWhatsapp}>
          <FaWhatsapp />
        </button>

      </div>

      <div className="image">

        <Image
          src={project?.thumbnailImage?.url || "/placeholder.jpg"}
          alt={project?.projectName || "property"}
          fill
          sizes="(max-width:768px) 100vw, 25vw"
          className="img"
        />

      </div>

      <div className="overlay">

        <h3>{project?.projectName}</h3>

        <p>{project?.city}</p>

        <div className="info">

          <div>
            <MdSquareFoot />
            <span>{project?.landArea || "5 Acres"}</span>
          </div>

          <div>
            <MdBed />
            <span>{project?.possession || "2027"}</span>
          </div>

        </div>

        <div className="price">
          ₹{project?.price || "2"} Cr
        </div>

        <Link
          href={`/${project?.project_url}`}
          className="viewBtn"
        >
          View Details
        </Link>

      </div>

    </CardWrapper>

  );
}


const SectionWrapper = styled.section`

background:white;
padding:40px 0;

.heading{
text-align:center;
margin-bottom:30px;
}

.heading h2{
font-size:36px;
font-weight:700;
}

.heading span{
color:#dc2626;
}

.heading p{
color:#6b7280;
margin-top:8px;
}

.carousel-container{
width:95%;
margin:auto;
}

`;


const CardWrapper = styled.div`

position:relative;
height:360px;
border-radius:18px;
overflow:hidden;
cursor:pointer;
box-shadow:0 10px 30px rgba(0,0,0,0.08);

.image{
position:relative;
width:100%;
height:100%;
}

.img{
object-fit:cover;
}

.overlay{
position:absolute;
bottom:0;
left:0;
right:0;
padding:20px;
background:linear-gradient(
to top,
rgba(0,0,0,0.9),
rgba(0,0,0,0)
);
color:white;
}

.overlay h3{
font-size:18px;
font-weight:700;
margin-bottom:4px;
}

.overlay p{
font-size:14px;
opacity:0.9;
}

.info{
display:flex;
gap:15px;
margin-top:10px;
font-size:13px;
}

.price{
margin-top:8px;
font-size:20px;
font-weight:700;
color:#ef4444;
}

.viewBtn{
display:inline-block;
margin-top:10px;
background:#dc2626;
padding:6px 14px;
border-radius:6px;
color:white;
font-size:13px;
}

.rera{
position:absolute;
top:10px;
left:10px;
background:white;
padding:4px 10px;
border-radius:20px;
font-size:12px;
display:flex;
align-items:center;
gap:4px;
z-index:10;
}

.actions{
position:absolute;
top:10px;
right:10px;
display:flex;
flex-direction:column;
gap:8px;
z-index:10;
}

.actions button{
width:32px;
height:32px;
border-radius:50%;
border:none;
background:white;
display:flex;
align-items:center;
justify-content:center;
cursor:pointer;
}

`;