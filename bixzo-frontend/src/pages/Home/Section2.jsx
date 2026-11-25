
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
import SpaIcon from "@mui/icons-material/Spa";

const collections = [
    {
        id: 1,
        category: "KIDS",
        title: "Little Smiles",
        description:
            "Fun, colourful and delicious snack combinations designed for little ones.",
        href: "/boxes/kids",
        icon: SentimentSatisfiedAltIcon,
        image: "/section2.1.svg",
    },
    {
        id: 2,
        category: "HEALTHY",
        title: "Mindful Munching",
        description: "Healthy choices for everyday snacking.",
        href: "/boxes/healthy",
        icon: SpaIcon,
        image: "/section2.1.svg",
    },
    {
        id: 3,
        category: "PREMIUM",
        title: "Gifting & Occasions",
        description:
            "Elevated snack combinations for gifting, celebrations and special occasions.",
        href: "/boxes/premium",
        icon: CardGiftcardIcon,
        image: "/section2.1.svg",
    },
    {
        id: 4,
        category: "NORMAL",
        title: "Everyday Favourites",
        description:
            "Everyday favourites curated into convenient snack boxes.",
        href: "/boxes/normal",
        icon: LocalOfferIcon,
        image: "/section2.1.svg",
    },
];


function CollectionCard({ item }) {
    const Icon = item.icon;

    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: "301px",
                height: "386px",
                minHeight: "386px",
                perspective: "1200px",
                mx: "auto",
                position: "relative",
                zIndex: 1,
                borderRadius: "24px",
                overflow: "visible",
                transform: "translateY(0)",
                transition: "transform 0.4s ease",

                "&:hover": {
                    transform: "translateY(-30px)",
                    zIndex: 10,
                },

                "&:hover .collection-card-inner, &:focus-within .collection-card-inner": {
                    transform: "rotateY(180deg)",
                },
            }}
        >
            <Box
                className="collection-card-inner"
                sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    transformStyle: "preserve-3d",
                    transition:
                        "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
                    borderRadius: "24px",
                }}
            >
                {/* FRONT SIDE */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: "#FFFCF9",
                        borderRadius: "24px",
                        color: "#550014",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        px: "18px !important",
                        pt: "18px !important",
                        pb: "12px !important",
                        boxSizing: "border-box",
                        overflow: "hidden",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",

                        "&::before": {
                            content: '""',
                            position: "absolute",
                            width: "220px",
                            height: "220px",
                            border: "2px solid rgba(255, 171, 188, 0.26)",
                            borderRadius: "50%",
                            top: "-105px",
                            left: "-85px",
                            pointerEvents: "none",
                        },
                    }}
                >
                    {/* CATEGORY ICON - TOP */}
                    <Box
                        sx={{
                            width: "36px",
                            height: "36px",
                            minHeight: "36px",
                            borderRadius: "50%",
                            backgroundColor: "#550014",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            mb: "10px !important",
                        }}
                    >
                        {Icon && (
                            <Icon
                                sx={{
                                    fontSize: "21px",
                                    color: "#FFFFFF",
                                }}
                            />
                        )}
                    </Box>

                    <Box
                        sx={{
                            width: "100% !important",
                            display: "flex !important",
                            flexDirection: "column !important",
                            alignItems: "center !important",
                            mt: "7px !important",
                        }}
                    >
                        <Typography
                            sx={{
                                width: "fit-content !important",
                                fontFamily: "'Source Serif 4', serif",
                                fontWeight: 400,
                                fontStyle: "normal",
                                fontSize: "20px",
                                lineHeight: "100%",
                                letterSpacing: "0.30em",
                                textAlign: "center",
                                textTransform: "uppercase",
                                color: "#550014",
                                mb: "10px !important",
                                display: "inline-block !important",
                                "&::after": {
                                    content: '""',
                                    display: "block",
                                    width: "100%",
                                    height: "2px",
                                    backgroundColor: "#4F1524",
                                    mt: "2px",
                                },
                            }}
                        >
                            {item.category}
                        </Typography>
                    </Box>

                    {/* TITLE AND DESCRIPTION */}
                    <Box
                        sx={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            width: "calc(100% - 36px)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                        }}
                    >
                        <Typography
                            sx={{
                                width: "100%",
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: "24px",
                                fontWeight: 550,
                                fontStyle: "normal",
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                textAlign: "center",
                                color: "#292929",
                                mb: "10px !important",
                            }}
                        >
                            {item.title}
                        </Typography>

                        {/* DESCRIPTION */}
                        <Typography
                            sx={{
                                width: "100%",
                                maxWidth: "245px",
                                fontFamily: "'Source Serif 4', serif",
                                fontSize: "16px",
                                fontWeight: 300,
                                fontStyle: "normal",
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                textAlign: "center",
                                color: "#000000",
                            }}
                        >
                            {item.description}
                        </Typography>
                    </Box>

                    {/* FRONT EXPLORE BUTTON */}
                    <Button
                        component={Link}
                        href={item.href}
                        variant="outlined"
                        sx={{
                            position: "absolute",
                            bottom: "12px",
                            left: "18px",
                            width: "calc(100% - 36px)",
                            height: "42px",
                            minHeight: "42px",
                            borderRadius: "44px",
                            border: "1px solid #B8B2AD",
                            backgroundColor: "transparent",
                            color: "#333333 !important",
                            fontFamily: "Alga, serif",
                            fontSize: "14px",
                            fontWeight: 400,
                            textTransform: "none",
                            transition: "all 0.3s ease",

                            "&:hover": {
                                borderColor: "#550014",
                                backgroundColor: "#550014",
                                color: "#FFFFFF !important",
                            },
                        }}
                    >
                        Explore Collection
                    </Button>
                </Box>

                {/* BACK SIDE */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: "#4F1524",
                        borderRadius: "24px",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        boxSizing: "border-box",
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        px: "12px !important",

                        /* TOP-LEFT HOVER ELLIPSE */
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            width: "269px",
                            height: "269px",
                            top: "-179px",
                            left: "-59px",
                            border: "1px solid #FFABBC",
                            borderRadius: "50%",
                            opacity: 1,
                            pointerEvents: "none",
                            zIndex: 0,
                        },

                        /* BOTTOM-RIGHT HOVER ELLIPSE */
                        "&::after": {
                            content: '""',
                            position: "absolute",
                            width: "269px",
                            height: "269px",
                            bottom: "-179px",
                            right: "-100px",
                            border: "1px solid #FFABBC",
                            borderRadius: "50%",
                            opacity: 1,
                            pointerEvents: "none",
                            zIndex: 0,
                        },
                    }}
                >
                    {/* SNACK BOX IMAGE */}
                    <Box
                        component="img"
                        src={item.image}
                        alt={item.title}
                        sx={{
                            position: "relative",
                            zIndex: 1,
                            width: "100%",
                            height: "175px",
                            objectFit: "contain",
                            display: "block",
                            mt: "12px !important",
                        }}
                    />

                    {/* CATEGORY AND TITLE AT BOTTOM */}
                    <Box
                        sx={{
                            position: "relative",
                            zIndex: 1,
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            mt: "auto !important",
                            mb: "12px !important",
                        }}
                    >
                        {/* CATEGORY */}
                        <Typography
                            sx={{
                                width: "fit-content !important",
                                display: "inline-block !important",
                                fontFamily: "'Source Serif 4', serif !important",
                                fontWeight: "300 !important",
                                fontStyle: "normal !important",
                                fontSize: "20px !important",
                                lineHeight: "100% !important",
                                letterSpacing: "0.30em !important",
                                textAlign: "center !important",
                                textTransform: "uppercase !important",
                                textDecoration: "none !important",
                                color: "#FFFFFF !important",
                                mb: "12px !important",

                                "&::after": {
                                    content: '""',
                                    display: "block",
                                    width: "100%",
                                    height: "2px",
                                    backgroundColor: "#FFFFFF",
                                    mt: "3px",
                                },
                            }}
                        >
                            {item.category}
                        </Typography>

                        {/* TITLE */}
                        <Typography
                            sx={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: "24px",
                                fontWeight: 300,
                                fontStyle: "normal",
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                textAlign: "center",
                                color: "#FFFFFF",
                                whiteSpace: "pre-line",
                                mb: "16px !important",
                                px: "8px !important",
                            }}
                        >
                            {item.title}
                        </Typography>
                    </Box>

                    {/* BACK EXPLORE BUTTON */}
                    <Button
                        component={Link}
                        href={item.href}
                        sx={{
                            position: "relative",
                            zIndex: 1,
                            width: "94%",
                            height: "42px",
                            minHeight: "42px",
                            flexShrink: 0,
                            mb: "14px !important",
                            borderRadius: "44px",
                            backgroundColor: "#F7F0E5",
                            color: "#550014 !important",
                            fontFamily: "Alga, serif",
                            fontSize: "14px",
                            fontWeight: 400,
                            textTransform: "none",
                            transition: "all 0.3s ease",

                            "&:hover": {
                                backgroundColor: "#EADCC8",
                                transform: "translateY(-2px)",
                            },
                        }}
                    >
                        Explore Collection
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}



