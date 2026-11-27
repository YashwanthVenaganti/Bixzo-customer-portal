
"use client";

import { Box, Grid, Typography } from "@mui/material";

const differenceItems = [
    {
        title: "CURATED WITH CARE",
        description: "Thoughtfully selected snacks, made for every kind of moment.",
        icon: "/curated.svg",
        dark: true,
        size: 7,
    },
    {
        title: "MADE FOR EVERY OCCASION",
        description: "From everyday snacking to celebrations, gifting and events.",
        icon: "/occasion.svg",
        dark: false,
        size: 5,
    },
    {
        title: "PACKED TO IMPRESS",
        description: "Beautifully presented, right down to the last detail.",
        icon: "/packed.svg",
        dark: false,
        size: 7,
    },
    {
        title: "EASY TO CUSTOMIZE",
        description: "Create your own combination with MIXZO.",
        icon: "/customize.svg",
        dark: true,
        size: 5,
    },
];

const BixzoDifference = () => {
    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                overflow: "hidden",
                backgroundColor: "#FFF7F8",
                backgroundImage: "url('/Frame 592.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                display: "flex",
                justifyContent: "center",
            }}
        >
            {/* BACKGROUND OVERLAY */}
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "rgba(255, 247, 248, 0.30)",
                    zIndex: 0,
                }}
            />

            {/* MAIN CONTENT */}
            <Box
                sx={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    maxWidth: "1150px",
                    mx: "auto",
                    px: {
                        xs: "16px !important",
                        sm: "25px !important",
                        md: "15px !important",
                    },
                    py: {
                        xs: "35px !important",
                        sm: "40px !important",
                        md: "30px !important",
                    },
                    mt:{xs:"10px !important",md:"50px !important"}
                }}
            >
                {/* SECTION HEADING */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        mb: {
                            xs: "25px !important",
                            sm: "30px !important",
                            md: "26px !important",
                        },
                    }}
                >
                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "Alga, serif",
                            fontSize: {
                                xs: "26px",
                                sm: "34px",
                                md: "40px",
                                lg: "44px",
                            },
                            fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                            color: "#000000",
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textAlign: "center",
                            textTransform: "uppercase",
                        }}
                    >
                        THE BIXZO DIFFERENCE
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: {
                                xs: "12.5px",
                                sm: "13.5px",
                                md: "14px",
                            },
                            fontWeight: 300,
                            color: "#000000",
                            lineHeight: {
                                xs: "120%",
                                md: "100%",
                            },
                            letterSpacing: "0%",
                            textAlign: "center",
                            maxWidth: {
                                xs: "100%",
                                md: "480px",
                            },
                            mx: "auto",
                            mt: "15px !important",
                            mb: "30px !important"
                        }}
                    >
                        Discover what sets BIXZO apart with quality, convenience,
                        and a commitment to making every food experience better.
                    </Typography>
                </Box>

                {/* DIFFERENCE CARDS */}
                <Grid container spacing={1.5}>
                    {differenceItems.map((item) => (
                        <Grid
                            key={item.title}
                            size={{
                                xs: 12,
                                sm: item.size,
                                md: item.size,
                            }}
                        >
                            <Box
                                sx={{
                                    width: "100%",
                                    height: "150px",
                                    boxSizing: "border-box",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: {
                                        xs: "16px",
                                        sm: "18px",
                                        md: "20px",
                                    },
                                    px: {
                                        xs: "18px !important",
                                        sm: "20px !important",
                                        md: "24px !important",
                                    },
                                    borderRadius: "11px",
                                    border: "0.5px solid transparent",
                                    backgroundImage: item.dark
                                        ? "linear-gradient(#550011, #550011), linear-gradient(90deg, #FFFFFF 0%, #B30024 100%)"
                                        : "linear-gradient(#FFFFFF, #FFFFFF), linear-gradient(90deg, #FFFFFF 0%, #B30024 100%)",
                                    backgroundOrigin: "border-box",
                                    backgroundClip: "padding-box, border-box",
                                    transition: "transform 0.3s ease",

                                    "&:hover": {
                                        transform: "translateY(-3px)",
                                    },
                                }}
                            >
                                {/* SVG IMAGE */}
                                <Box
                                    component="img"
                                    src={item.icon}
                                    alt={item.title}
                                    sx={{
                                        width: "80px",
                                        height: "80px",
                                        minWidth: "80px",
                                        objectFit: "contain",
                                    }}
                                />

                                {/* CARD TEXT */}
                                <Box
                                    sx={{
                                        minWidth: 0,
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontFamily: "Alga, serif",
                                            fontSize: {
                                                xs: "15px",
                                                sm: "16.5px",
                                                md: "18px",
                                            },
                                            fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                                            color: item.dark ? "#FFFFFF" : "#241719",
                                            lineHeight: "100%",
                                            letterSpacing: "0%",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        {item.title}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily: "Montserrat, sans-serif",
                                            fontSize: {
                                                xs: "12px",
                                                sm: "13px",
                                                md: "13.5px",
                                            },
                                            fontWeight: 300,
                                            color: item.dark ? "#E9C7CD" : "#777070",
                                            lineHeight: {
                                                xs: "120%",
                                                md: "100%",
                                            },
                                            letterSpacing: "0%",
                                            mt: "7px !important",
                                            
                                        }}
                                    >
                                        {item.description}
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Box>
    );
};

export default BixzoDifference;
