"use client";

import React from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Stack,
  Chip,
  Breadcrumbs,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAlt";
import SpaIcon from "@mui/icons-material/Spa";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";

const collections = [
  {
    id: "kids",
    title: "Kids Snack Boxes",
    subtitle: "Little Smiles, Big Joy!",
    tagline: "100% Kid-Approved & Allergen Safe",
    description:
      "Vibrant bento boxes packed with fruit gummies, mini cookies, cheese coins, real fruit juice, and fun collectible toys.",
    startingAt: "₹299",
    href: "/boxes/kids",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=85",
    icon: SentimentSatisfiedAltIcon,
    accent: "#E7A9B3",
    badge: "Popular for Birthdays",
    itemsCount: "8 Curated Boxes",
  },
  {
    id: "healthy",
    title: "Healthy & Wellness Boxes",
    subtitle: "Mindful Munching",
    tagline: "100% Roasted · 0g Added Sugar",
    description:
      "Nourishing, dietitian-crafted selections of roasted ancient grains, energy balls, trail mixes, and plant-based protein.",
    startingAt: "₹429",
    href: "/boxes/healthy",
    image:
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&auto=format&fit=crop&q=85",
    icon: SpaIcon,
    accent: "#81C784",
    badge: "Dietitian Certified",
    itemsCount: "8 Curated Boxes",
  },
  {
    id: "premium",
    title: "Premium Luxury Boxes",
    subtitle: "Gifting & Celebrations Elevated",
    tagline: "Belgian Truffles · Antep Baklava · Gold Nuts",
    description:
      "Imperial handcrafted confections, gilded dry fruits, and single-origin chocolate presented in rigid velvet keepsake chests.",
    startingAt: "₹999",
    href: "/boxes/premium",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&auto=format&fit=crop&q=85",
    icon: CardGiftcardIcon,
    accent: "#FCD878",
    badge: "Royal Luxury",
    itemsCount: "8 Curated Boxes",
  },
  {
    id: "normal",
    title: "Everyday Favourites (Normal Boxes)",
    subtitle: "Comfort in Every Bite",
    tagline: "Pocket-Friendly Crunch · 4 PM Chai Companions",
    description:
      "Crowd-pleasing classic savory chips, Osmania butter biscuits, roasted chana, and cold brews curated for daily gatherings.",
    startingAt: "₹199",
    href: "/boxes/normal",
    image:
      "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800&auto=format&fit=crop&q=85",
    icon: LocalOfferIcon,
    accent: "#FFB74D",
    badge: "Best Everyday Value",
    itemsCount: "8 Curated Boxes",
  },
];

