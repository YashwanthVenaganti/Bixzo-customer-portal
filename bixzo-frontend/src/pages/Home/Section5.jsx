"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { Box, Typography, Button, Container } from "@mui/material";

import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

const HOVER_BG_IMAGE = "/section5.svg";

const favourites = [
    {
        title: "The Wellness Edit",
        subtitle: "WELLNESS · OFFICES · EVERYDAY",
        hoverSubtitle:
            "Roasted almonds, trail mix, dark chocolate,\nberry bites and spiced cashews.",
        image:
            "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=900&q=85&auto=format&fit=crop",
        price: "₹449",
        items: "05",
        minimum: "10 Boxes",
    },
    {
        title: "The Celebration Box",
        subtitle: "FESTIVE · WEDDINGS · LUXURY",
        hoverSubtitle:
            "Truffles, baklava, biscotti,\nmacarons and gilded almonds.",
        image:
            "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=900&q=85&auto=format&fit=crop",
        price: "₹699",
        items: "06",
        minimum: "10 Boxes",
    },
    {
        title: "The Little Joy",
        subtitle: "KIDS · PARTIES · RETURN GIFTS",
        hoverSubtitle:
            "Choco chip cookies, caramel popcorn,\nfruit chews and mini brownies.",
        image:
            "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=900&q=85&auto=format&fit=crop",
        price: "₹449",
        items: "05",
        minimum: "10 Boxes",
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
            staggerChildren: 0.14,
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

/* -------------------------------------------------------
   CURATED FAVOURITE CARD
------------------------------------------------------- */

function FavouriteCard({ item }) {
    const details = [
        { Icon: AttachMoneyIcon, label: "PRICE", value: item.price },
        { Icon: LayersOutlinedIcon, label: "ITEMS", value: item.items },
        {
            Icon: ShoppingBagOutlinedIcon,
            label: "MINIMUM",
            value: item.minimum,
        },
    ];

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
                    width: {
                        xs: "100% !important",
                        sm: "450px !important",
                    },
                    maxWidth: "450px !important",
                    mx: "auto !important",
                    height: {
                        xs: "340px",
                        sm: "360px",
                        lg: "500px",
                    },
                    position: "relative",
                    boxSizing: "border-box",
                    borderRadius: {
                        xs: "16px",
                        md: "20px",
                    },
                    border: "1px solid #F0D6D9",
                    backgroundColor: "#F5F5F1",
                    overflow: "visible",
                    cursor: "pointer",
                    transition:
                        "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.4s ease",

                    "&:hover": {
                        transform: "translateY(-24px)",
                        borderColor: "transparent",
                        boxShadow: "0px 18px 36px rgba(85, 0, 17, 0.16)",
                    },

                    "&:hover .default-card-view": {
                        opacity: 0,
                        visibility: "hidden",
                        transform: "scale(0.98)",
                    },

                    "&:hover .hover-card-view": {
                        opacity: 1,
                        visibility: "visible",
                    },

                    "&:hover .hover-bg-layer": {
                        transform: "scale(1.06)",
                    },

                    "&:hover .hover-content-layer": {
                        opacity: 1,
                        transform: "translateY(-50%)",
                    },
                }}
            >
                {/* =====================================================
                    DEFAULT STATE
                ====================================================== */}
                <Box
                    className="default-card-view"
                    sx={{
                        position: "absolute",
                        inset: 0,
                        opacity: 1,
                        visibility: "visible",
                        transform: "scale(1)",
                        transition:
                            "opacity 0.35s ease, visibility 0.35s ease, transform 0.35s ease",
                    }}
                >
                    {/* TOP SNACK IMAGE */}
                    <Box
                        sx={{
                            position: "absolute",
                            top: {
                                xs: "14px",
                                sm: "16px",
                                lg: "18px",
                            },
                            left: {
                                xs: "14px",
                                sm: "16px",
                                lg: "20px",
                            },
                            right: {
                                xs: "14px",
                                sm: "16px",
                                lg: "20px",
                            },
                            height: {
                                xs: "125px",
                                sm: "140px",
                                lg: "152px",
                            },
                            borderRadius: {
                                xs: "12px",
                                md: "16px",
                            },
                            backgroundImage: `url("${item.image}")`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                        }}
                    />

                    {/* CARD CONTENT */}
                    <Box
                        sx={{
                            position: "absolute",
                            top: {
                                xs: "150px",
                                sm: "170px",
                                lg: "186px",
                            },
                            left: {
                                xs: "12px",
                                sm: "16px",
                                lg: "20px",
                            },
                            right: {
                                xs: "12px",
                                sm: "16px",
                                lg: "20px",
                            },
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontWeight: 300,
                                fontStyle: "normal",
                                fontSize: {
                                    xs: "17px",
                                    sm: "18px",
                                    lg: "20px",
                                },
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                textAlign: "center",
                                color: "#000000",
                            }}
                        >
                            {item.title}
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "'Source Serif 4', serif",
                                fontWeight: 400,
                                fontStyle: "normal",
                                fontSize: "14px",
                                lineHeight: "100%",
                                letterSpacing: "0.30em",
                                textAlign: "center",
                                textTransform: "uppercase",
                                color: "#00000080",
                                mt: {
                                    xs: "6px !important",
                                    md: "8px !important",
                                },
                                whiteSpace: "pre-line",
                            }}
                        >
                            {item.subtitle}
                        </Typography>

                        {/* DETAILS ROW */}
                        <Box
                            sx={{
                                width: "100%",
                                boxSizing: "border-box",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                px: {
                                    xs: "4px !important",
                                    sm: "8px !important",
                                },
                                mt: {
                                    xs: "16px !important",
                                    sm: "20px !important",
                                    lg: "24px !important",
                                },
                                gap: {
                                    xs: "5px",
                                    sm: "8px",
                                },
                            }}
                        >
                            {details.map(({ Icon, label, value }, i) => (
                                <Fragment key={label}>
                                    {i !== 0 && (
                                        <Box
                                            sx={{
                                                width: "1px",
                                                height: {
                                                    xs: "26px",
                                                    md: "32px",
                                                },
                                                backgroundColor: "#D5D0D0",
                                                flexShrink: 0,
                                            }}
                                        />
                                    )}

                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: {
                                                xs: "5px",
                                                sm: "7px",
                                                lg: "10px",
                                            },
                                            minWidth: 0,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: {
                                                    xs: "18px",
                                                    sm: "20px",
                                                    lg: "22px",
                                                },
                                                height: {
                                                    xs: "18px",
                                                    sm: "20px",
                                                    lg: "22px",
                                                },
                                                minWidth: {
                                                    xs: "18px",
                                                    sm: "20px",
                                                    lg: "22px",
                                                },
                                                borderRadius: "50%",
                                                backgroundColor: "#650018",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <Icon
                                                sx={{
                                                    fontSize: {
                                                        xs: "11px",
                                                        md: "13px",
                                                    },
                                                    color: "#FFFFFF",
                                                }}
                                            />
                                        </Box>

                                        <Box
                                            sx={{
                                                textAlign: "left",
                                                minWidth: 0,
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontFamily:
                                                        "'Source Serif 4', serif",
                                                    fontWeight: 300,
                                                    fontStyle: "normal",
                                                    fontSize: "12px",
                                                    lineHeight: "100%",
                                                    letterSpacing: "0.30em",
                                                    textTransform: "uppercase",
                                                    color: "#333333",
                                                }}
                                            >
                                                {label}
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontFamily:
                                                        "'Source Serif 4', serif",
                                                    fontWeight: 300,
                                                    fontStyle: "normal",
                                                    fontSize: {
                                                        xs: "13px",
                                                        sm: "14px",
                                                        lg: "15px",
                                                    },
                                                    lineHeight: "100%",
                                                    letterSpacing: "0%",
                                                    color: "#292323",
                                                    mt: {
                                                        xs: "6px !important",
                                                        md: "10px !important",
                                                    },
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                {value}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Fragment>
                            ))}
                        </Box>
                    </Box>

                    {/* DEFAULT BOTTOM PILL BUTTON */}
                    <Button
                        sx={{
                            position: "absolute",
                            bottom: {
                                xs: "-15px",
                                md: "-16px",
                            },
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: {
                                xs: "135px",
                                sm: "150px",
                                lg: "165px",
                            },
                            height: {
                                xs: "36px",
                                sm: "40px",
                                lg: "42px",
                            },
                            borderRadius: "30px",
                            backgroundColor: "#4F1524",
                            color: "#FFFFFF",
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: {
                                xs: "13px",
                                sm: "14px",
                                lg: "15px",
                            },
                            fontWeight: 400,
                            textTransform: "none",
                            whiteSpace: "nowrap",
                            transition: "all 0.3s ease",
                            "&:hover": {
                                backgroundColor: "#850022 !important",
                                color: "#FFFFFF !important",
                            },
                        }}
                    >
                        Add To Cart
                    </Button>
                </Box>

                {/* =====================================================
                    HOVER STATE
                ====================================================== */}
                <Box
                    className="hover-card-view"
                    sx={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: {
                            xs: "16px",
                            md: "20px",
                        },
                        overflow: "hidden",
                        opacity: 0,
                        visibility: "hidden",
                        transition: "opacity 0.4s ease, visibility 0.4s ease",
                    }}
                >
                    {/* FULL-BLEED BACKGROUND IMAGE WITH SUBTLE ZOOM */}
                    <Box
                        className="hover-bg-layer"
                        sx={{
                            position: "absolute",
                            inset: 0,
                            backgroundImage: `url("${HOVER_BG_IMAGE}")`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                            transform: "scale(1)",
                            transition:
                                "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                    />

                    {/* CENTERED WHITE TYPOGRAPHY & CREAM BUTTON */}
                    <Box
                        className="hover-content-layer"
                        sx={{
                            position: "absolute",
                            left: {
                                xs: "12px",
                                md: "15px",
                            },
                            right: {
                                xs: "12px",
                                md: "15px",
                            },
                            top: "50%",
                            opacity: 0,
                            transform: "translateY(calc(-50% + 14px))",
                            transition:
                                "opacity 0.4s ease 0.06s, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.06s",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontWeight: 500,
                                fontStyle: "normal",
                                fontSize: {
                                    xs: "17px",
                                    sm: "18px",
                                    lg: "20px",
                                },
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                textAlign: "center",
                                color: "#FFFFFF",
                            }}
                        >
                            {item.title}
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "'Source Serif 4', serif",
                                fontWeight: 300,
                                fontStyle: "normal",
                                fontSize: {
                                    xs: "13px",
                                    sm: "13.5px",
                                    lg: "14px",
                                },
                                lineHeight: "130%",
                                letterSpacing: "0%",
                                textAlign: "center",
                                color: "#FFFFFF",
                                mt: {
                                    xs: "12px !important",
                                    md: "15px !important",
                                },
                                whiteSpace: "pre-line",
                                maxWidth: "100%",
                            }}
                        >
                            {item.hoverSubtitle}
                        </Typography>

                        <Button
                            sx={{
                                position: {
                                    xs: "relative",
                                    md: "absolute",
                                },
                                top: {
                                    xs: "auto",
                                    md: "84px",
                                },
                                mt: {
                                    xs: "18px !important",
                                    md: "0px !important",
                                },
                                width: {
                                    xs: "85%",
                                    sm: "88%",
                                },
                                maxWidth: "260px",
                                height: {
                                    xs: "38px",
                                    md: "42px",
                                },
                                borderRadius: "30px",
                                backgroundColor: "#FDF6F0",
                                color: "#292323",
                                fontFamily: "Alga, serif",
                                fontSize: {
                                    xs: "15px",
                                    md: "16px",
                                },
                                fontWeight: 400,
                                textTransform: "none",
                                transition:
                                    "background-color 0.25s ease, transform 0.25s ease",
                                "&:hover": {
                                    backgroundColor: "#F2EAEA",
                                    transform: "scale(1.02)",
                                },
                            }}
                        >
                            Add To Cart
                        </Button>
                    </Box>
                </Box>
            </Box>
        </motion.div>
    );
}

