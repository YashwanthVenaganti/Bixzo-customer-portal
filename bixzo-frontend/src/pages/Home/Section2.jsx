"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "motion/react";

import {
    Box,
    Button,
    Container,
    Typography,
} from "@mui/material";

import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAlt";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import SpaIcon from "@mui/icons-material/Spa";
import { useHomeSections } from "./HomePage";

const fallbackCollections = [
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
        category: "Classic",
        title: "Everyday Favourites",
        description:
            "Everyday favourites curated into convenient snack boxes.",
        href: "/boxes/classic",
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
                minWidth: 0,
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    height: "410px",
                    minHeight: "410px",
                    perspective: "1200px",
                    position: "relative",
                    zIndex: 1,
                    borderRadius: "24px",
                    overflow: "visible",
                    transform: "translateY(0)",
                    transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",

                    "&:hover": {
                        transform: "translateY(-24px)",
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
                        borderRadius: "24px",
                    }}
                >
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
                            px: "20px !important",
                            pt: "24px !important",
                            pb: "16px !important",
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
                                mb: "14px !important",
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
                                        width: "21px",
                                        height: "21px",
                                        objectFit: "contain",
                                        display: "block",
                                    }}
                                />
                            ) : (
                                Icon && (
                                    <Icon
                                        sx={{
                                            fontSize: "21px",
                                            color: "#FFFFFF",
                                        }}
                                    />
                                )
                            )}
                        </Box>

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
                                    fontSize: "16px",
                                    lineHeight: "100%",
                                    letterSpacing: "0.30em",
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

                        <Box
                            sx={{
                                width: "100%",
                                mt: "auto !important",
                                mb: "36px !important",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                textAlign: "center",
                                boxSizing: "border-box",
                            }}
                        >
                            <Typography
                                sx={{
                                    width: "100%",
                                    fontFamily: "'Cormorant Garamond', serif !important",
                                    fontSize: "22px",
                                    fontWeight: 550,
                                    fontStyle: "normal",
                                    lineHeight: "110%",
                                    letterSpacing: "0%",
                                    textAlign: "center",
                                    color: "#292929",
                                    mb: "12px !important",
                                }}
                            >
                                {item.title}
                            </Typography>

                            <Typography
                                sx={{
                                    width: "100%",
                                    maxWidth: "260px",
                                    minHeight: "54px",
                                    fontFamily: "'Source Serif 4', serif !important",
                                    fontSize: "13.5px",
                                    fontWeight: 300,
                                    fontStyle: "normal",
                                    lineHeight: "125%",
                                    letterSpacing: "0%",
                                    textAlign: "center",
                                    color: "#000000",
                                }}
                            >
                                {item.description}
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href={item.href}
                            variant="outlined"
                            sx={{
                                width: "100%",
                                height: "42px",
                                minHeight: "42px",
                                flexShrink: 0,
                                borderRadius: "44px",
                                border: "1px solid #B8B2AD !important",
                                backgroundColor: "transparent !important",
                                color: "#333333 !important",
                                fontFamily: "Alga, serif !important",
                                fontSize: "14px !important",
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
                            px: "16px !important",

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
                        <Box
                            component="img"
                            src={item.image}
                            alt={item.imageAlt || item.title}
                            sx={{
                                position: "relative",
                                zIndex: 1,
                                width: "100%",
                                height: "180px",
                                objectFit: "contain",
                                display: "block",
                                mt: "16px !important",
                            }}
                        />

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

                            <Typography
                                sx={{
                                    fontFamily:
                                        "'Cormorant Garamond', serif !important",
                                    fontSize: "18px",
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

                        <Button
                            component={Link}
                            href={item.href}
                            sx={{
                                position: "relative",
                                zIndex: 1,
                                width: "100%",
                                height: "42px",
                                minHeight: "42px",
                                flexShrink: 0,
                                mb: "16px !important",
                                borderRadius: "44px",
                                backgroundColor: "#F7F0E5 !important",
                                color: "#550014 !important",
                                fontFamily: "Alga, serif !important",
                                fontSize: "14px !important",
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
    const { getSectionByOrder } = useHomeSections();

    const sectionData = getSectionByOrder(2);

    const sectionHeading =
        sectionData?.content?.heading || "SOMETHING FOR EVERY CRAVING.";
    const sectionSubheading =
        sectionData?.content?.subheading ||
        "Curated for every mood, moment and appetite.";

    const collections = useMemo(() => {
        const sortedImages = (sectionData?.images || [])
            .filter((img) => img.is_active && img.image_url)
            .sort((a, b) => a.display_order - b.display_order);

        return fallbackCollections.map((card, index) => {
            const apiImage = sortedImages[index];
            return {
                ...card,
                image: apiImage?.image_url || card.image,
                imageAlt: apiImage?.alt_text || apiImage?.title || card.title,
                href: apiImage?.link_url || card.href,
            };
        });
    }, [sectionData]);

    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                backgroundColor: "#FDF6F0",
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "repeat",
                overflow: "hidden",
                py: {
                    xs: "56px !important",
                    sm: "68px !important",
                    md: "80px !important",
                },
                boxSizing: "border-box",
            }}
        >
            <Container
                maxWidth={false}
                disableGutters
                sx={{
                    width: "100%",
                    px: {
                        xs: "16px !important",
                        sm: "24px !important",
                        md: "32px !important",
                    },
                    boxSizing: "border-box",
                }}
            >
                <motion.div
                    variants={headingVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <Box
                        sx={{
                            textAlign: "center",
                            mb: {
                                xs: "36px !important",
                                md: "48px !important",
                            },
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
                                    sm: "42px",
                                    md: "50px",
                                },
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                textAlign: "center",
                                textTransform: "uppercase",
                                color: "#550011",
                            }}
                        >
                            {sectionHeading}
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily:
                                    "'Source Serif 4', serif !important",
                                fontWeight: 300,
                                fontStyle: "normal",
                                fontSize: {
                                    xs: "12.5px",
                                    sm: "14px",
                                },
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                textAlign: "center",
                                color: "#000000",
                                mt: "10px !important",
                            }}
                        >
                            {sectionSubheading}
                        </Typography>
                    </Box>
                </motion.div>

                <motion.div
                    variants={gridContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    style={{ width: "100%" }}
                >
                    <Box
                        sx={{
                            width: "100%",
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "minmax(0, 1fr)",
                                sm: "repeat(2, minmax(0, 1fr))",
                                md: "repeat(4, minmax(0, 1fr))",
                            },
                            gap: {
                                xs: "20px",
                                sm: "22px",
                                md: "20px",
                                lg: "24px",
                            },
                            alignItems: "stretch",
                        }}
                    >
                        {collections.map((item) => (
                            <CollectionCard key={item.id} item={item} />
                        ))}
                    </Box>
                </motion.div>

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
                    style={{ width: "100%" }}
                >
                    <Button
                        component={Link}
                        href="/boxes/kids"
                        variant="outlined"
                        fullWidth
                        sx={{
                            width: "100%",
                            minWidth: 0,
                            height: "54px",
                            minHeight: "54px",
                            mt: {
                                xs: "36px !important",
                                md: "48px !important",
                            },
                            px: "12px !important",
                            borderRadius: "30px",
                            border: "0.5px solid #8D8D8D !important",
                            backgroundColor: "transparent !important",
                            color: "#333333 !important",
                            fontFamily: "Alga, serif !important",
                            fontSize: "14px !important",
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