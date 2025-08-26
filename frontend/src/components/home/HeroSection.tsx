import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Box, Typography } from "@mui/material";

const slides = [
  {
    image: "/images/banner1.jpg",
    title: "Explore Our New Toys",
    subtitle: "Educational & Fun for Kids"
  },
  {
    image: "/images/banner2.jpg",
    title: "Top Deals on Puzzle Sets",
    subtitle: "Boost Creativity & Logic"
  },
  {
    image: "/images/banner3.jpg",
    title: "Shop Action Figures",
    subtitle: "Your Kids Will Love Them!"
  }
];

const HeroSection: React.FC = () => {
  return (
    <Box sx={{ width: "100%", height: { xs: "300px", md: "500px" } }}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        style={{ width: "100%", height: "100%" }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <Box
              sx={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: "#fff",
                textAlign: "center",
                px: 2,
                backgroundColor: "rgba(0,0,0,0.4)",
                backgroundBlendMode: "darken"
              }}
            >
              <Typography variant="h3" sx={{ fontWeight: "bold", mb: 2 }}>
                {slide.title}
              </Typography>
              <Typography variant="h6">{slide.subtitle}</Typography>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default HeroSection;