export default function Section5() {
    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                backgroundColor: "#FDF6F0",
                backgroundSize: "12px 12px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                pt: {
                    xs: "48px !important",
                    sm: "56px !important",
                    md: "64px !important",
                },
                pb: {
                    xs: "48px !important",
                    sm: "56px !important",
                    md: "64px !important",
                },
                mt: "0px !important",
                mb: "0px !important",
                overflow: "hidden",
                boxSizing: "border-box",
            }}
        >
            <Container
                maxWidth={false}
                disableGutters
                sx={{
                    width: "100%",
                    boxSizing: "border-box",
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
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            mb: {
                                xs: "28px !important",
                                sm: "34px !important",
                                md: "40px !important",
                            },
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontWeight: 500,
                                fontStyle: "normal",
                                fontSize: {
                                    xs: "24px",
                                    sm: "32px",
                                    md: "50px",
                                },
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                color: "#550011",
                                textTransform: "uppercase",
                                mt: "0px !important",
                                mb: {
                                    xs: "8px !important",
                                    md: "12px !important",
                                },
                                textAlign: "center",
                            }}
                        >
                            CURATED FAVOURITES
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "'Source Serif 4', serif",
                                fontWeight: 300,
                                fontStyle: "normal",
                                fontSize: "14px",
                                lineHeight: "130%",
                                letterSpacing: "0%",
                                color: "#333333",
                                maxWidth: "600px",
                                width: "100%",
                                mx: "auto !important",
                                textAlign: "center",
                                display: "block",
                                px: {
                                    xs: "5px !important",
                                    md: "0px !important",
                                },
                            }}
                        >
                            Six boxes we return to again and again. Each is
                            assembled by hand, packed for freshness and finished
                            with a gold-edged lid.
                        </Typography>
                    </Box>
                </motion.div>

                {/* CARDS GRID WITH 5PX GAP */}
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
                                sm: "repeat(2, auto)",
                                md: "repeat(3, auto)",
                            },
                            justifyContent: "center",
                            gap: {
                                xs: "24px !important",
                                sm: "15px !important",
                            },
                            alignItems: "stretch",
                        }}
                    >
                        {favourites.map((item) => (
                            <FavouriteCard key={item.title} item={item} />
                        ))}
                    </Box>
                </motion.div>

                {/* VIEW ALL BUTTON */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    style={{ width: "100%" }}
                >
                    <Button
                        fullWidth
                        sx={{
                            mt: {
                                xs: "36px !important",
                                sm: "40px !important",
                                md: "44px !important",
                            },
                            height: {
                                xs: "42px",
                                md: "48px",
                            },
                            border: "1px solid #E4DCDC",
                            borderRadius: "30px",
                            color: "#292323",
                            fontFamily: "Alga, serif",
                            fontWeight: 400,
                            fontSize: {
                                xs: "14px",
                                md: "16px",
                            },
                            textTransform: "none",
                            backgroundColor: "rgba(255,255,255,0.5)",
                            transition: "all 0.3s ease",
                            "&:hover": {
                                backgroundColor: "#4F1524",
                                borderColor: "#4F1524",
                                color: "#FFFFFF",
                                boxShadow: "0px 4px 12px rgba(79,21,36,0.20)",
                            },
                        }}
                    >
                        View All Curated Favourites
                    </Button>
                </motion.div>
            </Container>
        </Box>
    );
}