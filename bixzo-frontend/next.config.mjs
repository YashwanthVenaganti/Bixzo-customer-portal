
/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@mui/material-nextjs"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: "/login",
        destination: "/Login",
      },
      {
        source: "/account",
        destination: "/Account",
      },
      {
        source: "/registration",
        destination: "/Registration",
      },
      {
        source: "/register",
        destination: "/Registration",
      },
      {
        source: "/forgot-password",
        destination: "/ForgotPassword",
      },
      {
        source: "/forgotpassword",
        destination: "/ForgotPassword",
      },
      {
        source: "/cart",
        destination: "/Cart",
      },
      {
        source: "/checkout",
        destination: "/Checkout",
      },
      {
        source: "/product",
        destination: "/Product",
      },
      {
        source: "/product/:id",
        destination: "/Product/:id",
      },
      {
        source: "/enquiry",
        destination: "/enquiry",
      },
      {
        source: "/enquiry-form",
        destination: "/enquiry",
      },
      {
        source: "/enquiryform",
        destination: "/enquiry",
      },
      {
        source: "/enquiry-success",
        destination: "/enquiry-success",
      },
      {
        source: "/thank-you",
        destination: "/enquiry-success",
      },
    ];
  },
};

export default nextConfig;
