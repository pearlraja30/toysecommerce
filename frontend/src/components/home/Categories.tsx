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
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        slidesPerView={2}
        loop={false}
        speed={500}
        grabCursor
        style={{ paddingBottom: 16 }}
      >
        {ageCategories.map((age, idx) => (
          <SwiperSlide key={idx}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                overflow: "hidden",
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                backgroundColor: "#fff",
              }}
            >
              {/* Responsive Image */}
              <Box
                sx={{
                  width: "100%",
                  aspectRatio: "16 / 9", // keeps proper ratio
                  overflow: "hidden",
                }}
              >
                <CardMedia
                  component="img"
                  image={age.image || "/images/placeholder.jpg"}
                  alt={age.title}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover", // fills the box fully without stretching
                  }}
                />
              </Box>

              {/* Title & Description */}
              <CardContent sx={{ textAlign: "left" }}>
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
