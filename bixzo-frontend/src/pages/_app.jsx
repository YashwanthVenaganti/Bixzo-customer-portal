import { useRouter } from "next/router";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/app/globals.css";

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

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const currentPath = (router.pathname || router.asPath || "").toLowerCase();

  const isNoHeaderFooter =
    Component.noHeaderFooter === true ||
    NO_HEADER_FOOTER_PATHS.some((p) => currentPath.startsWith(p));

  const isNoFooterPage =
    Component.noFooter === true ||
    NO_FOOTER_PATHS.some((p) => currentPath.startsWith(p));

  if (isNoHeaderFooter) {
    return (
      <Providers>
        <main style={{ minHeight: "100vh" }}>
          <Component {...pageProps} />
        </main>
      </Providers>
    );
  }

  return (
    <Providers>
      <Header />
      <main style={{ minHeight: isNoFooterPage ? "100vh" : "calc(100vh - 100px)" }}>
        <Component {...pageProps} />
      </main>
      {!isNoFooterPage && <Footer />}
    </Providers>
  );
}
