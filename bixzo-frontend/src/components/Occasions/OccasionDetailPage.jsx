"use client";

import React, { useState, useMemo, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import {
  Box,
  Container,
  Grid,
  Snackbar,
  Alert,
  Typography,
  Button,
} from "@mui/material";

import OccasionHero from "./OccasionHero";
import OccasionFilterBar from "./OccasionFilterBar";
import OccasionProductCard from "./OccasionProductCard";
import OccasionDetailModal from "./OccasionDetailModal";
import OccasionFeaturesSection from "./OccasionFeaturesSection";
import OccasionBulkCta from "./OccasionBulkCta";
import OccasionFaqSection from "./OccasionFaqSection";
import { useCart } from "@/context/CartContext";

export default function OccasionDetailPage({ occasion }) {
  const { addToCart } = useCart();
  const boxesSectionRef = useRef(null);

  const [activeTag, setActiveTag] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const [selectedBox, setSelectedBox] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    boxTitle: "",
  });

  const handleScrollToBoxes = () => {
    if (boxesSectionRef.current) {
      boxesSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenDetails = (box) => {
    setSelectedBox(box);
    setModalOpen(true);
  };

  const handleCloseDetails = () => {
    setModalOpen(false);
  };

  const handleAddToCart = (box, quantity = 1) => {
    const product = {
      id: box.id,
      title: box.title,
      name: box.title,
      price: box.price,
      originalPrice: box.originalPrice,
      image: box.image,
      category: occasion ? occasion.title : "Occasions",
      quantity: quantity,
    };
    addToCart(product, quantity);

    setSnackbar({
      open: true,
      message: `Added ${quantity} × "${box.title}" to cart!`,
      boxTitle: box.title,
    });
  };

  // Safe memoization with unconditional call
  const filteredProducts = useMemo(() => {
    if (!occasion || !occasion.products) return [];

    let list = [...occasion.products];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      list = list.filter(
        (box) =>
          box.title.toLowerCase().includes(term) ||
          box.description.toLowerCase().includes(term) ||
          (box.snacks && box.snacks.some((s) => s.toLowerCase().includes(term)))
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return list;
  }, [occasion, searchTerm, sortBy]);

  if (!occasion) {
    return (
      <Container maxWidth="md" sx={{ py: 12, textAlign: "center" }}>
        <Typography
          sx={{
            fontFamily: "Alga, serif",
            fontSize: "28px",
            color: "#350006",
            mb: 2,
          }}
        >
          Occasion Not Found
        </Typography>
        <Button
          component={Link}
          href="/occasions"
          variant="contained"
          sx={{
            backgroundColor: "#550011",
            color: "#FFFFFF",
            fontFamily: "Delight, sans-serif",
            textTransform: "none",
          }}
        >
          Back to All Occasions
        </Button>
      </Container>
    );
  }

  return (
    <>
      <Head>
        <title>{`${occasion.title} Snack Boxes | ${occasion.subtitle} - BIXZO`}</title>
        <meta
          name="description"
          content={`${occasion.title} - ${occasion.subtitle} Dedicated curated snack boxes for ${occasion.title} by BIXZO.`}
        />
      </Head>

      <Box sx={{ width: "100%", backgroundColor: "#FFFFFF" }}>
        {/* Occasion Hero */}
        <OccasionHero
          title={occasion.title}
          subtitle={occasion.subtitle}
          description={occasion.description}
          breadcrumbs={["Occasions", occasion.title]}
          highlightPills={occasion.heroHighlight || []}
          bgGradient="linear-gradient(135deg, #350006 0%, #550011 50%, #2A0005 100%)"
          onScrollToBoxes={handleScrollToBoxes}
        />

        {/* Dedicated Products Showcase Grid */}
        <Container
          maxWidth={false}
          ref={boxesSectionRef}
          sx={{
            width: "100% !important",
            py: { xs: "36px !important", sm: "48px !important", md: "64px !important" },
            px: { xs: "16px !important", sm: "24px !important", md: "36px !important", lg: "48px !important" },
            boxSizing: "border-box !important",
          }}
        >
          {/* Section Heading */}
          <Box sx={{ mb: { xs: "20px !important", sm: "26px !important", md: "32px !important" }, textAlign: "center !important" }}>
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#7A1626",
                mb: "6px !important",
                textAlign: "center !important",
              }}
            >
              Curated For {occasion.title}
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Alga, serif",
                fontSize: { xs: "24px", sm: "30px", md: "34px" },
                color: "#350006",
                fontWeight: 400,
                lineHeight: 1.25,
                textAlign: "center !important",
              }}
            >
              Dedicated Box Selections
            </Typography>
          </Box>

          {/* Filter Bar */}
          <OccasionFilterBar
            tags={[]}
            activeTag={activeTag}
            onTagChange={setActiveTag}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalCount={filteredProducts.length}
          />

          {/* Cards Grid - 3x3 on laptop & big screens, 1x1 on mobile */}
          {filteredProducts.length > 0 ? (
            <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }} sx={{ width: "100% !important", m: "0 auto !important" }}>
              {filteredProducts.map((box) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} key={box.id} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
                  <OccasionProductCard
                    box={box}
                    onAddToCart={handleAddToCart}
                    onOpenDetails={handleOpenDetails}
                  />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box
              sx={{
                textAlign: "center",
                py: { xs: "48px !important", md: "64px !important" },
                px: { xs: "16px !important", md: "24px !important" },
                borderRadius: "14px",
                backgroundColor: "#FAFAF8",
                border: "1px dashed #E6B3B8",
                my: "20px !important",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Alga, serif",
                  fontSize: { xs: "20px", sm: "24px" },
                  color: "#350006",
                  mb: "8px !important",
                }}
              >
                No boxes match your search.
              </Typography>
              <Button
                variant="outlined"
                onClick={() => setSearchTerm("")}
                sx={{
                  color: "#550011",
                  borderColor: "#550011",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 600,
                  textTransform: "none",
                  mt: "16px !important",
                  px: "20px !important",
                  py: "8px !important",
                }}
              >
                Clear Search
              </Button>
            </Box>
          )}
        </Container>

        {/* Occasion Specific Feature Highlights */}
        {occasion.features && occasion.features.length > 0 && (
          <OccasionFeaturesSection
            title={`Why Choose Bixzo for ${occasion.title}`}
            subtitle={`Thoughtfully designed to match the atmosphere, energy, and timing of ${occasion.title}.`}
            features={occasion.features}
          />
        )}

        {/* Bulk Callout Banner for this Occasion */}
        <OccasionBulkCta
          title={`Ordering for ${occasion.title}?`}
          description={`Get dedicated corporate volume rates, complimentary custom branding sleeves, and scheduled venue delivery across Hyderabad & Chennai.`}
          primaryBtnText={`Enquire for ${occasion.title}`}
          primaryBtnHref={`/enquiry?occasion=${occasion.slug}`}
          secondaryBtnText="Build Custom Box (MIXZO)"
          secondaryBtnHref="/mixzo"
        />

        {/* Occasion FAQs */}
        {occasion.faqs && occasion.faqs.length > 0 && (
          <OccasionFaqSection
            title={`${occasion.title} - FAQs`}
            subtitle={`Everything you need to know about planning snack catering for ${occasion.title}.`}
            faqs={occasion.faqs}
          />
        )}

        {/* Detail Modal */}
        <OccasionDetailModal
          open={modalOpen}
          box={selectedBox}
          onClose={handleCloseDetails}
          onAddToCart={handleAddToCart}
        />

        {/* Notification Toast */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            severity="success"
            onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
            action={
              <Button
                component={Link}
                href="/cart"
                size="small"
                sx={{
                  color: "#FFFFFF",
                  fontFamily: "Delight, sans-serif",
                  fontWeight: 700,
                  textDecoration: "underline",
                  ml: 1,
                  textTransform: "none",
                }}
              >
                View Cart
              </Button>
            }
            sx={{
              backgroundColor: "#2E7D32",
              color: "#FFFFFF",
              fontFamily: "Delight, sans-serif",
              fontSize: "13px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
              "& .MuiAlert-icon": { color: "#FFFFFF" },
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </>
  );
}
