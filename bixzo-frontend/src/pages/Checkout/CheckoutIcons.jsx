"use client";

import React from "react";
import { SvgIcon } from "@mui/material";
import { PRIMARY } from "./checkoutStyles";

export const ArrowIcon = () => (
  <SvgIcon sx={{ fontSize: "15px" }} viewBox="0 0 24 24">
    <path
      d="M5 12h14m-6-6 6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </SvgIcon>
);

export const InfoIcon = () => (
  <SvgIcon sx={{ fontSize: "15px", color: PRIMARY }} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path
      d="M12 10.5v5M12 7.5h.01"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </SvgIcon>
);

export default function CheckoutIcons() {
  return null;
}
