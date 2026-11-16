"use client";

import React from "react";
import { SvgIcon } from "@mui/material";

// Premium WhatsApp Icon
export function WhatsAppIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.34C9.33 7.34 9.09 7.42 8.89 7.64C8.68 7.86 8.1 8.41 8.1 9.53C8.1 10.65 8.92 11.73 9.04 11.89C9.16 12.05 10.65 14.35 12.93 15.33C13.49 15.58 13.93 15.72 14.28 15.83C14.84 16.01 15.35 15.98 15.75 15.92C16.2 15.86 17.13 15.36 17.32 14.82C17.51 14.29 17.51 13.84 17.46 13.74C17.41 13.65 17.27 13.6 17.06 13.49C16.86 13.39 15.86 12.9 15.68 12.83C15.49 12.77 15.36 12.73 15.22 12.94C15.08 13.14 14.69 13.6 14.57 13.74C14.45 13.88 14.33 13.9 14.12 13.8C13.92 13.69 13.27 13.48 12.5 12.79C11.9 12.26 11.5 11.6 11.37 11.39C11.25 11.19 11.36 11.07 11.46 10.97C11.55 10.88 11.67 10.73 11.77 10.61C11.87 10.49 11.91 10.41 11.98 10.27C12.04 10.13 12.01 10 11.96 9.91C11.91 9.81 11.49 8.77 11.32 8.36C11.15 7.95 10.98 8.01 10.85 8C10.73 8 10.59 8 10.44 8C10.3 8 10.07 8.05 9.87 8.27C9.67 8.49 9.53 7.34 9.53 7.34Z"
      />
    </SvgIcon>
  );
}

// Premium Phone / Call Icon
export function PhoneCallIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.28-.28.67-.36 1.02-.25 1.12.37 2.32.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
      />
    </SvgIcon>
  );
}

// Premium Email Icon
export function MailIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
      />
    </SvgIcon>
  );
}

// Premium Support / Headset Icon
export function CustomerSupportIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M12 1a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7a9 9 0 0 0-9-9z"
      />
    </SvgIcon>
  );
}

// Premium Clock / Availability Icon
export function ClockIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"
      />
    </SvgIcon>
  );
}

// Premium Location / City Icon
export function CityPinIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
      />
    </SvgIcon>
  );
}

// SVG CheckCircleOutline Icon
export function CheckCircleOutlineIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M16.59 7.58L10 14.17l-3.59-3.58L5 12l5 5 8-8zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"
      />
    </SvgIcon>
  );
}

// SVG Send Icon
export function SendIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"
      />
    </SvgIcon>
  );
}

// SVG ArrowForward Icon
export function ArrowForwardIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"
      />
    </SvgIcon>
  );
}

// SVG NavigateNext Icon
export function NavigateNextIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
      />
    </SvgIcon>
  );
}
