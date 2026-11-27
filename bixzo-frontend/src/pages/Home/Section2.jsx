"use client";

import Link from "next/link";
import { motion } from "motion/react";

import {
    Box,
    Button,
    Container,
    Grid,
    Typography,
} from "@mui/material";

import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAlt";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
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
        iconImage: "/fav.svg",
        image: "/section2.1.svg",
    },
];

const headingVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
    },
};

const cardRevealVariants = {
    hidden: { opacity: 0, y: 36, scale: 0.97 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

function CollectionCard({ item }) {
    const Icon = item.icon;

    return (
        <motion.div
            variants={cardRevealVariants}
            style={{
                width: "100%",
                margin: "0 auto",
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    height: "310px",
                    minHeight: "310px",
                    perspective: "1200px",
                    mx: "auto",
                    position: "relative",
                    zIndex: 1,
                    borderRadius: "18px",
                    overflow: "visible",
                    transform: "translateY(0)",
                    transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",

                    "&:hover": {
                        transform: "translateY(-14px)",
                        zIndex: 10,
                    },

                    "&:hover .collection-card-inner, &:focus-within .collection-card-inner":
                    {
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
                        borderRadius: "18px",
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
                            borderRadius: "18px",
                            color: "#550014",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            px: "14px !important",
                            pt: "18px !important",
                            pb: "12px !important",
                            boxSizing: "border-box",
                            overflow: "hidden",
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                            boxShadow: "0px 10px 28px rgba(85, 0, 20, 0.06)",

                            "&::before": {
                                content: '""',
                                position: "absolute",
                                width: "180px",
                                height: "180px",
                                border: "2px solid rgba(255, 171, 188, 0.26)",
                                borderRadius: "50%",
                                top: "-85px",
                                left: "-70px",
                                pointerEvents: "none",
                            },
                        }}
                    >
                        {/* CATEGORY ICON - TOP */}
                        <Box
                            sx={{
                                width: "30px",
                                height: "30px",
                                minHeight: "30px",
                                borderRadius: "50%",
                                backgroundColor: "#550014",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                mb: "10px !important",
                                overflow: "hidden",
                                flexShrink: 0,
                            }}
                        >
                            {item.iconImage ? (
                                <Box
                                    component="img"
                                    src={item.iconImage}
                                    alt={`${item.category} icon`}
                                    sx={{
                                        width: "16px",
                                        height: "16px",
                                        objectFit: "contain",
                                        display: "block",
                                    }}
                                />
                            ) : (
                                Icon && (
                                    <Icon
                                        sx={{
                                            fontSize: "16px",
                                            color: "#FFFFFF",
                                        }}
                                    />
                                )
                            )}
                        </Box>

                        {/* CATEGORY HEADING */}
                        <Box
                            sx={{
                                width: "100% !important",
                                display: "flex !important",
                                flexDirection: "column !important",
                                alignItems: "center !important",
                                flexShrink: 0,
                            }}
                        >
                            <Typography
                                sx={{
                                    width: "fit-content !important",
                                    fontFamily: "'Source Serif 4', serif !important",
                                    fontWeight: 400,
                                    fontStyle: "normal",
                                    fontSize: "14px",
                                    lineHeight: "100%",
                                    letterSpacing: "0.24em",
                                    textAlign: "center",
                                    textTransform: "uppercase",
                                    color: "#550014",
                                    display: "inline-block !important",

                                    "&::after": {
                                        content: '""',
                                        display: "block",
                                        width: "100%",
                                        height: "1.5px",
                                        backgroundColor: "#4F1524",
                                        mt: "3px",
                                    },
                                }}
                            >
                                {item.category}
                            </Typography>
                        </Box>

                        {/* TITLE AND DESCRIPTION - BOTTOM */}
                        <Box
                            sx={{
                                width: "100%",
                                mt: "auto !important",
                                mb: "24px !important",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                textAlign: "center",
                                boxSizing: "border-box",
                            }}
                        >
                            {/* TITLE */}
                            <Typography
                                sx={{
                                    width: "100%",
                                    fontFamily: "'Cormorant Garamond', serif !important",
                                    fontSize: "20px",
                                    fontWeight: 550,
                                    fontStyle: "normal",
                                    lineHeight: "110%",
                                    letterSpacing: "0%",
                                    textAlign: "center",
                                    color: "#292929",
                                    mb: "8px !important",
                                }}
                            >
                                {item.title}
                            </Typography>

                            {/* DESCRIPTION */}
                            <Typography
                                sx={{
                                    width: "100%",
                                    maxWidth: "210px",
                                    minHeight: "48px",
                                    fontFamily: "'Source Serif 4', serif !important",
                                    fontSize: "13px",
                                    fontWeight: 300,
                                    fontStyle: "normal",
                                    lineHeight: "130%",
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
                                width: "100%",
                                height: "36px",
                                minHeight: "36px",
                                flexShrink: 0,
                                borderRadius: "44px",
                                border: "1px solid #B8B2AD !important",
                                backgroundColor: "transparent !important",
                                color: "#333333 !important",
                                fontFamily: "Alga, serif !important",
                                fontSize: "12.5px !important",
                                fontWeight: "400 !important",
                                lineHeight: "100%",
                                textTransform: "none",
                                textDecoration: "none !important",
                                transition: "all 0.3s ease",

                                "&:hover": {
                                    borderColor: "#550014 !important",
                                    backgroundColor: "#550014 !important",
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
                            borderRadius: "18px",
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
                                width: "210px",
                                height: "210px",
                                top: "-140px",
                                left: "-45px",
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
                                width: "210px",
                                height: "210px",
                                bottom: "-140px",
                                right: "-80px",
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
                                height: "136px",
                                objectFit: "contain",
                                display: "block",
                                mt: "10px !important",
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
                                mb: "8px !important",
                            }}
                        >
                            {/* CATEGORY */}
                            <Typography
                                sx={{
                                    width: "fit-content !important",
                                    display: "inline-block !important",
                                    fontFamily:
                                        "'Source Serif 4', serif !important",
                                    fontWeight: "300 !important",
                                    fontStyle: "normal !important",
                                    fontSize: "14px !important",
                                    lineHeight: "100% !important",
                                    letterSpacing: "0.24em !important",
                                    textAlign: "center !important",
                                    textTransform: "uppercase !important",
                                    textDecoration: "none !important",
                                    color: "#FFFFFF !important",
                                    mb: "8px !important",

                                    "&::after": {
                                        content: '""',
                                        display: "block",
                                        width: "100%",
                                        height: "1.5px",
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
                                    fontFamily:
                                        "'Cormorant Garamond', serif !important",
                                    fontSize: "20px",
                                    fontWeight: 300,
                                    fontStyle: "normal",
                                    lineHeight: "110%",
                                    letterSpacing: "0%",
                                    textAlign: "center",
                                    color: "#FFFFFF",
                                    whiteSpace: "pre-line",
                                    mb: "10px !important",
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
                                height: "36px",
                                minHeight: "36px",
                                flexShrink: 0,
                                mb: "12px !important",
                                borderRadius: "44px",
                                backgroundColor: "#F7F0E5 !important",
                                color: "#550014 !important",
                                fontFamily: "Alga, serif !important",
                                fontSize: "12.5px !important",
                                fontWeight: "400 !important",
                                lineHeight: "100%",
                                textTransform: "none",
                                textDecoration: "none !important",
                                transition: "all 0.3s ease",

                                "&:hover": {
                                    backgroundColor: "#EADCC8 !important",
                                    color: "#550014 !important",
                                    transform: "translateY(-2px)",
                                },
                            }}
                        >
                            Explore Collection
                        </Button>
                    </Box>
                </Box>
            </Box>
        </motion.div>
    );
}

export default function CollectionsPage() {
    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                height: "auto",
                backgroundColor: "#FDF6F0",
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "repeat",
                overflow: "hidden",
                pt: "44px !important",
                pb: "40px !important",
                boxSizing: "border-box",
            }}
        >
            <Container
                maxWidth={false}
                sx={{
                    
                    mx: "auto",
                    px: {
                        xs: "16px !important",
                        sm: "24px !important",
                        md: "32px !important",
                    },
                }}
            >
                {/* SECTION HEADING */}
                <motion.div
                    variants={headingVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <Box
                        sx={{
                            textAlign: "center",
                            mb: "32px !important",
                        }}
                    >
                        <Typography
                            component="h2"
                            sx={{
                                fontFamily:
                                    "'Cormorant Garamond', serif !important",
                                fontWeight: 500,
                                fontStyle: "normal",
                                fontSize: {
                                    xs: "26px",
                                    sm: "36px",
                                    md: "44px",
                                },
                                lineHeight: "105%",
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
                                fontFamily:
                                    "'Source Serif 4', serif !important",
                                fontWeight: 300,
                                fontStyle: "normal",
                                fontSize: {
                                    xs: "13px",
                                    sm: "14.5px",
                                },
                                lineHeight: "130%",
                                letterSpacing: "0%",
                                textAlign: "center",
                                color: "#000000",
                                mt: "8px !important",
                                mb: "16px !important",
                            }}
                        >
                            Curated for every mood, moment and appetite.
                        </Typography>
                    </Box>
                </motion.div>

                {/* COLLECTION CARDS GRID */}
                <motion.div
                    variants={gridContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                >
                    <Grid
                        container
                        columnSpacing={{ xs: 2, sm: 2.5, md: 3 }}
                        rowSpacing={{ xs: 3, sm: 4, md: 0 }}
                        alignItems="stretch"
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
                                    alignItems: "stretch",
                                    mt: "0px !important",
                                }}
                            >
                                <CollectionCard item={item} />
                            </Grid>
                        ))}
                    </Grid>
                </motion.div>

                {/* EXPLORE ALL COLLECTIONS BUTTON */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                >
                    <Button
                        component={Link}
                        href="/boxes"
                        variant="outlined"
                        fullWidth
                        sx={{
                            width: "100%",
                            minWidth: 0,
                            height: "44px",
                            minHeight: "44px",
                            mt: "34px !important",
                            px: "12px !important",
                            borderRadius: "30px",
                            border: "0.5px solid #8D8D8D !important",
                            backgroundColor: "transparent !important",
                            color: "#333333 !important",
                            fontFamily: "Alga, serif !important",
                            fontSize: "13.5px !important",
                            fontWeight: "400 !important",
                            lineHeight: "100%",
                            whiteSpace: "normal",
                            textAlign: "center",
                            textTransform: "none",
                            textDecoration: "none !important",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            opacity: "1 !important",
                            visibility: "visible !important",
                            overflowWrap: "break-word",
                            transition: "all 0.3s ease",

                            "&&:hover": {
                                border: "0.5px solid #4F1524 !important",
                                backgroundColor: "#4F1524 !important",
                                color: "#FFFFFF !important",
                                boxShadow: "0px 4px 12px rgba(79,21,36,0.20)",
                            },
                        }}
                    >
                        <Box
                            component="span"
                            sx={{
                                color: "inherit !important",
                                fontFamily: "inherit !important",
                                fontSize: "inherit !important",
                                fontWeight: "inherit !important",
                            }}
                        >
                            Explore All Collections
                        </Box>
                    </Button>
                </motion.div>
            </Container>
        </Box>
    );
}