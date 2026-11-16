
"use client";

import Link from "next/link";
import {
    Box,
    Button,
    Container,
    Grid,
    Typography,
} from "@mui/material";

import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAlt";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";

const collections = [
    {
        id: 1,
        category: "KIDS",
        title: "Little Smiles",
        description:
            "Fun, colourful and delicious snack combinations designed for little ones.",
        href: "/boxes/kids",
        icon: SentimentSatisfiedAltIcon,
        type: "dark",
    },
    {
        id: 2,
        category: "",
        title: "Mindful\nMunching",
        description: "",
        href: "/boxes/healthy",
        image: "/snacks.svg",
        type: "light",
    },
    {
        id: 3,
        category: "PREMIUM",
        title: "Gifting & Occasions",
        description:
            "Elevated snack combinations for gifting, celebrations and special occasions.",
        href: "/boxes/premium",
        icon: CardGiftcardIcon,
        type: "dark",
    },
    {
        id: 4,
        category: "NORMAL",
        title: "Everyday\nFavourites",
        description:
            "Everyday favourites curated into convenient snack boxes.",
        href: "/boxes/normal",
        icon: LocalOfferIcon,
        type: "dark",
    },
];

// Dark Collection Card
function DarkCollectionCard({ item }) {
    const Icon = item.icon;

    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: "400px",
                minHeight: "300px",
                height: "300px",
                backgroundColor: "#550011",
                borderRadius: "10px",
                color: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                px: "20px !important",
                pt: "25px !important",
                pb: "14px !important",
                boxSizing: "border-box",
                mx: "auto",
            }}
        >
            {/* Icon */}
            <Box
                sx={{
                    width: "36px",
                    height: "36px",
                    minHeight: "36px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #D1960F, #750015)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    mb: "35px !important",
                }}
            >
                <Icon sx={{ fontSize: "21px", color: "#FFFFFF" }} />
            </Box>

            {/* Category */}
            <Typography
                sx={{
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 300,
                    fontStyle: "normal",
                    fontSize: { xs: "10px", sm: "12px" },
                    lineHeight: "100%",
                    letterSpacing: "30%",
                    textAlign: "center",
                    textTransform: "uppercase",
                    color: "#FFFFFF",
                    textDecoration: "underline",
                    textDecorationStyle: "solid",
                    textUnderlineOffset: "0%",
                    textDecorationThickness: "0%",
                    textDecorationSkipInk: "auto",
                    mb: "10px !important",
                }}
            >
                {item.category}
            </Typography>

            {/* Title */}
            <Typography
                sx={{
                    fontFamily: "Alga, serif",
                    fontSize: { xs: "24px", sm: "32px" },
                    fontWeight: 400,
                    fontStyle: "normal",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    textAlign: "center",
                    color: "#FFFFFF",
                    whiteSpace: "pre-line",
                    mb: "9px !important",
                }}
            >
                {item.title}
            </Typography>

            {/* Description */}
            <Typography
                sx={{
                    fontFamily: "Montserrat, sans-serif",
                    fontSize: { xs: "13px", sm: "16px" },
                    fontWeight: 400,
                    fontStyle: "normal",
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    textAlign: "center",
                    color: "#FFFFFF",
                    maxWidth: "250px",
                    minHeight: "50px",
                }}
            >
                {item.description}
            </Typography>

            {/* Explore Button */}
            <Button
                component={Link}
                href={item.href}
                variant="outlined"
                sx={{
                    width: "100%",
                    height: "42px",
                    minHeight: "42px",
                    mt: "auto !important",
                    borderRadius: "30px",
                    border: "1px solid rgba(255,255,255,0.5)",
                    color: "#FFFFFF !important",
                    fontFamily: "Alga, serif",
                    fontSize: { xs: "14px", sm: "16px" },
                    fontWeight: 400,
                    textTransform: "none",
                    "&:hover": {
                        borderColor: "#D1960F",
                        backgroundColor: "rgba(255,255,255,0.05)",
                    },
                }}
            >
                Explore Collection
            </Button>
        </Box>
    );
}