export default function BoxesPage() {
  return (
    <>
      <Head>
        <title>BIXZO Boxes | Curated Snack Boxes for Every Moment</title>
        <meta
          name="description"
          content="Explore Bixzo's 4 signature snack box categories: Kids, Healthy, Premium, and Everyday Favourites (Normal). Freshly packed and delivered across Hyderabad & Chennai."
        />
      </Head>

      <Box
        sx={{
          width: "100%",
          display: "flow-root",
          background: {
            xs: "linear-gradient(to bottom, #5C1628 0px, #5C1628 62px, #FFFFFF 62px)",
            md: "linear-gradient(to bottom, #5C1628 0px, #5C1628 72px, #FFFFFF 72px)",
          },
        }}
      >
        {/* Hero Section */}
        <Box
          sx={{
            width: "100%",
            mt: { xs: "62px", md: "72px" },
            pt: { xs: "28px", md: "42px" },
            pb: { xs: "32px", md: "46px" },
            backgroundImage:
              "linear-gradient(135deg, #350006 0%, #550011 50%, #2B0005 100%)",
            color: "#FFFFFF",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative glow */}
          <Box
            sx={{
              position: "absolute",
              top: "-50px",
              right: "5%",
              width: "320px",
              height: "320px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(209, 150, 15, 0.22) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
            {/* Breadcrumb */}
            <Breadcrumbs
              separator={
                <NavigateNextIcon
                  fontSize="small"
                  sx={{ color: "rgba(255, 255, 255, 0.55)" }}
                />
              }
              sx={{ mb: 2 }}
            >
              <Link
                href="/"
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  textDecoration: "none",
                  fontSize: "13px",
                  fontFamily: "Delight, sans-serif",
                }}
              >
                Home
              </Link>
              <Typography
                sx={{
                  color: "#FCD878",
                  fontSize: "13px",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 600,
                }}
              >
                BIXZO Boxes
              </Typography>
            </Breadcrumbs>

            <Chip
              icon={<AutoAwesomeIcon sx={{ fontSize: "15px !important", color: "#350006" }} />}
              label="Signature Curations"
              sx={{
                backgroundColor: "#FCD878",
                color: "#350006",
                fontWeight: 700,
                fontSize: "11px",
                fontFamily: "Delight, sans-serif",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                mb: 2,
              }}
            />

            <Typography
              variant="h1"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "28px", sm: "36px", md: "42px" },
                fontWeight: 400,
                lineHeight: 1.15,
                color: "#FFFFFF",
                mb: 1.5,
              }}
            >
              BIXZO Snack Boxes
            </Typography>

            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "14px", sm: "15.5px" },
                color: "#FCD878",
                maxWidth: "760px",
                lineHeight: 1.5,
                mb: 3,
              }}
            >
              Four distinctive collections thoughtfully designed for every palate, celebration, and gathering. Choose your flavor profile below.
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                component={Link}
                href="/mixzo"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: "#D1960F",
                  color: "#350006",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  px: 3.5,
                  py: 1.3,
                  borderRadius: "8px",
                  textTransform: "none",
                  "&:hover": { backgroundColor: "#FCD878" },
                }}
              >
                Prefer Custom? Build with MIXZO
              </Button>
              <Button
                component={Link}
                href="/enquiry"
                variant="outlined"
                sx={{
                  color: "#FFFFFF",
                  borderColor: "rgba(255, 255, 255, 0.6)",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 600,
                  fontSize: "14px",
                  px: 3,
                  py: 1.3,
                  borderRadius: "8px",
                  textTransform: "none",
                  "&:hover": { borderColor: "#FFFFFF", backgroundColor: "rgba(255, 255, 255, 0.1)" },
                }}
              >
                Corporate Bulk Enquiry
              </Button>
            </Stack>
          </Container>
        </Box>

        {/* The 4 Collections Grid */}
        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
          <Grid container spacing={{ xs: 3, md: 4 }}>
            {collections.map((col) => {
              const Icon = col.icon;
              return (
                <Grid size={{ xs: 12, md: 6 }} key={col.id}>
                  <Box
                    sx={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "18px",
                      border: "1px solid #F0D6D9",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                      boxShadow: "0 4px 20px rgba(53, 0, 6, 0.05)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: "0 14px 34px rgba(53, 0, 6, 0.14)",
                        borderColor: "#D1960F",
                      },
                    }}
                  >
                    {/* Top Image */}
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        height: { xs: "220px", sm: "260px" },
                        backgroundColor: "#F9F9F7",
                      }}
                    >
                      <Image
                        src={col.image}
                        alt={col.title}
                        fill
                        sizes="(max-width: 900px) 100vw, 50vw"
                        style={{ objectFit: "cover" }}
                      />
                      <Box
                        sx={{
                          position: "absolute",
                          top: 14,
                          left: 14,
                          backgroundColor: "#550011",
                          color: "#FCD878",
                          fontFamily: "Delight, sans-serif",
                          fontSize: "11px",
                          fontWeight: 700,
                          px: 1.4,
                          py: 0.4,
                          borderRadius: "4px",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {col.badge}
                      </Box>
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: 14,
                          right: 14,
                          backgroundColor: "rgba(255, 255, 255, 0.94)",
                          color: "#350006",
                          fontFamily: "Delight, sans-serif",
                          fontSize: "12px",
                          fontWeight: 700,
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "6px",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                        }}
                      >
                        Starting from {col.startingAt}
                      </Box>
                    </Box>

                    {/* Card Content */}
                    <Box sx={{ p: { xs: 3, sm: 3.5 }, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                        <Box
                          sx={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "8px",
                            backgroundColor: "#550011",
                            color: "#FCD878",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon sx={{ fontSize: 20 }} />
                        </Box>
                        <Box>
                          <Typography
                            sx={{
                              fontFamily: "Delight, sans-serif",
                              fontSize: "12px",
                              fontWeight: 700,
                              color: "#7A1626",
                              textTransform: "uppercase",
                              letterSpacing: "0.08em",
                            }}
                          >
                            {col.subtitle}
                          </Typography>
                          <Typography
                            sx={{
                              fontFamily: "Delight, sans-serif",
                              fontSize: "11px",
                              color: "#777",
                            }}
                          >
                            {col.itemsCount}
                          </Typography>
                        </Box>
                      </Stack>

                      <Typography
                        variant="h2"
                        sx={{
                          fontFamily: "Alga, serif",
                          fontSize: { xs: "24px", sm: "28px" },
                          fontWeight: 400,
                          color: "#350006",
                          mb: 1,
                        }}
                      >
                        {col.title}
                      </Typography>

                      <Typography
                        sx={{
                          fontFamily: "Delight, sans-serif",
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "#D1960F",
                          mb: 1.5,
                        }}
                      >
                        {col.tagline}
                      </Typography>

                      <Typography
                        sx={{
                          fontFamily: "Delight, sans-serif",
                          fontSize: "14px",
                          color: "#555",
                          lineHeight: 1.6,
                          mb: 3,
                          flexGrow: 1,
                        }}
                      >
                        {col.description}
                      </Typography>

                      <Button
                        component={Link}
                        href={col.href}
                        variant="contained"
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                          backgroundColor: "#550011",
                          color: "#FFFFFF",
                          fontFamily: "Delight, sans-serif",
                          fontWeight: 700,
                          fontSize: "14px",
                          py: 1.2,
                          borderRadius: "8px",
                          textTransform: "none",
                          "&:hover": {
                            backgroundColor: "#350006",
                          },
                        }}
                      >
                        Explore {col.title} →
                      </Button>
                    </Box>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>
    </>
  );
}
