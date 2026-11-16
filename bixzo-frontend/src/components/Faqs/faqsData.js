import {
  OrderingIcon,
  MinimumOrderIcon,
  LeadTimeIcon,
  MixzoIcon,
  CustomizationIcon,
  CorporateBulkIcon,
  DeliveryIcon,
  PaymentIcon,
  OrderManagementIcon,
  RefundIcon,
  FoodInfoIcon,
} from "./FaqIcons";

export const faqCategories = [
  {
    id: "ordering",
    number: "01",
    name: "Ordering",
    icon: OrderingIcon,
    summary: "Placing orders, multi-box selections, future dates, and combining items",
    faqs: [
      {
        question: "How do I place a BIXZO order?",
        answer:
          "Choose a BIXZO Box, select your quantity, enter your delivery details, choose an available delivery date and time slot, and complete your payment at checkout.",
      },
      {
        question: "Can I order more than one box type?",
        answer:
          "Yes. You can add multiple BIXZO Boxes or MIXZO boxes to your cart and manage their quantities before checkout.",
      },
      {
        question: "Can I order for a future date?",
        answer:
          "Yes. Select your preferred delivery date and available time slot during checkout.",
      },
      {
        question: "Can I order different products in the same order?",
        answer:
          "Yes. You can combine different BIXZO Boxes and MIXZO boxes in one order. Each selected item must meet the minimum order quantity.",
      },
    ],
  },
  {
    id: "minimum-order",
    number: "02",
    name: "Minimum Order",
    icon: MinimumOrderIcon,
    summary: "Order thresholds, product-level minimums, and mixing quantities",
    faqs: [
      {
        question: "What is the minimum order quantity?",
        answer: "The minimum order is 10 boxes per item.",
      },
      {
        question: "Does the minimum order apply to every product?",
        answer:
          "Yes. Each selected BIXZO Box or MIXZO box must meet the minimum quantity of 10 boxes.",
      },
      {
        question: "Can I order 10 boxes of one product and 20 of another?",
        answer:
          "Yes. Each item in your cart can have its own quantity, provided it meets the minimum order requirement.",
      },
    ],
  },
  {
    id: "lead-time",
    number: "03",
    name: "Lead Time",
    icon: LeadTimeIcon,
    summary: "Advance booking timelines, slot allocation, and 10-hour advance ordering",
    faqs: [
      {
        question: "How early do I need to place my order?",
        answer:
          "All orders must be placed at least 10 hours before the preferred delivery time.",
      },
      {
        question: "Why can't I select some delivery slots?",
        answer:
          "Available delivery slots depend on your selected city, order availability, preparation time and the required 10-hour advance ordering period.",
      },
    ],
  },
  {
    id: "mixzo",
    number: "04",
    name: "MIXZO – Build Your Own Box",
    icon: MixzoIcon,
    summary: "Custom 6-item snack boxes, menu selection, and editing from cart",
    faqs: [
      {
        question: "What is MIXZO?",
        answer:
          "MIXZO lets you create your own snack box by choosing your favourite items from the available menu.",
      },
      {
        question: "How many items can I choose?",
        answer:
          "Each MIXZO box contains exactly 6 selected items.",
      },
      {
        question: "Can I choose any 6 items from the MIXZO menu?",
        answer:
          "You can choose from the available MIXZO menu while building your box. Product availability may vary depending on your selected city.",
      },
      {
        question: "What is the minimum order for MIXZO?",
        answer:
          "The minimum order is 10 MIXZO boxes.",
      },
      {
        question: "Can I create multiple MIXZO combinations in one order?",
        answer:
          "Yes. You can create different MIXZO combinations and add them to your cart as separate items, with a minimum quantity of 10 boxes for each combination.",
      },
      {
        question: "Can I edit my MIXZO selection after adding it to the cart?",
        answer:
          "Yes. You can edit your six selected items from the cart before proceeding to checkout.",
      },
    ],
  },
  {
    id: "customization",
    number: "05",
    name: "Customization",
    icon: CustomizationIcon,
    summary: "Tailored snack combinations, packaging requests, and corporate logo branding",
    faqs: [
      {
        question: "Can I create my own snack combination?",
        answer:
          "Yes. MIXZO allows you to choose your favourites and create your own snack box.",
      },
      {
        question: "Can I request customized packaging?",
        answer:
          "For specific packaging, branding or large-volume requirements, please contact us through the Bulk Enquiry facility.",
      },
      {
        question: "Can I request branded boxes with my company logo?",
        answer:
          "Branding and customization requirements can be discussed for eligible corporate and bulk orders. These requests are subject to feasibility and confirmation by our team.",
      },
    ],
  },
  {
    id: "corporate-bulk",
    number: "06",
    name: "Corporate & Bulk Orders",
    icon: CorporateBulkIcon,
    summary: "Large gatherings, office catering, festive gifting, and bulk enquiry channels",
    cta: {
      text: "Enquire for Bulk Orders",
      href: "/enquiry",
    },
    faqs: [
      {
        question: "Do you accept corporate and bulk orders?",
        answer:
          "Yes. BIXZO accepts bulk orders for offices, corporate events, celebrations, gifting and other large requirements.",
      },
      {
        question: "Can I order for an event or large gathering?",
        answer:
          "Yes. Share your requirements with us, including quantity, event date, delivery location and customization requirements.",
      },
      {
        question: "Can I request branded boxes?",
        answer:
          "Yes. Branding and customized packaging can be discussed for eligible bulk and corporate orders.",
      },
      {
        question: "How do I enquire about a bulk order?",
        answer:
          "Use our dedicated Bulk Enquiry Form or contact us directly through WhatsApp, phone or email.",
      },
    ],
  },
  {
    id: "delivery",
    number: "07",
    name: "Delivery",
    icon: DeliveryIcon,
    summary: "Hyderabad and Bengaluru coverage, city selection, and delivery charges",
    faqs: [
      {
        question: "Where does BIXZO currently deliver?",
        answer:
          "BIXZO currently delivers in Hyderabad and Bengaluru.",
      },
      {
        question: "Can I choose my delivery city?",
        answer:
          "Yes. Select your city before shopping. Pricing, product availability and delivery slots will be based on the selected city.",
      },
      {
        question: "Can I select my delivery date and time?",
        answer:
          "Yes. Available dates and time slots can be selected during checkout.",
      },
      {
        question: "Can I change my delivery details after placing an order?",
        answer:
          "Please contact our team as soon as possible. Changes may depend on the order status and delivery schedule.",
      },
      {
        question: "Are delivery charges applicable?",
        answer:
          "Any applicable delivery charges will be displayed during checkout before you complete your payment.",
      },
    ],
  },
  {
    id: "payments-invoices",
    number: "08",
    name: "Payments & Invoices",
    icon: PaymentIcon,
    summary: "Accepted payment methods, order confirmation emails, and PDF invoices",
    faqs: [
      {
        question: "How do I pay for my order?",
        answer:
          "Payment can be completed through the available payment methods during checkout.",
      },
      {
        question: "When is my order confirmed?",
        answer:
          "Your order is confirmed after successful payment and order processing. You will receive an order confirmation through your registered email address.",
      },
      {
        question: "Will I receive an invoice?",
        answer:
          "Yes. A PDF invoice containing your order and payment details will be generated and sent to your registered email address.",
      },
    ],
  },
  {
    id: "orders-management",
    number: "09",
    name: "Orders & Order Management",
    icon: OrderManagementIcon,
    summary: "Account order history, order modifications, and damaged item assistance",
    faqs: [
      {
        question: "How can I check my order status?",
        answer:
          "You can log in to your BIXZO account and view your previous orders and available order status updates.",
      },
      {
        question: "Can I modify my order after placing it?",
        answer:
          "Please contact our team as soon as possible. Changes to products, quantities or delivery details may depend on the order's preparation status and availability.",
      },
      {
        question: "What should I do if I receive an incorrect or damaged order?",
        answer:
          "Please contact our support team as soon as possible with your order number and details of the issue. Our team will assist you.",
      },
    ],
  },
  {
    id: "cancellation-refunds",
    number: "10",
    name: "Cancellation & Refunds",
    icon: RefundIcon,
    summary: "Cancellation eligibility, refund processing methods, and support assistance",
    note: "For complete information, please refer to our Cancellation & Refund Policy.",
    faqs: [
      {
        question: "Can I cancel my order after placing it?",
        answer:
          "Cancellation requests should be made as early as possible. Eligibility depends on the order's preparation status and applicable cancellation policy.",
      },
      {
        question: "How will I receive my refund?",
        answer:
          "Where a refund is approved, the applicable amount will be processed through the relevant payment method.",
      },
      {
        question: "What should I do if I have an issue with my order?",
        answer:
          "Contact our team with your order number and details of the issue so we can assist you. For complete information, please refer to our Cancellation & Refund Policy.",
      },
    ],
  },
  {
    id: "products-food-info",
    number: "11",
    name: "Products & Food Information",
    icon: FoodInfoIcon,
    summary: "Menu availability across cities, vegetarian indicators, and ingredient details",
    faqs: [
      {
        question: "Are all products available in both delivery cities?",
        answer:
          "The BIXZO menu remains the same across Hyderabad and Bengaluru. However, individual product availability may vary depending on the selected city.",
      },
      {
        question: "Can I check whether a product is vegetarian or non-vegetarian?",
        answer:
          "Yes. Applicable dietary classifications will be displayed on the product listings.",
      },
      {
        question: "Where can I find product ingredients and allergen information?",
        answer:
          "Please refer to the product details available on the website or contact our team for specific ingredient and allergen-related queries.",
      },
    ],
  },
];
