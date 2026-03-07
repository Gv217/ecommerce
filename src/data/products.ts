const laptopImg = "/images/products/laptop.jpg";
const headphonesImg = "/images/products/headphones.jpg";
const cameraImg = "/images/products/camera.jpg";
const monitorImg = "/images/products/monitor.jpg";
const smartwatchImg = "/images/products/smartwatch.jpg";
const smartphoneImg = "/images/products/smartphone.jpg";

export interface ProductReview {
  author: string;
  avatar: string;
  date: string;
  rating: number;
  title: string;
  body: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductData {
  id: string;
  name: string;
  model: string;
  category: string;
  brand: string;
  store: string;
  price: string;
  oldPrice: string;
  discount: string;
  rating: number;
  reviews: number;
  has360: boolean;
  image: string;
  frames360: string[];
  videoUrl: string;
  description: string;
  colors: string[];
  ramOptions: string[];
  storageOptions: string[];
  specs: ProductSpec[];
  customerReviews: ProductReview[];
  inStock: boolean;
}

export const products: ProductData[] = [
  {
    id: "probook-ultra-16",
    name: 'ProBook Ultra 16" Laptop',
    model: "Ultra 16 2025",
    category: "Laptops",
    brand: "ProBook",
    store: "TechVault Store",
    price: "$2,499",
    oldPrice: "$2,999",
    discount: "-17%",
    rating: 4.8,
    reviews: 342,
    has360: true,
    image: laptopImg,
    frames360: [0,1,2,3,4].map(i => `/images/products/360/laptop/frame-${i}.jpg`),
    videoUrl: "https://www.youtube.com/embed/0SaWjbPKuNI",
    description: "Flagship ultrabook with M4 Pro chip, 48GB RAM, 2TB SSD, Liquid Retina XDR display. Built for creators and developers.",
    colors: ["Space Black", "Silver", "Starlight"],
    ramOptions: ["24GB", "36GB", "48GB"],
    storageOptions: ["512GB", "1TB", "2TB"],
    specs: [
      { label: "CPU", value: "M4 Pro 14-core" },
      { label: "RAM", value: "48GB Unified" },
      { label: "Storage", value: "2TB NVMe SSD" },
      { label: "Display", value: '16.2" Liquid Retina XDR' },
      { label: "Battery", value: "22 hours" },
      { label: "Weight", value: "2.14 kg" },
    ],
    customerReviews: [
      { author: "Alex Morrison", avatar: "AM", date: "2024-11-20", rating: 5, title: "Absolute beast of a laptop", body: "The M4 Pro chip is insanely fast. Compiling large projects takes seconds. Battery genuinely lasts 20+ hours." },
      { author: "Sarah Chen", avatar: "SC", date: "2024-12-01", rating: 3.5, title: "Great performance, premium price", body: "Phenomenal display and build quality. The Retina XDR display is breathtaking for design work." },
    ],
    inStock: true,
  },
  {
    id: "quantum-x-anc",
    name: "Quantum X ANC Headphones",
    model: "X Series 2025",
    category: "Audio",
    brand: "Quantum",
    store: "TechVault Store",
    price: "$349",
    oldPrice: "$449",
    discount: "-22%",
    rating: 4.3,
    reviews: 891,
    has360: false,
    image: headphonesImg,
    frames360: [0,1,2,3,4].map(i => `/images/products/360/headphones/frame-${i}.jpg`),
    videoUrl: "https://www.youtube.com/embed/a1EbpGMtgV4",
    description: "Premium noise-cancelling headphones with spatial audio, 40-hour battery, and ultra-comfort ear cushions.",
    colors: ["Midnight Black", "Arctic White"],
    ramOptions: [],
    storageOptions: [],
    specs: [
      { label: "Driver", value: "40mm Planar" },
      { label: "ANC", value: "Adaptive Hybrid" },
      { label: "Battery", value: "40 hours" },
      { label: "Connectivity", value: "Bluetooth 5.3" },
      { label: "Weight", value: "254g" },
      { label: "Codec", value: "LDAC, AAC, SBC" },
    ],
    customerReviews: [
      { author: "Mike Rivera", avatar: "MR", date: "2024-10-15", rating: 5, title: "Best ANC I've ever used", body: "The noise cancellation is on another level. Perfect for flights and open offices." },
    ],
    inStock: true,
  },
  {
    id: "pixelcam-z9",
    name: "PixelCam Z9 Mirrorless Camera",
    model: "Z9 Pro 2025",
    category: "Cameras",
    brand: "PixelCam",
    store: "LensWorld Pro",
    price: "$3,899",
    oldPrice: "$4,299",
    discount: "-9%",
    rating: 4.1,
    reviews: 214,
    has360: true,
    image: cameraImg,
    frames360: [0,1,2,3,4].map(i => `/images/products/360/camera/frame-${i}.jpg`),
    videoUrl: "https://www.youtube.com/embed/ePkzC6jNq4E",
    description: "Professional mirrorless camera with 61MP sensor, 8K video, and advanced AI autofocus system.",
    colors: ["Black"],
    ramOptions: [],
    storageOptions: [],
    specs: [
      { label: "Sensor", value: "61MP Full-Frame" },
      { label: "Video", value: "8K 30fps / 4K 120fps" },
      { label: "AF Points", value: "693 Phase-Detect" },
      { label: "ISO Range", value: "100-51200" },
      { label: "Weight", value: "677g (body)" },
      { label: "Battery", value: "700 shots" },
    ],
    customerReviews: [
      { author: "Diana Foster", avatar: "DF", date: "2024-11-05", rating: 4, title: "Pro-level performance", body: "Incredible image quality. The autofocus is remarkably fast and accurate." },
    ],
    inStock: true,
  },
  {
    id: "ultraview-4k-32",
    name: 'UltraView 4K Monitor 32"',
    model: "UV32 Pro 2025",
    category: "Monitors",
    brand: "UltraView",
    store: "TechVault Store",
    price: "$899",
    oldPrice: "$1,099",
    discount: "-18%",
    rating: 4.2,
    reviews: 567,
    has360: false,
    image: monitorImg,
    frames360: [0,1,2,3,4].map(i => `/images/products/360/monitor/frame-${i}.jpg`),
    videoUrl: "https://www.youtube.com/embed/gOGSMDAbxXI",
    description: "Professional 4K IPS monitor with 99% DCI-P3, HDR1000, and USB-C 96W power delivery.",
    colors: ["Space Gray", "Silver"],
    ramOptions: [],
    storageOptions: [],
    specs: [
      { label: "Resolution", value: "3840 x 2160" },
      { label: "Panel", value: "IPS, 144Hz" },
      { label: "Color", value: "99% DCI-P3" },
      { label: "HDR", value: "HDR1000" },
      { label: "Ports", value: "USB-C 96W, HDMI 2.1" },
      { label: "Response", value: "1ms GtG" },
    ],
    customerReviews: [],
    inStock: true,
  },
  {
    id: "smartwatch-apex-2",
    name: "SmartWatch Apex 2",
    model: "Apex 2 2025",
    category: "Wearables",
    brand: "Apex",
    store: "WearTech Hub",
    price: "$449",
    oldPrice: "$549",
    discount: "-18%",
    rating: 3.8,
    reviews: 1204,
    has360: true,
    image: smartwatchImg,
    frames360: [0,1,2,3,4].map(i => `/images/products/360/smartwatch/frame-${i}.jpg`),
    videoUrl: "https://www.youtube.com/embed/x2xgpG0eKCY",
    description: "Advanced smartwatch with health monitoring, GPS, and 5-day battery life.",
    colors: ["Titanium", "Midnight", "Desert Sand"],
    ramOptions: [],
    storageOptions: [],
    specs: [
      { label: "Display", value: '1.9" AMOLED' },
      { label: "Battery", value: "5 days" },
      { label: "Water", value: "100m rated" },
      { label: "GPS", value: "Dual-band L1+L5" },
      { label: "Sensors", value: "SpO2, ECG, Temp" },
      { label: "Weight", value: "42g" },
    ],
    customerReviews: [],
    inStock: true,
  },
  {
    id: "thunderphone-pro-max",
    name: "ThunderPhone Pro Max",
    model: "Pro Max 2025",
    category: "Smartphones",
    brand: "Thunder",
    store: "TechVault Store",
    price: "$1,199",
    oldPrice: "$1,399",
    discount: "-14%",
    rating: 4.4,
    reviews: 2340,
    has360: true,
    image: smartphoneImg,
    frames360: [0,1,2,3,4].map(i => `/images/products/360/smartphone/frame-${i}.jpg`),
    videoUrl: "https://www.youtube.com/embed/in5rASREIew",
    description: "Flagship smartphone with 200MP camera, 6.9\" LTPO AMOLED, and all-day battery.",
    colors: ["Obsidian", "Lunar White", "Ocean Blue"],
    ramOptions: ["12GB", "16GB"],
    storageOptions: ["256GB", "512GB", "1TB"],
    specs: [
      { label: "Chipset", value: "Snapdragon 8 Gen 4" },
      { label: "Display", value: '6.9" LTPO AMOLED' },
      { label: "Camera", value: "200MP Main" },
      { label: "Battery", value: "5500mAh" },
      { label: "Charging", value: "100W Wired" },
      { label: "Weight", value: "221g" },
    ],
    customerReviews: [],
    inStock: true,
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
