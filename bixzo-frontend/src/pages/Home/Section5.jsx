"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
    Alert,
    Box,
    Typography,
    Button,
    CircularProgress,
    Container,
    Paper,
    Snackbar,
} from "@mui/material";

import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { productBoxService } from "@/api/productBoxService";
import { cartService } from "@/api/cartService";
import { authService, getApiErrorMessage } from "@/api/authService";
import { useCart } from "@/context/CartContext";
import { useSelectedCity } from "@/components/BoxPage/useProductBoxCatalog";

const HOVER_BG_IMAGE = "/section5.svg";
const CURATED_CATEGORY_SLUG = "curated-boxes";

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

function mapCuratedBoxToCard(box) {
    const subtitleParts = [box.type, box.subcategory]
        .map((val) => String(val || "").trim())
        .filter(Boolean);

    const uniqueSubtitleParts = [];
    subtitleParts.forEach((part) => {
        if (
            !uniqueSubtitleParts.some(
                (existing) => existing.toLowerCase() === part.toLowerCase()
            )
        ) {
            uniqueSubtitleParts.push(part);
        }
    });

    const subtitle =
        uniqueSubtitleParts.length > 0
            ? uniqueSubtitleParts.join(" · ").toUpperCase()
            : "CURATED BOX";

    const itemNames = Array.isArray(box.boxItems)
        ? box.boxItems.map((entry) => entry?.name).filter(Boolean)
        : [];

    const hoverSubtitle =
        box.shortDescription ||
        box.description ||
        (itemNames.length > 0
            ? itemNames.join(", ")
            : "Handcrafted snack box assembled for freshness.");

    const rawCount =
        Array.isArray(box.boxItems) && box.boxItems.length > 0
            ? box.boxItems.length
            : box.items_count ?? box.item_count ?? box.total_items;

    const items =
        rawCount != null && Number.isFinite(Number(rawCount)) && Number(rawCount) > 0
            ? String(Number(rawCount)).padStart(2, "0")
            : "--";

    const minQty =
        box.min_order_qty ?? box.minimum_quantity ?? box.min_quantity ?? 10;

    return {
        id: box.id,
        title: box.title || box.name || "Curated Box",
        subtitle,
        hoverSubtitle,
        image: box.image || "/curated.svg",
        price: `₹${Number.isFinite(Number(box.price)) ? Number(box.price) : 0}`,
        items,
        minimum: `${minQty} Boxes`,
        box,
    };
}


function FavouriteCard({ item, adding, onAdd, onSelect }) {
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
                onClick={onSelect}
                sx={{
                    width: {
                        xs: "100% !important",
                        sm: "400px !important",
                    },
                    maxWidth: "400px !important",
                    mx: "auto !important",
                    height: {
                        xs: "340px",
                        sm: "360px",
                        lg: "400px",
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
                                maxWidth: "100%",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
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
                                maxWidth: "100%",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                            }}
                        >
                            {item.subtitle}
                        </Typography>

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

                    <Button
                        onClick={onAdd}
                        disabled={adding}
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
                        {adding ? "Adding..." : "Add To Cart"}
                    </Button>
                </Box>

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
                                display: "-webkit-box",
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                            }}
                        >
                            {item.hoverSubtitle}
                        </Typography>

                        <Button
                            onClick={onAdd}
                            disabled={adding}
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
                            {adding ? "Adding..." : "Add To Cart"}
                        </Button>
                    </Box>
                </Box>
            </Box>
        </motion.div>
    );
}

