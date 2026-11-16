import {
  ShieldSecurityIcon,
  TermsDocumentIcon,
  ShippingDeliveryIcon,
  RefundPolicyIcon,
} from "./LegalIcons";

export const legalNavTabs = [
  {
    id: "privacy-policy",
    code: "10.01",
    title: "Privacy Policy",
    href: "/privacy-policy",
    icon: ShieldSecurityIcon,
  },
  {
    id: "terms-and-conditions",
    code: "10.02",
    title: "Terms & Conditions",
    href: "/terms-and-conditions",
    icon: TermsDocumentIcon,
  },
  {
    id: "shipping-policy",
    code: "10.03",
    title: "Shipping & Delivery",
    href: "/shipping-policy",
    icon: ShippingDeliveryIcon,
  },
  {
    id: "refund-policy",
    code: "10.04",
    title: "Cancellation & Refund",
    href: "/refund-policy",
    icon: RefundPolicyIcon,
  },
];

// 10.01 Privacy Policy Data
export const privacyPolicyData = {
  code: "10.01",
  title: "Privacy Policy",
  heroSubtitle: "Your Privacy Matters.",
  heroDescription:
    "BIXZO respects your privacy and is committed to protecting the information you share with us.",
  lastUpdated: "November 2026",
  sections: [
    {
      id: "information-collected",
      title: "Information We Collect",
      content:
        "We may collect information such as your name, phone number, email address, delivery address, order details and payment-related information when you use our website or place an order.",
    },
    {
      id: "how-we-use-information",
      title: "How We Use Your Information",
      leadText: "Your information may be used to:",
      points: [
        "Process and deliver your orders",
        "Communicate order updates",
        "Provide customer support",
        "Process payments",
        "Improve our website and services",
        "Meet applicable legal requirements",
      ],
    },
    {
      id: "information-security",
      title: "Information Security",
      content:
        "We take reasonable measures to protect your personal information and prevent unauthorized access or misuse.",
    },
    {
      id: "contact",
      title: "Contact",
      content:
        "For questions about your personal information or this Privacy Policy, please contact BIXZO through our Contact Us page.",
      ctaText: "Contact Us",
      ctaHref: "/contact",
    },
  ],
};

// 10.02 Terms & Conditions Data
export const termsData = {
  code: "10.02",
  title: "Terms & Conditions",
  heroSubtitle: "Using BIXZO",
  heroDescription:
    "By accessing or using the BIXZO website, you agree to these Terms & Conditions.",
  lastUpdated: "November 2026",
  sections: [
    {
      id: "using-bixzo",
      title: "Using BIXZO",
      content:
        "By accessing or using the BIXZO website, you agree to these Terms & Conditions.",
    },
    {
      id: "orders",
      title: "Orders",
      content:
        "Orders are subject to product availability, selected city availability and successful payment.",
    },
    {
      id: "minimum-order",
      title: "Minimum Order",
      content: "The minimum order quantity is 10 boxes per item.",
    },
    {
      id: "pricing",
      title: "Pricing",
      content:
        "Product pricing may vary based on the selected delivery city. Applicable pricing will be displayed before checkout.",
    },
    {
      id: "delivery",
      title: "Delivery",
      points: [
        "Orders must be placed at least 10 hours before the preferred delivery time.",
        "Available delivery dates and time slots are subject to city and order availability.",
      ],
    },
    {
      id: "product-information",
      title: "Product Information",
      content:
        "We make reasonable efforts to ensure that product descriptions, images, pricing and availability are accurate. Product presentation may vary slightly from images shown on the website.",
    },
    {
      id: "payment",
      title: "Payment",
      content: "Orders are confirmed after successful payment.",
    },
    {
      id: "cancellation-refunds",
      title: "Cancellation & Refunds",
      content:
        "Cancellations and refunds are subject to the BIXZO Cancellation & Refund Policy.",
      ctaText: "View Refund Policy",
      ctaHref: "/refund-policy",
    },
    {
      id: "changes",
      title: "Changes",
      content:
        "BIXZO reserves the right to update website information, pricing, availability and these Terms & Conditions when required.",
    },
  ],
};

// 10.03 Shipping & Delivery Policy Data
export const shippingPolicyData = {
  code: "10.03",
  title: "Shipping & Delivery Policy",
  heroSubtitle: "Safe, Fresh & Prompt Dispatch.",
  heroDescription:
    "Learn about our operational hubs, advance ordering requirements, delivery slot availability, and transit procedures across Hyderabad and Bengaluru.",
  lastUpdated: "November 2026",
  sections: [
    {
      id: "delivery-cities",
      title: "Delivery Cities",
      leadText: "BIXZO currently delivers in:",
      points: ["Hyderabad", "Bengaluru"],
    },
    {
      id: "delivery-date-time",
      title: "Delivery Date & Time",
      content:
        "Customers can select an available delivery date and time slot during checkout.",
    },
    {
      id: "advance-ordering",
      title: "Advance Ordering",
      content:
        "All orders must be placed at least 10 hours before the preferred delivery time.",
    },
    {
      id: "delivery-availability",
      title: "Delivery Availability",
      leadText: "Available delivery dates and time slots depend on:",
      points: [
        "Selected city",
        "Order availability",
        "Required preparation time",
        "Delivery capacity",
      ],
    },
    {
      id: "delivery-information",
      title: "Delivery Information",
      points: [
        "Customers are responsible for providing accurate delivery details during checkout.",
        "Any delivery-related issue should be reported to the BIXZO support team as soon as possible.",
      ],
    },
    {
      id: "delivery-charges",
      title: "Delivery Charges",
      content:
        "Applicable delivery charges, if any, will be displayed during checkout before payment.",
    },
    {
      id: "contact",
      title: "Contact",
      content:
        "For delivery-related questions, contact BIXZO through WhatsApp, phone or email.",
      ctaText: "Contact Us",
      ctaHref: "/contact",
    },
  ],
};

// 10.04 Cancellation & Refund Policy Data
export const refundPolicyData = {
  code: "10.04",
  title: "Cancellation & Refund Policy",
  heroSubtitle: "Transparent & Fair Resolution.",
  heroDescription:
    "Understand the guidelines governing order cancellations, preparation windows, quality resolutions, and payment reversals.",
  lastUpdated: "November 2026",
  sections: [
    {
      id: "order-cancellation",
      title: "Order Cancellation",
      points: [
        "Cancellation requests should be made as early as possible after placing an order.",
        "Because BIXZO orders are prepared according to the selected delivery schedule, cancellation eligibility may depend on the order's preparation status.",
      ],
    },
    {
      id: "refunds",
      title: "Refunds",
      content:
        "Where a refund is approved, the applicable amount will be processed through the relevant payment method.",
    },
    {
      id: "delivery-issues",
      title: "Delivery Issues",
      content:
        "If you receive an incorrect, damaged or incomplete order, contact BIXZO support as soon as possible with your order details.",
    },
    {
      id: "changes-to-orders",
      title: "Changes to Orders",
      content:
        "Requests to change products, quantities, delivery dates or delivery details may be subject to availability and order status.",
    },
    {
      id: "contact-us",
      title: "Contact Us",
      content:
        "For cancellation, refund or order-related assistance, contact our team with your order number and relevant details.",
      ctaText: "Contact Us",
      ctaHref: "/contact",
    },
  ],
};
