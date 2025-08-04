import React from "react";
import Layout from "./../components/Layout/Layout";
import { Box, Typography } from "@mui/material";

const About = () => {
  return (
    <Layout>
      <Box
        sx={{
          my: 15,
          textAlign: "center",
          p: 2,
          "& h4": {
            fontWeight: "bold",
            my: 2,
            fontSize: "2rem",
          },
          "& p": {
            textAlign: "justify",
          },
          "@media (max-width:600px)": {
            mt: 0,
            "& h4 ": {
              fontSize: "1.5rem",
            },
          },
        }}
      >
        <Typography variant="h4">Welcome To My Resturant</Typography>
       <p>
  Welcome to our restaurant, where taste, hygiene, and hospitality come together to create a truly memorable dining experience. From delicious North Indian thalis to crispy South Indian dosas, every dish is prepared with fresh, high-quality ingredients that bring out authentic flavors in every bite. Whether you're stopping by for a quick snack or a full family meal, our calm and inviting atmosphere, friendly staff, and prompt service ensure you feel right at home. We believe great food served with warmth is the true essence of hospitality. Visit us once, and we promise you'll want to return again and again for the delightful experience that awaits.
</p>

        <br />
        <p>
          At our restaurant, we take pride in delivering an unforgettable dining experience that blends rich flavors, comforting ambiance, and exceptional service. Our chefs craft every meal with passion, using only the freshest ingredients to bring traditional and modern dishes to life. Whether you're craving classic Indian curries, sizzling starters, or light refreshments, our menu has something for every taste. With a warm and welcoming environment, attentive staff, and a focus on quality, we strive to make every visit special. Join us for lunch, dinner, or just a relaxing cup of tea—we’re here to make you feel at home, one delicious plate at a time.
        </p>
      </Box>
    </Layout>
  );
};

export default About;