export default function Section5() {
    const router = useRouter();
    const { addToCart } = useCart();
    const selectedCity = useSelectedCity();

    const [favourites, setFavourites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState("");
    const [retryToken, setRetryToken] = useState(0);
    const [addingProductId, setAddingProductId] = useState(null);
    const [cartPopup, setCartPopup] = useState({
        open: false,
        type: "success",
        message: "",
        requiresLogin: false,
    });

    useEffect(() => {
        const controller = new AbortController();
        let active = true;

        queueMicrotask(() => {
            if (!active) return;
            setLoading(true);
            setErrorMsg("");

            const params = {
                category: CURATED_CATEGORY_SLUG,
                page: 1,
                limit: 3,
            };
            if (selectedCity) {
                params.city = selectedCity;
            }

            productBoxService
                .getProductBoxes(params, { signal: controller.signal })
                .then((result) => {
                    if (!active) return;
                    setFavourites((result.items || []).map(mapCuratedBoxToCard));
                    setErrorMsg("");
                })
                .catch((err) => {
                    if (
                        !active ||
                        err?.name === "CanceledError" ||
                        err?.code === "ERR_CANCELED"
                    ) {
                        return;
                    }
                    setErrorMsg(
                        getApiErrorMessage(err, "Unable to load curated boxes.")
                    );
                    setFavourites([]);
                })
                .finally(() => {
                    if (active) {
                        setLoading(false);
                    }
                });
        });

        return () => {
            active = false;
            controller.abort();
        };
    }, [retryToken, selectedCity]);

    const handleRetry = () => {
        setLoading(true);
        setErrorMsg("");
        setRetryToken((prev) => prev + 1);
    };

    const handleClosePopup = (_, reason) => {
        if (reason === "clickaway") return;
        setCartPopup((prev) => ({ ...prev, open: false }));
    };

    const handleSelectProduct = (item) => {
        const product = item.box || item;
        if (typeof window !== "undefined") {
            const selected = {
                ...product,
                category: product.category || "Curated Boxes",
                source: "box",
            };
            localStorage.setItem("selectedProduct", JSON.stringify(selected));
            sessionStorage.setItem("selectedProduct", JSON.stringify(selected));
        }
        router.push(
            `/Product/${encodeURIComponent(
                item.id
            )}?source=box&category=${encodeURIComponent(CURATED_CATEGORY_SLUG)}`
        );
    };

    const handleAdd = async (event, item) => {
        event.stopPropagation();
        const product = item.box || item;
        if (addingProductId === item.id) return;

        if (!authService.isAuthenticated()) {
            setCartPopup({
                open: true,
                type: "error",
                message: "Please login to add items to your cart.",
                requiresLogin: true,
            });
            return;
        }

        try {
            setAddingProductId(item.id);

            await cartService.addCartItem({
                item_type: product.item_type || "BIXZO_PRODUCT",
                reference_id: item.id,
                quantity: 1,
            });

            addToCart(product, 1);

            setCartPopup({
                open: true,
                type: "success",
                message: "ADDED to cart",
                requiresLogin: false,
            });
        } catch (err) {
            setCartPopup({
                open: true,
                type: "error",
                message: getApiErrorMessage(err, "Failed to add item to cart."),
                requiresLogin: err?.response?.status === 401,
            });
        } finally {
            setAddingProductId(null);
        }
    };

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

                {loading ? (
                    <Box
                        sx={{
                            minHeight: { xs: "340px", sm: "360px", lg: "400px" },
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <CircularProgress size={34} sx={{ color: "#4F1524" }} />
                    </Box>
                ) : errorMsg ? (
                    <Box
                        sx={{
                            minHeight: { xs: "260px", md: "320px" },
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "12px",
                            textAlign: "center",
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "'Source Serif 4', serif",
                                fontSize: "15px",
                                color: "#7A1626",
                            }}
                        >
                            {errorMsg}
                        </Typography>
                        <Button
                            onClick={handleRetry}
                            variant="outlined"
                            sx={{
                                borderRadius: "30px",
                                borderColor: "#4F1524",
                                color: "#4F1524",
                                textTransform: "none",
                                px: "22px",
                                "&:hover": {
                                    bgcolor: "#4F1524",
                                    color: "#FFFFFF",
                                    borderColor: "#4F1524",
                                },
                            }}
                        >
                            Retry
                        </Button>
                    </Box>
                ) : favourites.length === 0 ? (
                    <Box
                        sx={{
                            minHeight: { xs: "220px", md: "260px" },
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: "20px",
                                color: "#5E5E5E",
                            }}
                        >
                            No curated boxes available right now.
                        </Typography>
                    </Box>
                ) : (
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
                                    sm: "50px !important",
                                },
                                alignItems: "stretch",
                            }}
                        >
                            {favourites.map((item) => (
                                <FavouriteCard
                                    key={item.id}
                                    item={item}
                                    adding={addingProductId === item.id}
                                    onAdd={(event) => handleAdd(event, item)}
                                    onSelect={() => handleSelectProduct(item)}
                                />
                            ))}
                        </Box>
                    </motion.div>
                )}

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
                        component={Link}
                        href="/boxes/curated"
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
                            textDecoration: "none",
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

            <Snackbar
                open={Boolean(cartPopup.open)}
                autoHideDuration={3000}
                onClose={handleClosePopup}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                {cartPopup.type === "success" ? (
                    <Paper
                        elevation={6}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            px: "20px !important",
                            py: "12px !important",
                            borderRadius: "14px",
                            backgroundColor: "#FFFFFF",
                            border: "1px solid #22C55E",
                            boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.14)",
                        }}
                    >
                        <CheckCircleIcon sx={{ color: "#16A34A", fontSize: 22 }} />
                        <Typography
                            sx={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: "17px",
                                fontWeight: 600,
                                color: "#1B1B1B",
                                lineHeight: 1.2,
                            }}
                        >
                            {cartPopup.message}
                        </Typography>
                    </Paper>
                ) : (
                    <Alert
                        severity="error"
                        onClose={handleClosePopup}
                        action={
                            cartPopup.requiresLogin ? (
                                <Button
                                    color="inherit"
                                    size="small"
                                    onClick={() => router.push("/login?redirect=/")}
                                >
                                    Login
                                </Button>
                            ) : null
                        }
                        sx={{
                            borderRadius: "12px",
                            boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.14)",
                        }}
                    >
                        {cartPopup.message}
                    </Alert>
                )}
            </Snackbar>
        </Box>
    );
}
