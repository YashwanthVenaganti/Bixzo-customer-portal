import { useRouter } from "next/router";
import {
  AppCacheProvider,
  createEmotionCache,
} from "@mui/material-nextjs/v16-pagesRouter";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/app/globals.css";
import Head from "next/head";

const clientSideEmotionCache = createEmotionCache({ enableCssLayer: true });

const NO_HEADER_FOOTER_PATHS = [
  "/login",
  "/registration",
  "/register",
  "/forgotpassword",
  "/forgot-password",
  "/enquiry-success",
  "/thank-you",
  "/enquirysuccess",
];

const NO_FOOTER_PATHS = [
  "/cart",
  "/checkout",
];

export default function MyApp({
  Component,
  pageProps,
  emotionCache = clientSideEmotionCache,
}) {
  const router = useRouter();
  const currentPath = (router.pathname || router.asPath || "").toLowerCase();

  const isNoHeaderFooter =
    Component.noHeaderFooter === true ||
    NO_HEADER_FOOTER_PATHS.some((p) => currentPath.startsWith(p));

  const isNoFooterPage =
    Component.noFooter === true ||
    NO_FOOTER_PATHS.some((p) => currentPath.startsWith(p));

  return (
    <AppCacheProvider emotionCache={emotionCache}>
      <CartProvider>
        {isNoHeaderFooter ? (
          <main style={{ minHeight: "100vh" }}>
            <Component {...pageProps} />
          </main>
        ) : (
          <>
            <Head>
              <link rel="icon" href="/icon.svg" />
            </Head>
            <Header />
            <main
              style={{
                minHeight: isNoFooterPage ? "100vh" : "calc(100vh - 100px)",
                display: "flow-root",
                background:
                  "linear-gradient(to bottom, #5C1628 0px, #5C1628 100px, transparent 100px)",
              }}
            >
              <Component {...pageProps} />
            </main>
            {!isNoFooterPage && <Footer />}
          </>
        )}
      </CartProvider>
    </AppCacheProvider>
  );
}
