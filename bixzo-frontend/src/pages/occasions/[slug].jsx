import React from "react";
import { useRouter } from "next/router";
import { OccasionDetailPage, occasionsList } from "@/components/Occasions";
import { Typography, Button, Container } from "@mui/material";
import Link from "next/link";

export default function OccasionRoute({ occasion }) {
  const router = useRouter();

  const currentOccasion =
    occasion ||
    occasionsList.find((occ) => occ.slug === router.query.slug) ||
    null;

  if (router.isFallback) {
    return (
      <Container
        maxWidth="md"
        sx={{
          mt: { xs: "70px !important", md: "100px !important" },
          py: { xs: "48px !important", md: "80px !important" },
          textAlign: "center",
        }}
      >
        <Typography sx={{ fontFamily: "Delight, sans-serif", fontSize: "16px" }}>
          Loading occasion details...
        </Typography>
      </Container>
    );
  }

  if (!currentOccasion) {
    return (
      <Container
        maxWidth="md"
        sx={{
          mt: { xs: "70px !important", md: "100px !important" },
          py: { xs: "48px !important", md: "80px !important" },
          textAlign: "center",
        }}
      >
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
        <Typography
          sx={{
            fontFamily: "Delight, sans-serif",
            fontSize: "14px",
            color: "#666",
            mb: 3,
          }}
        >
          The occasion you are looking for does not exist or has been moved.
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

  return <OccasionDetailPage occasion={currentOccasion} />;
}

export async function getStaticPaths() {
  const paths = occasionsList.map((occ) => ({
    params: { slug: occ.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const occasion =
    occasionsList.find((occ) => occ.slug === params?.slug) || null;

  return {
    props: {
      occasion,
    },
  };
}
