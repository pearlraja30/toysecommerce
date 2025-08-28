import React from "react";
import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const ageCategories = [
  {
    title: "0 - 2 Years",
    description: "Explore safe and stimulating toys for babies aged 0-2 years.",
    image: "/images/age-0-2.jpg",
  },
  {
    title: "2 - 4 Years",
    description: "Your toddler is ready to explore, build, and learn new skills.",
    image: "/images/age-2-4.jpg",
  },
  {
    title: "4 - 6 Years",
    description: "Fun learning and creativity for growing minds with engaging toys.",
    image: "/images/age-4-6.jpg",
  },
  {
    title: "6+ Years",
    description: "Advanced toys for curious and active kids who love challenges.",
    image: "/images/age-6.jpg",
  },
];

const AgeCategories: React.FC = () => {
  return (
    <Box
      sx={{
        mt: 8,
        px: 4,
        "& .swiper-button-next, & .swiper-button-prev": {
          color: "#1976d2",
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.95)",
          boxShadow: "0 2px 10px rgba(0,0,0,.15)",
          "&::after": { fontSize: "16px", fontWeight: 700 },
        },
        "& .swiper": { overflow: "visible" },
      }}
    >
      {/* Section Title */}
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: "1.75rem", md: "2.25rem" },
          fontWeight: 400,
          mb: 4,
          textAlign: "left",
          color: "#1f2937",
        }}
      >
        Shop by AGE
      </Typography>
      
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        slidesPerView={1.2}
        loop={false}
        speed={500}
        grabCursor
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 2.5,
          },
          1024: {
            slidesPerView: 3,
          },
          1280: {
            slidesPerView: 4,
          },
        }}
        style={{ paddingBottom: 16 }}
      >
        {ageCategories.map((age, idx) => (
          <SwiperSlide key={idx}>
            <Card
              sx={{
                height: { xs: "500px", sm: "550px", md: "600px" }, // Fixed height for the entire card
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                overflow: "hidden",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                backgroundColor: "#fff",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 8px 15px rgba(0,0,0,0.12)",
                },
                position: "relative", // Make card a positioning context
              }}
            >
              {/* Image Container with absolute positioning */}
              <Box
                sx={{
                  width: "100%",
                  height: { xs: "350px", sm: "400px", md: "450px" }, // Fixed height for image
                  overflow: "hidden",
                  position: "absolute", // Absolute positioning
                  top: 0,
                  left: 0,
                  zIndex: 1, // Ensure image is above background
                }}
              >
                <CardMedia
                  component="img"
                  image={age.image || "/images/placeholder.jpg"}
                  alt={age.title}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                    "&:hover": {
                      transform: "scale(1.05)",
                    },
                  }}
                />
              </Box>
              
              {/* Title & Description with absolute positioning at the bottom */}
              <CardContent 
                sx={{ 
                  textAlign: "left", 
                  p: 2,
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  backgroundColor: "rgba(255, 255, 255, 0.9)", // Semi-transparent background
                  zIndex: 2, // Ensure content is above image
                  backdropFilter: "blur(5px)", // Optional: adds a blur effect to the background
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, mb: 1, color: "#1f2937" }}
                >
                  {age.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#4b5563", lineHeight: 1.6 }}
                >
                  {age.description}
                </Typography>
              </CardContent>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default AgeCategories;