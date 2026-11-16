"use client";

import React from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { CartProvider } from "@/context/CartContext";

export default function Providers({ children }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <CartProvider>{children}</CartProvider>
    </AppRouterCacheProvider>
  );
}
