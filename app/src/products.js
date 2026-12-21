// Sample product data for the e-commerce app.
// Images are stored in app/public/image/ and are used as "/image/<file>".
const products = [
  {
    _id: "1",
    name: "Mirrorless Digital Camera 24MP",
    image: "/image/camera.webp",
    description:
      "24MP mirrorless camera with 4K video, fast autofocus and a lightweight body. Good for travel and daily shooting.",
    brand: "Canon",
    category: "Electronics",
    price: 45999,
    countInStock: 7,
    rating: 4.5,
    numReviews: 128,
  },
  {
    _id: "2",
    name: "Wireless Earbuds with Charging Case",
    image: "/image/earbad.webp",
    description:
      "Bluetooth 5.3 earbuds with noise reduction, touch controls and up to 24 hours of battery life with the case.",
    brand: "boAt",
    category: "Audio",
    price: 1999,
    countInStock: 25,
    rating: 4.2,
    numReviews: 342,
  },
  {
    _id: "3",
    name: "Ergonomic Wireless Mouse",
    image: "/image/mouse.webp",
    description:
      "Silent-click wireless mouse with adjustable DPI, USB receiver and a comfortable grip for long work hours.",
    brand: "Logitech",
    category: "Accessories",
    price: 899,
    countInStock: 0,
    rating: 4.0,
    numReviews: 87,
  },
  {
    _id: "4",
    name: "5G Smartphone 128GB",
    image: "/image/phone.webp",
    description:
      "6.5 inch AMOLED display, 50MP camera, 5000mAh battery and fast charging. Dual SIM with 5G support.",
    brand: "Samsung",
    category: "Mobiles",
    price: 18999,
    countInStock: 12,
    rating: 4.4,
    numReviews: 215,
  },
  {
    _id: "5",
    name: "PlayStation Gaming Console",
    image: "/image/playstation.webp",
    description:
      "Gaming console with 825GB SSD, 4K gaming support and one wireless controller included in the box.",
    brand: "Sony",
    category: "Gaming",
    price: 49990,
    countInStock: 3,
    rating: 4.8,
    numReviews: 460,
  },
];

export default products;