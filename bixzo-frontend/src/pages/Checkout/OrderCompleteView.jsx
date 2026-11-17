"use client";

import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { PRIMARY } from "./checkoutStyles";

export default function OrderCompleteView({
    addressData = {},
    deliveryData = {},
    paymentType = "",
    formatDate = (d) => d || "",
    items = [],
    subtotal = 0,
    shipping = 0,
    discount = 0,
    total = 0,
}) {
    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                backgroundColor: "#FFF9F9",
                px: {
                    xs: "12px !important",
                    sm: "25px !important",
                    md: "25px !important",
                },
                py: { xs: "25px !important", md: "40px !important" },
                boxSizing: "border-box",
                mt: { xs: "65px !important", sm: "80px !important", md: "100px !important" },
            }}
        >
            {/* SUCCESS ICON */}
            <Box
                sx={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: PRIMARY,
                    color: "#FFFFFF",
                    display: "grid",
                    placeItems: "center",
                    mx: "auto !important",
                    mb: { xs: "14px !important", md: "18px !important" },
                    fontSize: "24px",
                }}
            >
                ✓
            </Box>

            {/* THANK YOU HEADING */}
            <Typography
                sx={{
                    fontFamily: "Alga",
                    fontSize: {
                        xs: "18px",

                        md: "40px",
                    },
                    fontWeight: 400,
                    fontStyle: "normal",
                    lineHeight: { xs: "115%", md: "100%" },
                    color: "#171313",
                    textAlign: "center",
                    m: "0px !important",
                }}
            >
                THANK YOU FOR ORDERING WITH BIXZO!
            </Typography>

            <Typography
                sx={{
                    fontFamily: "Delight",
                    fontSize: { xs: "11px", md: "16px" },
                    fontWeight: 400,
                    color: "#999393",
                    lineHeight: "130%",
                    textAlign: "center",
                    mt: "8px !important",
                    mb: "0px !important",
                }}
            >
                Your order has been placed successfully. We're excited to
                <br />
                make your occasion a little more delicious!
            </Typography>

            {/* ORDER INFORMATION */}
            <Box
                sx={{
                    mt: { xs: "22px !important", md: "35px !important" },
                    p: {
                        xs: "15px !important",
                        sm: "20px !important",
                        md: "25px !important",
                    },
                    borderRadius: "12px",
                    backgroundColor: "#FFE1E5",
                    display: { xs: "grid", sm: "flex" },
                    gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "unset" },
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: { xs: "14px", md: "20px" },
                    boxSizing: "border-box",
                }}
            >
                {[
                    ["Order Id", "#77829232"],
                    ["Deliver City", addressData?.city || ""],
                    ["Order Date", "25-Nov-2026"],
                    ["Delivery Date", formatDate ? formatDate(deliveryData?.date) : ""],
                    ["Delivery Time", deliveryData?.timeSlot || ""],
                    ["Payment Type", paymentType],
                ].map(([label, value]) => (
                    <Box key={label}>
                        <Typography
                            sx={{
                                fontFamily: "Alga, serif",
                                fontSize: {
                                    xs: "16px",
                                    sm: "18px",
                                    md: "20px",
                                },
                                fontWeight: 400,
                                fontStyle: "normal",
                                color: "#550011",
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                m: "0px !important",
                            }}
                        >
                            {label}
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "Delight, sans-serif",
                                fontSize: {
                                    xs: "13px",
                                    sm: "14px",
                                    md: "16px",
                                },
                                fontWeight: 600,
                                fontStyle: "normal",
                                color: "#550011",
                                lineHeight: "100%",
                                letterSpacing: "0%",
                                mt: "6px !important",
                                mb: "0px !important",
                            }}
                        >
                            {value}
                        </Typography>
                    </Box>
                ))}

                {/* DOWNLOAD INVOICE */}
                <Button
                    onClick={() => window.print()}
                    sx={{
                        gridColumn: { xs: "1 / -1", sm: "unset" },
                        width: { xs: "100%", sm: "auto" },
                        minWidth: "145px",
                        height: "35px",
                        backgroundColor: PRIMARY,
                        color: "#FFFFFF",
                        borderRadius: "25px",
                        fontFamily: "Delight",
                        fontSize: "10px",
                        fontWeight: 400,
                        textTransform: "none",
                        px: "18px !important",
                        py: "8px !important",
                        "&:hover": {
                            backgroundColor: PRIMARY,
                        },
                    }}
                >
                    Download Invoice
                </Button>
            </Box>

            {/* ORDER DETAILS */}
            <Box
                sx={{
                    width: "100%",
                    backgroundColor: "#FFFFFF",
                    borderRadius: "15px",
                    mt: { xs: "18px !important", md: "25px !important" },
                    p: {
                        xs: "14px !important",
                        sm: "20px !important",
                    },
                    boxSizing: "border-box",
                }}
            >
                {/* ORDER DETAILS HEADER */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: { xs: "space-between", sm: "flex-start" },
                        gap: "10px",
                        mb: { xs: "15px !important", md: "20px !important" },
                        flexWrap: "wrap",
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily: "Delight",
                            fontSize: { xs: "13px", md: "14px" },
                            fontWeight: 500,
                            color: "#171313",
                            m: "0px !important",
                        }}
                    >
                        Order Details
                    </Typography>

                    <Button
                        sx={{
                            minWidth: "auto",
                            height: "23px",
                            border: "1px solid #DDDDDD",
                            borderRadius: "5px",
                            color: "#171313",
                            fontFamily: "Delight",
                            fontSize: "9px",
                            fontWeight: 400,
                            textTransform: "none",
                            px: "9px !important",
                            py: "3px !important",
                        }}
                    >
                        View my orders
                    </Button>
                </Box>

                {/* PRODUCTS AND ORDER SUMMARY */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "minmax(0, 2fr) minmax(230px, 0.95fr)",
                        },
                        gap: "13px",
                        alignItems: "start",
                    }}
                >
                    {/* PRODUCT LIST */}
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, minmax(0, 1fr))",
                            },
                            gap: "9px",
                        }}
                    >
                        {items.map((item, index) => (
                            <Box
                                key={item.id}
                                sx={{
                                    width: "100%",
                                    minHeight: "69px",
                                    border: "1px solid #E8E1E1",
                                    borderRadius: "8px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: { xs: "10px", md: "12px" },
                                    p: "10px !important",
                                    boxSizing: "border-box",
                                }}
                            >
                                {/* PRODUCT IMAGE */}
                                <Box
                                    component="img"
                                    src={item.image}
                                    alt={item.name}
                                    sx={{
                                        width: { xs: "44px", md: "48px" },
                                        height: { xs: "44px", md: "48px" },
                                        minWidth: { xs: "44px", md: "48px" },
                                        borderRadius: "50%",
                                        objectFit: "cover",
                                    }}
                                />

                                {/* PRODUCT DETAILS */}
                                <Box
                                    sx={{
                                        flex: 1,
                                        minWidth: 0,
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontFamily: "Delight, sans-serif",
                                            fontSize: {
                                                xs: "13px",
                                                sm: "14px",
                                                md: "16px",
                                            },
                                            fontWeight: 500,
                                            fontStyle: "normal",
                                            color: "#171313",
                                            lineHeight: "100%",
                                            letterSpacing: "0%",
                                            m: "0px !important",
                                        }}
                                    >
                                        {item.name}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily: "Delight, sans-serif",
                                            fontSize: {
                                                xs: "12px",
                                                sm: "13px",
                                                md: "14px",
                                            },
                                            fontWeight: 400,
                                            fontStyle: "normal",
                                            color: "#999393",
                                            lineHeight: "100%",
                                            letterSpacing: "0%",
                                            mt: "5px !important",
                                            mb: "0px !important",
                                        }}
                                    >
                                        A delicious bite
                                        <br />
                                        packed with flavour
                                    </Typography>
                                </Box>

                                {/* PRICE AND QUANTITY */}
                                <Box
                                    sx={{
                                        textAlign: "right",
                                        flexShrink: 0,
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontFamily: "Delight, sans-serif",
                                            fontSize: {
                                                xs: "16px",
                                                sm: "18px",
                                                md: "20px",
                                            },
                                            fontWeight: 400,
                                            fontStyle: "normal",
                                            color: "#171313",
                                            lineHeight: "100%",
                                            letterSpacing: "0%",
                                            textAlign: "right",
                                            m: "0px !important",
                                        }}
                                    >
                                        ₹{Number(item.price || 0).toLocaleString("en-IN")}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily: "Delight, sans-serif",
                                            fontSize: {
                                                xs: "13px",
                                                sm: "14px",
                                                md: "16px",
                                            },
                                            fontWeight: 200,
                                            fontStyle: "normal",
                                            color: "#999393",
                                            lineHeight: "100%",
                                            letterSpacing: "0%",
                                            textAlign: "right",
                                            mt: "6px !important",
                                            mb: "0px !important",
                                        }}
                                    >
                                        Qty: {item.quantity || 1}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>

                    {/* ORDER SUMMARY */}
                    <Box
                        sx={{
                            width: "100%",
                            backgroundColor: "#F8F8F8",
                            borderRadius: "7px",
                            overflow: "hidden",
                        }}
                    >
                        <Box
                            sx={{
                                backgroundColor: PRIMARY,
                                px: "15px !important",
                                py: "14px !important",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: "Delight, sans-serif",
                                    fontSize: {
                                        xs: "16px",
                                        sm: "18px",
                                        md: "20px",
                                    },
                                    fontWeight: 400,
                                    fontStyle: "normal",
                                    color: "#FFFFFF",
                                    lineHeight: "100%",
                                    letterSpacing: "0%",
                                    m: "0px !important",
                                }}
                            >
                                Order Summary
                            </Typography>
                        </Box>

                        {[
                            { label: "Subtotal", amount: subtotal },
                            { label: "Shipping", amount: shipping },
                            { label: "Coupon Discount", amount: discount },
                            { label: "Total", amount: total },
                        ].map((row) => (
                            <Box
                                key={row.label}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    px: "15px !important",
                                    py: "13px !important",
                                    borderBottom:
                                        row.label !== "Total" ? "1px solid #EAEAEA" : "none",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: "Delight, sans-serif",
                                        fontSize: {
                                            xs: "13px",
                                            sm: "14px",
                                            md: "16px",
                                        },
                                        fontWeight: 400,
                                        fontStyle: "normal",
                                        color: "#838383",
                                        lineHeight: "100%",
                                        letterSpacing: "0%",
                                        m: "0px !important",
                                    }}
                                >
                                    {row.label}
                                </Typography>

                                {row.label === "Coupon Discount" ? (
                                    <Box
                                        sx={{
                                            backgroundColor: "#D9FFD9",
                                            borderRadius: "15px",
                                            px: "8px !important",
                                            py: "3px !important",
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontFamily: "Delight, sans-serif",
                                                fontSize: {
                                                    xs: "16px",
                                                    sm: "18px",
                                                    md: "20px",
                                                },
                                                fontWeight: 400,
                                                fontStyle: "normal",
                                                color: "#20A52A",
                                                lineHeight: "100%",
                                                letterSpacing: "0%",
                                                m: "0px !important",
                                            }}
                                        >
                                            -₹{Math.abs(row.amount).toLocaleString("en-IN")}
                                        </Typography>
                                    </Box>
                                ) : (
                                    <Typography
                                        sx={{
                                            fontFamily: "Delight, sans-serif",
                                            fontSize: {
                                                xs: "16px",
                                                sm: "18px",
                                                md: "20px",
                                            },
                                            fontWeight: 400,
                                            fontStyle: "normal",
                                            color: "#171313",
                                            lineHeight: "100%",
                                            letterSpacing: "0%",
                                            m: "0px !important",
                                        }}
                                    >
                                        ₹{row.amount.toLocaleString("en-IN")}
                                    </Typography>
                                )}
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* CONTINUE SHOPPING */}
            <Box
                sx={{
                    mt: "20px !important",
                }}
            >
                <Button
                    sx={{
                        width: { xs: "100%", sm: "auto" },
                        minWidth: "145px",
                        height: "35px",
                        border: "1px solid #E2DADA",
                        borderRadius: "25px",
                        color: "#171313",
                        backgroundColor: "transparent",
                        fontFamily: "Delight",
                        fontSize: "10px",
                        fontWeight: 400,
                        textTransform: "none",
                        px: "16px !important",
                        py: "7px !important",
                        display: "flex",
                        justifyContent: { xs: "center", sm: "space-between" },
                        gap: "15px",
                    }}
                >
                    Continue Shopping
                    <span style={{ fontSize: "15px" }}>→</span>
                </Button>
            </Box>
        </Box>
    );
}