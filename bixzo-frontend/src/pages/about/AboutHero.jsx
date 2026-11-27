"use client";

import { Box, Typography } from "@mui/material";

const AboutHero = () => {
    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                height: {
                    xs: "230px",
                    sm: "260px",
                    md: "310px",
                    lg: "350px",
                },
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                backgroundImage: "url('/Frame 589.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",

               
            }}
        >
            {/* HERO CONTENT */}
            <Box
                sx={{
                    position: "relative",
                    zIndex: 2,
                    width: "100%",

                    px: {
                        xs: "18px !important",
                        sm: "30px !important",
                        md: "40px !important",
                    },
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    mt: { xs: "62px !important", md: "72px !important" }
                }}
            >

                <Typography
                    component="h1"
                    sx={{
                        fontFamily: "Alga, serif",
                        fontSize: {
                            xs: "26px",
                            sm: "36px",
                            md: "44px",
                            lg: "50px",
                        },
                        fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                        fontStyle: "normal",
                        color: "#FFFFFF",
                        lineHeight: {
                            xs: "110%",
                            md: "105%",
                        },
                        letterSpacing: "0%",
                        textTransform: "uppercase",
                        maxWidth: {
                            xs: "100%",
                            md: "700px",
                        },
                    }}
                >
                    THOUGHTFULLY PACKED.
                    <br />
                    MADE TO DELIGHT.
                </Typography>


                <Typography
                    sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: {
                            xs: "13px",
                            sm: "14px",
                            md: "15px",
                            lg: "15.5px",
                        },
                        fontWeight: 300,
                        fontStyle: "normal",
                        color: "#F5DDE0",
                        lineHeight: {
                            xs: "120%",
                            md: "100%",
                        },
                        letterSpacing: "0%",
                        maxWidth: {
                            xs: "100%",
                            md: "650px",
                        },
                        mt: {
                            xs: "10px !important",
                            md: "16px !important",
                        },
                    }}
                >
                    BIXZO brings together good food, thoughtful curation and
                    beautiful presentation to create boxes made for every occasion.
                </Typography>
            </Box>
        </Box>
    );
};

export default AboutHero;