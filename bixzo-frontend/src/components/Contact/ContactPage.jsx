"use client";

import React from "react";
import Head from "next/head";
import { Box, Container, Grid } from "@mui/material";
import ContactHero from "./ContactHero";
import ContactEnquiryForm from "./ContactEnquiryForm";
import DirectContactChannels from "./DirectContactChannels";

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact Us - Need Help? We&apos;re Here | BIXZO</title>
        <meta
          name="description"
          content="Have a question about your order, delivery, MIXZO or a bulk requirement? Contact the BIXZO concierge team via enquiry form, WhatsApp, phone, or email."
        />
        <meta
          property="og:title"
          content="Contact Us - Need Help? We're Here | BIXZO"
        />
        <meta
          property="og:description"
          content="Get in touch with BIXZO for corporate gifting, order support, custom boxes, or general enquiries. We are here to help."
        />
      </Head>

      <Box
        component="main"
        sx={{
          width: "100%",
          backgroundColor: "#FAF9F5",
          overflowX: "hidden",
        }}
      >
        {/* 1. Hero Section */}
        <ContactHero />

        {/* 2. Main Content: Grid size={{ xs: 12, md: 6 }} */}
        <Container
          maxWidth="lg"
          sx={{
            py: { xs: "36px !important", sm: "52px !important", md: "68px !important" },
            px: { xs: "16px !important", sm: "24px !important", md: "32px !important" },
          }}
        >
          <Grid
            container
            spacing={{ xs: 3.5, md: 4.5 }}
            alignItems="stretch"
          >
            {/* Column 1: Enquiry Form */}
            <Grid size={{ xs: 12, md: 6 }}>
              <ContactEnquiryForm />
            </Grid>

            {/* Column 2: Direct Contact Channels (Still Need Help?) */}
            <Grid size={{ xs: 12, md: 6 }}>
              <DirectContactChannels />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