export default function CollectionsPage() {
    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                minHeight: "100vh",
                height: "auto",
                backgroundColor: "#FDF6F0",
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "repeat",
                overflow: "hidden",
                pt: "57px !important",
                pb: "32px !important",
                boxSizing: "border-box",
            }}
        >
            <Container
                maxWidth={false}
                sx={{
                    maxWidth: "100%",
                    px: {
                        xs: "20px !important",
                        sm: "26px !important",
                        md: "40px !important",
                    },
                }}
            >
                {/* SECTION HEADING */}
                <Box
                    sx={{
                        textAlign: "center",
                        mb: "45px !important",
                    }}
                >
                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontWeight: 500,
                            fontStyle: "normal",
                            fontSize: {
                                xs: "30px",
                                sm: "64px",
                            },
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
                            fontFamily: "'Source Serif 4', serif",
                            fontWeight: 300,
                            fontStyle: "normal",
                            fontSize: {
                                xs: "13px",
                                sm: "16px",
                            },
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textAlign: "center",
                            color: "#000000",
                            mt: "8px !important",
                            mb: "100px !important",
                        }}
                    >
                        Curated for every mood, moment and appetite.
                    </Typography>
                </Box>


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
                    {collections.map((item) => (
                        <Grid
                            key={item.id}
                            size={{
                                xs: 12,
                                sm: 6,
                                md: 3,
                            }}
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                mt: "0px !important",
                            }}
                        >
                            <CollectionCard item={item} />
                        </Grid>
                    ))}
                </Grid>


                <Button
                    component={Link}
                    href="/boxes"
                    variant="outlined"
                    fullWidth
                    sx={{
                        width: "100%",
                        minWidth: 0,
                        height: "54px",
                        minHeight: "54px",
                        mt: "45px !important",
                        px: "12px !important",
                        borderRadius: "30px",
                        border: "0.5px solid #8D8D8D",
                        backgroundColor: "transparent",
                        color: "#333333",
                        fontFamily: "Alga, serif",
                        fontSize: {
                            xs: "12px",
                            sm: "13px",
                        },
                        fontWeight: 400,
                        lineHeight: 1.2,
                        whiteSpace: "normal",
                        textAlign: "center",
                        textTransform: "none",
                        overflowWrap: "break-word",
                        transition: "all 0.3s ease",

                        "&&:hover": {
                            border: "0.5px solid #4F1524",
                            backgroundColor: "#4F1524",
                            color: "#FFFFFF !important",
                            transform: "translateY(-2px)",
                            boxShadow: "0px 4px 12px rgba(79,21,36,0.20)",
                        },

                        "&&:hover .MuiButton-startIcon, &&:hover .MuiButton-endIcon": {
                            color: "#FFFFFF",
                        },
                    }}
                >
                    Explore All Collections
                </Button>
            </Container>
        </Box>
    );
}
