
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
        backDescription:
            "Colourful treats, tasty bites and fun snack combinations made especially for little ones.",
        href: "/boxes/kids",
        icon: SentimentSatisfiedAltIcon,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
    },
    {
        id: 2,
        category: "HEALTHY",
        title: "Mindful Munching",
        description: "Healthy choices for everyday snacking.",
        backDescription:
            "Discover wholesome snacks, crunchy nuts, fresh fruits and delicious bites that make healthy eating enjoyable.",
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
        backDescription:
            "Make every celebration special with premium treats, delightful combinations and thoughtfully curated gifts.",
        href: "/boxes/premium",
        icon: CardGiftcardIcon,
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600",
    },
    {
        id: 4,
        category: "NORMAL",
        title: "Everyday Favourites",
        description:
            "Everyday favourites curated into convenient snack boxes.",
        backDescription:
            "Enjoy your favourite everyday snacks, from savoury bites to sweet treats, all in one convenient box.",
        href: "/boxes/normal",
        icon: LocalOfferIcon,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600",
    },
];

function CollectionCard({ item }) {
    const Icon = item.icon;

    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: "400px",
                height: "380px",
                minHeight: "380px",
                perspective: "1200px",
                mx: "auto",
                position: "relative",
                zIndex: 1,
                overflow: "visible",
                transition: "margin-top 0.4s ease, z-index 0.3s ease",

                "&:hover": {
                    marginTop: "-100px !important",
                    zIndex: 10,
                },

                "&:hover .collection-card-inner": {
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
                    transition: "transform 0.8s ease",
                }}
            >
                {/* Front side */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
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
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                    }}
                >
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
                        {Icon && (
                            <Icon
                                sx={{
                                    fontSize: "21px",
                                    color: "#FFFFFF",
                                }}
                            />
                        )}
                    </Box>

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
                            mb: "10px !important",
                        }}
                    >
                        {item.category}
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: "Alga, serif",
                            fontSize: { xs: "24px", sm: "32px" },
                            fontWeight: 400,
                            fontStyle: "normal",
                            lineHeight: "100%",
                            textAlign: "center",
                            color: "#FFFFFF",
                            whiteSpace: "pre-line",
                            mb: "9px !important",
                        }}
                    >
                        {item.title}
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: "Montserrat, sans-serif",
                            fontSize: { xs: "13px", sm: "16px" },
                            fontWeight: 300,
                            fontStyle: "normal",
                            lineHeight: "130%",
                            textAlign: "center",
                            color: "#FFFFFF",
                            maxWidth: "250px",
                            minHeight: "50px",
                        }}
                    >
                        {item.description}
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: "Delight, sans-serif",
                            fontSize: "11px",
                            fontWeight: 300,
                            letterSpacing: "2px",
                            color: "#D1960F",
                            mt: "auto !important",
                            mb: "8px !important",
                        }}
                    >
                        
                    </Typography>

                    <Button
                        component={Link}
                        href={item.href}
                        variant="outlined"
                        sx={{
                            width: "100%",
                            height: "42px",
                            minHeight: "42px",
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

                {/* Back side */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: "#F5F5F1",
                        borderRadius: "10px",
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        boxSizing: "border-box",
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",

                        // Top-left ellipse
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

                        // Bottom-right ellipse
                        "&::after": {
                            content: '""',
                            position: "absolute",
                            width: "340px",
                            height: "280px",
                            border: "1px solid #FFABBC",
                            borderRadius: "50%",
                            bottom: "-165px",
                            right: "-185px",
                            zIndex: 0,
                            pointerEvents: "none",
                        },

                        "& > *": {
                            position: "relative",
                            zIndex: 1,
                        },
                    }}
                >
                    <Box
                        component="img"
                        src={item.image}
                        alt={item.title}
                        sx={{
                            width: "100%",
                            height: "150px",
                            objectFit: "contain",
                            display: "block",
                            mt: "30px !important",
                        }}
                    />

                    <Typography
                        sx={{
                            fontFamily: "Alga, serif",
                            fontSize: "38px",
                            fontWeight: 400,
                            fontStyle: "normal",
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textAlign: "center",
                            color: "#550014",
                            whiteSpace: "pre-line",
                            mt: "50px !important",
                            mb: "10px !important",
                            px: "12px !important",
                        }}
                    >
                        {item.title}
                    </Typography>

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
                height:"100%",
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
                            fontWeight: 300,
                            fontStyle: "normal",
                            fontSize: { xs: "13px", sm: "20px" },
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textAlign: "center",
                            color: "#292929",
                            mt: "8px !important",
                            mb: "100px !important"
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
                            size={{ xs: 12, sm: 6, md: 3 }}
                            sx={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                mt: "0px !important",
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
                                <CollectionCard item={item} />
                            </Box>
                        </Grid>
                    ))}
                </Grid>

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
