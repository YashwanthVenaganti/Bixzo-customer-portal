import apiClient from "./axios";

// Fallback mock products for offline/dev instant demo
export const FALLBACK_PRODUCTS = [
  {
    id: 1,
    title: "Wireless Noise-Canceling Headphones",
    price: 129.99,
    originalPrice: 199.99,
    description: "Premium over-ear wireless headphones with active noise cancellation, 40h battery life, and crystal clear sound.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    rating: { rate: 4.8, count: 245 },
    badge: "Sale",
  },
  {
    id: 2,
    title: "Minimalist Chronograph Wristwatch",
    price: 89.5,
    originalPrice: 120.0,
    description: "Elegant stainless steel wristwatch with genuine Italian leather strap and water resistance up to 50m.",
    category: "accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    rating: { rate: 4.6, count: 180 },
    badge: "Popular",
  },
  {
    id: 3,
    title: "Ergonomic Mechanical Keyboard",
    price: 74.99,
    originalPrice: 99.99,
    description: "Custom mechanical keyboard with RGB backlighting, hot-swappable switches, and aluminum casing.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
    rating: { rate: 4.9, count: 320 },
    badge: "Best Seller",
  },
  {
    id: 4,
    title: "Modern Leather Travel Backpack",
    price: 65.0,
    originalPrice: 85.0,
    description: "Water-resistant vegan leather backpack with 15.6 inch laptop compartment and USB charging port.",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
    rating: { rate: 4.7, count: 142 },
    badge: "Hot",
  },
  {
    id: 5,
    title: "Smart Fitness Tracker & Heart Monitor",
    price: 49.99,
    originalPrice: 79.99,
    description: "All-day activity tracker with AMOLED display, SpO2 sensor, and 14-day ultra-long battery life.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&auto=format&fit=crop&q=80",
    rating: { rate: 4.5, count: 98 },
    badge: "New",
  },
  {
    id: 6,
    title: "Polarized Classic Aviator Sunglasses",
    price: 34.99,
    originalPrice: 55.0,
    description: "UV400 protective polarized lenses with lightweight titanium metal frame and scratch-proof coating.",
    category: "accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80",
    rating: { rate: 4.4, count: 110 },
    badge: "Sale",
  },
  {
    id: 7,
    title: "Smart Home Voice Assistant Speaker",
    price: 59.99,
    originalPrice: 79.99,
    description: "Rich 360-degree sound with deep bass and built-in voice assistant for smart home control.",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&auto=format&fit=crop&q=80",
    rating: { rate: 4.7, count: 215 },
    badge: "Featured",
  },
  {
    id: 8,
    title: "Casual Breathable Running Sneakers",
    price: 79.0,
    originalPrice: 110.0,
    description: "Lightweight cushioned running shoes with breathable mesh upper and shock-absorbing rubber outsole.",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    rating: { rate: 4.9, count: 430 },
    badge: "Top Rated",
  },
];

export const productService = {
  // Fetch all products with limit
  async getProducts(limit = 20) {
    try {
      const response = await apiClient.get(`/products?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.warn("Falling back to local mock products due to API error:", error?.message);
      return FALLBACK_PRODUCTS.slice(0, limit);
    }
  },

  // Fetch product by ID
  async getProductById(id) {
    try {
      const response = await apiClient.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      const found = FALLBACK_PRODUCTS.find((p) => p.id === Number(id));
      if (found) return found;
      throw error;
    }
  },

  // Fetch categories
  async getCategories() {
    try {
      const response = await apiClient.get("/products/categories");
      return response.data;
    } catch {
      return ["electronics", "jewelery", "men's clothing", "women's clothing"];
    }
  },

  // Fetch products by category
  async getProductsByCategory(category) {
    try {
      const response = await apiClient.get(`/products/category/${category}`);
      return response.data;
    } catch {
      return FALLBACK_PRODUCTS.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }
  },

  // Fetch featured / trending products
  async getFeaturedProducts() {
    try {
      const response = await apiClient.get("/products?limit=8");
      return response.data;
    } catch {
      return FALLBACK_PRODUCTS;
    }
  },
};

export default productService;
