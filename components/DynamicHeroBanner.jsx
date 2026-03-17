"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchActiveBanners, setCurrentBanner } from "@/features/banner/bannerSlice";
import Link from "next/link";
import styled from "styled-components";

const DynamicHeroBanner = () => {
  const dispatch = useDispatch();

  const { activeBanners, loading, error } = useSelector(
    (state) => state.banner
  );

  console.log("DynamicHeroBanner activeBanners:", activeBanners);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(1024);

  /* Fetch banners */

  useEffect(() => {
    dispatch(fetchActiveBanners());
  }, [dispatch]);

  /* Window resize */

  useEffect(() => {
    if (typeof window !== "undefined") {
      setWindowWidth(window.innerWidth);

      const onResize = () => setWindowWidth(window.innerWidth);

      window.addEventListener("resize", onResize);

      return () => window.removeEventListener("resize", onResize);
    }
  }, []);

  /* Filter hero banners */

  const heroBanners = activeBanners.filter((banner) => {
    const hasSmallBannerProperties =
      banner.size ||
      banner.position ||
      banner.desktopImage ||
      banner.type === "small" ||
      banner.bannerType === "small";

    const hasHeroBannerStructure =
      banner.image && (banner.image.url || banner.image.cdn_url);

    return hasHeroBannerStructure && !hasSmallBannerProperties;
  });

  /* Set first banner */

  useEffect(() => {
    if (heroBanners.length > 0) {
      dispatch(setCurrentBanner(heroBanners[0]));
    }
  }, [heroBanners, dispatch]);

  /* Auto rotate */

  useEffect(() => {
    if (heroBanners.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % heroBanners.length);
      }, 15000);

      return () => clearInterval(interval);
    }
  }, [heroBanners.length]);

  /* Slider controls */

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % heroBanners.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? heroBanners.length - 1 : prev - 1
    );
  };

  /* Loading */

  if (loading) {
    return (
      <HeroWrapper>
        <div className="hero-strip-loading">
          <div className="spinner"></div>
        </div>
      </HeroWrapper>
    );
  }

  /* Fallback */

  if (error || heroBanners.length === 0) {
    return (
      <HeroWrapper>
        {/* <Link href="/developers/signature-global">
          <div
            className="hero-default"
            style={{
              backgroundImage: `url(${
                windowWidth <= 768
                  ? "/Images/m3m-jacob-noida-mobile.webp"
                  : "/Images/Website-Hero-Image.jpg"
              })`,
            }}
          />
        </Link> */}
      </HeroWrapper>
    );
  }

  return (
    <HeroWrapper>
      <div className="carousel">

        {heroBanners.map((banner, index) => {

          const desktopUrl =
            banner.image?.cdn_url ||
            banner.image?.url ||
            banner.cdn_url;

          const mobileUrl =
            banner.mobileImage?.cdn_url ||
            banner.mobileImage?.url;

          const imageUrl =
            windowWidth <= 768
              ? mobileUrl || desktopUrl
              : desktopUrl;

          const href = banner.slug
            ? `/${banner.slug}`
            : banner.link || "/";

          return (
            <div
              key={banner._id}
              className={`slide ${
                index === currentIndex ? "active" : ""
              }`}
            >
              <Link href={href}>

                <img
                  src={imageUrl}
                  alt={banner.title || "Property banner"}
                  width="1280"
                  height="450"
                />

              </Link>
            </div>
          );
        })}

        {/* Controls */}

        {heroBanners.length > 1 && (
          <>
            <button className="prev" onClick={prevSlide}>
              ❮
            </button>

            <button className="next" onClick={nextSlide}>
              ❯
            </button>
          </>
        )}
      </div>
    </HeroWrapper>
  );
};

export default DynamicHeroBanner;

/* Styled */

const HeroWrapper = styled.div`

.hero-default{
height:450px;
background-size:cover;
background-position:center;
}

.hero-strip-loading{
height:450px;
display:flex;
align-items:center;
justify-content:center;
background:#f3f3f3;
}

.spinner{
width:40px;
height:40px;
border:4px solid #ddd;
border-top:4px solid #3498db;
border-radius:50%;
}

.carousel{
position:relative;
height:450px;
overflow:hidden;
}

.slide{
position:absolute;
width:100%;
height:450px;
opacity:0;
transition:opacity .6s ease;
}

.slide.active{
opacity:1;
}

img{
width:100%;
height:450px;
object-fit:cover;
}

.prev,
.next{
position:absolute;
top:50%;
transform:translateY(-50%);
background:black;
color:white;
border:none;
padding:10px;
cursor:pointer;
}

.prev{left:10px}
.next{right:10px}

`; 