// Light Collection Card
function LightCollectionCard({ item }) {
    return (
        <Box
            sx={{
                position: "relative",
                isolation: "isolate",
                width: "100%",
                maxWidth: "400px",
                height: "300px",
                backgroundColor: "#F5F5F1",
                borderRadius: "10px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                boxSizing: "border-box",
                mx: "auto",

                // Top-left arc
                "&::before": {
                    content: '""',
                    position: "absolute",
                    width: "260px",
                    height: "260px",
                    border: "1px solid #FFABBC",
                    borderRadius: "50%",
                    top: "-140px",
                    left: "-110px",
                    zIndex: 0,
                    pointerEvents: "none",
                },

                // Bottom-right arc
                "&::after": {
                    content: '""',
                    position: "absolute",
                    width: "260px",
                    height: "260px",
                    border: "1px solid #FFABBC",
                    borderRadius: "50%",
                    bottom: "-250px",
                    right: "-230px",
                    zIndex: 0,
                    pointerEvents: "none",
                },

                // Keep card content above arcs
                "& > *": {
                    position: "relative",
                    zIndex: 1,
                },
            }}
        >
            {/* Product Image */}
            <Box
                component="img"
                src={item.image}
                alt={item.title}
                sx={{
                    width: "100%",
                    height: "175px",
                    objectFit: "contain",
                    display: "block",
                }}
            />

            {/* Title */}
            <Typography
                sx={{
                    fontFamily: "Alga, serif",
                    fontSize: { xs: "21px", sm: "25px" },
                    fontWeight: 400,
                    lineHeight: 1.1,
                    color: "#550014",
                    whiteSpace: "pre-line",
                    mb: "13px !important",
                    mt: "4px !important",
                }}
            >
                {item.title}
            </Typography>

            {/* Explore Button */}
            <Button
                component={Link}
                href={item.href}
                sx={{
                    width: "86%",
                    height: "42px",
                    minHeight: "42px",
                    mt: "auto !important",
                    mb: "12px !important",
                    borderRadius: "30px",
                    backgroundColor: "#550014",
                    color: "#FFFFFF !important",
                    fontFamily: "Alga, serif",
                    fontSize: { xs: "14px", sm: "16px" },
                    fontWeight: 400,
                    textTransform: "none",
                    "&:hover": {
                        backgroundColor: "#750015",
                    },
                }}
            >
                Explore Collection
            </Button>
        </Box>
    );
}

// Main Collections Section
export default function CollectionsPage() {
    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                minHeight: "595px",
                
                backgroundImage: "url('/section2.svg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "repeat",
                overflow: "hidden",
                pt: "57px !important",
                pb: "32px !important",
            }}
        >
            <Container
                maxWidth={false}
                sx={{
                    maxWidth: "1440px",
                    px: {
                        xs: "20px !important",
                        sm: "26px !important",
                        md: "40px !important",
                    },
                }}
            >
                {/* Heading */}
                <Box
                    sx={{
                        textAlign: "center",
                        mb: "45px !important",
                    }}
                >
                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "Alga, serif",
                            fontWeight: 400,
                            fontStyle: "normal",
                            fontSize: { xs: "30px", sm: "64px" },
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textAlign: "center",
                            textTransform: "uppercase",
                            color: "#550011",
                        }}
                    >
                        SOMETHING FOR EVERY CRAVING.
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: "Montserrat, sans-serif",
                            fontWeight: 400,
                            fontStyle: "normal",
                            fontSize: { xs: "13px", sm: "20px" },
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textAlign: "center",
                            color: "#292929",
                            mt: "8px !important",
                        }}
                    >
                        Curated for every mood, moment and appetite.
                    </Typography>
                </Box>

                {/* Collection Cards */}
                <Grid
                    container
                    columnSpacing={{ xs: 2, sm: 2.5, md: 3 }}
                    rowSpacing={{ xs: 3, sm: 4, md: 0 }}
                    alignItems="center"
                    justifyContent="center"
                    sx={{
                        width: "100%",
                    }}
                >
                    {collections.map((item, index) => (
                        <Grid
                            key={item.id}
                            size={{ xs: 12, sm: 6, md: 3 }}
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                mt: {
                                    xs: "0px !important",
                                    sm: "0px !important",
                                    md:
                                        index === 1
                                            ? "0px !important"
                                            : index === 2
                                                ? "45px !important"
                                                : "60px !important",
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    width: "100%",
                                    maxWidth: {
                                        xs: "400px",
                                        sm: "400px",
                                        md: "100%",
                                    },
                                }}
                            >
                                {item.type === "light" ? (
                                    <LightCollectionCard item={item} />
                                ) : (
                                    <DarkCollectionCard item={item} />
                                )}
                            </Box>
                        </Grid>
                    ))}
                </Grid>

                {/* Explore All Collections */}
                <Button
                    component={Link}
                    href="/boxes"
                    variant="outlined"
                    fullWidth
                    sx={{
                        height: "42px",
                        minHeight: "42px",
                        mt: "45px !important",
                        borderRadius: "30px",
                        border: "1px solid #D6D3D3",
                        backgroundColor: "rgba(255,255,255,0.85)",
                        color: "#333333",
                        fontFamily: "Alga, serif",
                        fontSize: { xs: "12px", sm: "13px" },
                        fontWeight: 400,
                        textTransform: "none",
                        "&:hover": {
                            borderColor: "#550014",
                            backgroundColor: "#FFFFFF",
                        },
                    }}
                >
                    Explore All Collections
                </Button>
            </Container>
        </Box>
    );
}
