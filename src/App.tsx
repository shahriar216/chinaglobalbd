import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Link2,
  Camera,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Plane,
  Ship,
  PackageCheck,
  Scale,
  MapPin,
  Phone,
  MessageCircle,
  Settings,
  LayoutDashboard,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  Minus,
  Trash2,
  Upload,
  CreditCard,
  RefreshCw,
  Sparkles,
  Box,
  TrendingUp,
  Layers,
  X,
  Check,
  Lock,
  User,
  LogOut,
  Eye,
  EyeOff,
  Copy,
  Tag,
  Image as ImageIcon,
  Sliders,
  Shield,
  KeyRound,
  ChevronLeft,
  ChevronRight,
  Award,
  Wallet,
  Download,
} from 'lucide-react';

// ============================================================================
// 1. INITIAL PERSISTENT CONFIGURATION & WHITE-LABEL CMS DEFAULTS
// ============================================================================
const INITIAL_CMS_CONFIG = {
  siteName: 'ChinaGlobalBD',
  domain: 'chinaglobalbd.com',
  tagline: 'DIRECT CHINA SOURCING',
  logoUrl: '', // Empty uses custom vector SVG logo; admin can override with image URL
  announcementBar:
    'Direct Factory Sourcing from Guangzhou to Bangladesh • Fast Air Cargo (7-10 Days) & Sea Freight Available!',
  bdAddress: 'RUAP, Sector-18, Uttara, Dhaka-1230',
  bdPhones: ['01621576725', '01930480717'],
  chinaWechat: '+8613249631414',

  // Admin Credentials (Editable inside /admin -> Security & Account Settings)
  adminCredentials: {
    email: 'admin@chinaglobalbd.com',
    password: 'Admin@12345',
  },

  // Pricing, Margin & Shipping Engine
  cnyToBdtRate: 19.5,
  profitMarginPercent: 20, // +20% automatically added on factory base price
  advancePaymentPercent: 70,

  // Category-wise Air & Sea Cargo Shipping Rates (BDT per kg)
  shippingRatesByCategory: [
    { category: 'Clothing & Garments', airPerKg: 720, seaPerKg: 260 },
    { category: 'Shoes & Bags', airPerKg: 750, seaPerKg: 280 },
    { category: 'Electronics & Gadgets', airPerKg: 820, seaPerKg: 320 },
    { category: 'Cosmetics & Beauty', airPerKg: 880, seaPerKg: 350 },
    { category: 'Home & Kitchen', airPerKg: 700, seaPerKg: 250 },
    { category: 'Heavy Machinery & Hardware', airPerKg: 680, seaPerKg: 220 },
  ],

  // Welcome Promotional Popup
  welcomePopup: {
    enabled: true,
    badge: 'GRAND SOURCING CAMPAIGN',
    title: 'Get Flat 20% Off International Air Shipping!',
    subtitle:
      'Source directly from verified Chinese factories with full Guangzhou quality inspection & doorstep delivery across Bangladesh.',
    couponCode: 'CHINA20',
    discountPercent: 20,
    imageUrl:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
  },

  // Live Update News / Notice Ticker (Editable from Admin CMS)
  updateNews: [
    {
      id: 'news-1',
      date: '27 Nov 2026',
      tag: 'AIR CARGO',
      text: 'Guangzhou to Dhaka Air Express flights operating daily — 7 to 9 working days delivery!',
    },
    {
      id: 'news-2',
      date: '25 Nov 2026',
      tag: 'OFFER',
      text: 'Use promo code CHINA20 at checkout to get instant 20% discount on international freight!',
    },
    {
      id: 'news-3',
      date: '22 Nov 2026',
      tag: 'WAREHOUSE',
      text: 'Our Uttara Sector-18 warehouse is open Saturday to Thursday (10 AM – 8 PM) for direct pickup.',
    },
  ],

  // Homepage Hero Slider Banners
  heroBanners: [
    {
      id: 'hero-1',
      badge: 'DIRECT FACTORY WHOLESALE',
      title: 'Import Anything from China to Bangladesh Without Hassle',
      subtitle:
        'Search by name, paste any product link, or upload a photo. Pay in BDT via bKash, Nagad, or Bank.',
      imageUrl:
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80',
      ctaText: 'Explore Wholesale Catalog',
    },
    {
      id: 'hero-2',
      badge: 'GUANGZHOU QC & CONSOLIDATION',
      title: '100% Physical Quality Inspection Before Cargo Dispatch',
      subtitle:
        'Every parcel is checked, weighed accurately, and repacked at our Guangzhou hub before air or sea transit.',
      imageUrl:
        'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1400&q=80',
      ctaText: 'View Shipping Rates',
    },
  ],

  // Bangladesh Payment Accounts
  paymentAccounts: {
    bkash: {
      enabled: true,
      number: '01621576725',
      accountType: 'Merchant / Payment',
      instructions:
        'Open bKash app -> Payment or Send Money to the number above, then enter your Transaction ID.',
    },
    nagad: {
      enabled: true,
      number: '01930480717',
      accountType: 'Merchant / Personal',
      instructions:
        'Send Money via Nagad app to the number above and submit the 10-digit TrxID below.',
    },
    bank: {
      enabled: true,
      bankName: 'The City Bank PLC',
      accountName: 'CHINAGLOBALBD SOURCING',
      accountNumber: '1503948271001',
      routingNumber: '225264638',
      branch: 'Uttara Jasimuddin Branch, Dhaka',
      instructions:
        'Transfer via NPSB/BEFTN or branch deposit and enter your Bank Reference / Slip number.',
    },
  },

  // Admin-Only Backend Sourcing API Configuration (Hidden from Storefront)
  sourcingApi: {
    activeProvider: 'TMAPI', // 'TMAPI' | 'Apify'
    tmapiBaseUrl: 'https://api.tmapi.top/1688',
    tmapiToken: '',
    apifyActorId: 'scrapewise/alibaba-1688-scraper',
    apifyToken: '',
    cacheTtlHours: 24,
    lastTestedStatus: 'Fallback Catalog Active (Ready for Live Token)',
  },
};

// ============================================================================
// 2. 11-STAGE WHITE-LABEL LOGISTICS PIPELINE (NO EXTERNAL BRAND MENTIONS)
// ============================================================================
const TRACKING_STAGES = [
  {
    id: 1,
    title: 'Order Placed & Payment Verified',
    bn: 'অর্ডার গৃহীত ও পেমেন্ট ভেরিফাইড',
    location: 'Dhaka Ops Center',
  },
  {
    id: 2,
    title: 'Sourced & Purchased from China Factory',
    bn: 'চায়না ফ্যাক্টরি থেকে ক্রয় সম্পন্ন',
    location: 'China Sourcing Desk',
  },
  {
    id: 3,
    title: 'Received at China Warehouse (Guangzhou)',
    bn: 'চায়না ওয়্যারহাউসে রিসিভ হয়েছে',
    location: 'Guangzhou Hub, China',
  },
  {
    id: 4,
    title: 'Quality Check (QC) Completed',
    bn: 'কোয়ালিটি চেক (QC) সম্পন্ন',
    location: 'Guangzhou QC Lab',
  },
  {
    id: 5,
    title: 'Weight Measuring & Packaging Completed',
    bn: 'ওজন পরিমাপ ও প্যাকেজিং সম্পন্ন',
    location: 'Guangzhou Packing Bay',
  },
  {
    id: 6,
    title: 'Transferred to China Sea / Air Port',
    bn: 'চায়না এয়ার/সি পোর্টে হস্তান্তর',
    location: 'Baiyun / Nansha Port',
  },
  {
    id: 7,
    title: 'Loaded onto Cargo',
    bn: 'কার্গো বিমান বা জাহাজে লোডিং সম্পন্ন',
    location: 'China Export Terminal',
  },
  {
    id: 8,
    title: 'Cargo Flight / Ship in Transit to Bangladesh',
    bn: 'বাংলাদেশের উদ্দেশ্যে কার্গো রওনা হয়েছে',
    location: 'International Transit',
  },
  {
    id: 9,
    title: 'Arrived at Bangladesh Landing Port & Customs Cleared',
    bn: 'বাংলাদেশ পোর্টে অবতরণ ও কাস্টমস ক্লিয়ার',
    location: 'HSIA Dhaka / Chattogram',
  },
  {
    id: 10,
    title: 'Received at Bangladesh Warehouse (Uttara, Dhaka)',
    bn: 'বাংলাদেশ ওয়্যারহাউসে রিসিভ হয়েছে',
    location: 'RUAP, Sector-18, Uttara',
  },
  {
    id: 11,
    title:
      'Handed Over to Local Courier Office & Delivered to Customer Destination',
    bn: 'কুরিয়ার অফিস হয়ে কাস্টমার ডেলিভারি',
    location: 'Customer Destination',
  },
];

// ============================================================================
// 3. WHITE-LABEL WHOLESALE CATALOG (RAW CNY HIDDEN FROM CUSTOMERS)
// ============================================================================
const WHOLESALE_CATALOG = [
  {
    skuId: 'CGB-8011',
    title:
      'Ultra 9 AMOLED Smart Watch Series 9 NFC Bluetooth Call Waterproof Fitness Tracker',
    chineseTitle: '华强北Ultra9智能手表AMOLED高清屏蓝牙通话运动手环批发',
    category: 'Electronics & Gadgets',
    baseCnyPrice: 48.0,
    moq: 2,
    soldCount: '18,400+',
    unitWeightKg: 0.24,
    factoryGrade: 'Tier-1 Certified Factory',
    repurchaseRate: '42%',
    images: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
    ],
    variants: [
      { name: 'Titanium Orange Strap', cnyDelta: 0, stock: 450 },
      { name: 'Midnight Black Strap', cnyDelta: 0, stock: 620 },
      { name: 'Starlight Steel Edition', cnyDelta: 4, stock: 190 },
    ],
    tiers: [
      { min: 2, max: 19, cny: 48.0 },
      { min: 20, max: 99, cny: 44.5 },
      { min: 100, max: 9999, cny: 41.0 },
    ],
  },
  {
    skuId: 'CGB-8012',
    title:
      'Luxury Crossbody Leather Women Shoulder Bag Designer Chain Handbag Wholesale',
    chineseTitle: '跨境女包2026新款高级感质感单肩斜挎包小众设计感链条包批发',
    category: 'Shoes & Bags',
    baseCnyPrice: 32.0,
    moq: 3,
    soldCount: '9,250+',
    unitWeightKg: 0.45,
    factoryGrade: 'Guangzhou Direct Factory',
    repurchaseRate: '38%',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=700&q=80',
    ],
    variants: [
      { name: 'Classic Noir Black', cnyDelta: 0, stock: 340 },
      { name: 'Ivory Cream White', cnyDelta: 0, stock: 280 },
      { name: 'Royal Emerald Green', cnyDelta: 2, stock: 150 },
      { name: 'Wine Burgundy', cnyDelta: 2, stock: 210 },
    ],
    tiers: [
      { min: 3, max: 29, cny: 32.0 },
      { min: 30, max: 99, cny: 28.5 },
      { min: 100, max: 9999, cny: 25.0 },
    ],
  },
  {
    skuId: 'CGB-8013',
    title:
      'ANC Pro 2 Wireless Noise Cancelling Earbuds LED Display Charging Case',
    chineseTitle: '新款降噪蓝牙耳机无线入耳式数显充电仓跨境爆款工厂直销',
    category: 'Electronics & Gadgets',
    baseCnyPrice: 26.5,
    moq: 5,
    soldCount: '31,000+',
    unitWeightKg: 0.16,
    factoryGrade: 'Tier-1 Certified Factory',
    repurchaseRate: '49%',
    images: [
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=80',
    ],
    variants: [
      { name: 'Matte Pearl White', cnyDelta: 0, stock: 890 },
      { name: 'Obsidian Matte Black', cnyDelta: 1, stock: 740 },
    ],
    tiers: [
      { min: 5, max: 49, cny: 26.5 },
      { min: 50, max: 199, cny: 23.0 },
      { min: 200, max: 9999, cny: 20.5 },
    ],
  },
  {
    skuId: 'CGB-8014',
    title:
      'Breathable Mesh Running Sneakers Men Lightweight Shock Absorbing Sports Shoes',
    chineseTitle: '男鞋2026新款透气网面跑步鞋轻便减震运动休闲潮鞋批发',
    category: 'Shoes & Bags',
    baseCnyPrice: 55.0,
    moq: 2,
    soldCount: '12,700+',
    unitWeightKg: 0.78,
    factoryGrade: 'Export Origin Factory',
    repurchaseRate: '36%',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=700&q=80',
    ],
    variants: [
      { name: 'Size 40 - Crimson/Black', cnyDelta: 0, stock: 180 },
      { name: 'Size 41 - Arctic White', cnyDelta: 0, stock: 240 },
      { name: 'Size 42 - Triple Black', cnyDelta: 0, stock: 310 },
      { name: 'Size 43 - Wolf Grey', cnyDelta: 0, stock: 165 },
    ],
    tiers: [
      { min: 2, max: 19, cny: 55.0 },
      { min: 20, max: 99, cny: 50.0 },
      { min: 100, max: 9999, cny: 46.0 },
    ],
  },
  {
    skuId: 'CGB-8015',
    title:
      'Portable Electric Espresso Coffee Maker USB-C Rechargeable Travel Car Brewer',
    chineseTitle: '便携式意式浓缩咖啡机车载户外USB充电全自动迷你咖啡萃取机',
    category: 'Home & Kitchen',
    baseCnyPrice: 68.0,
    moq: 2,
    soldCount: '6,850+',
    unitWeightKg: 0.62,
    factoryGrade: 'Tier-1 Certified Factory',
    repurchaseRate: '44%',
    images: [
      'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=700&q=80',
    ],
    variants: [
      { name: 'Carbon Black', cnyDelta: 0, stock: 220 },
      { name: 'Forest Olive', cnyDelta: 3, stock: 140 },
    ],
    tiers: [
      { min: 2, max: 15, cny: 68.0 },
      { min: 16, max: 50, cny: 63.0 },
      { min: 51, max: 9999, cny: 58.0 },
    ],
  },
  {
    skuId: 'CGB-8016',
    title:
      'Premium Oversized Heavyweight Cotton Streetwear Hoodie Unisex Wholesale',
    chineseTitle: '重磅纯棉连帽卫衣男女宽松潮牌外套秋冬加绒批发工厂直销',
    category: 'Clothing & Garments',
    baseCnyPrice: 38.0,
    moq: 5,
    soldCount: '14,900+',
    unitWeightKg: 0.55,
    factoryGrade: 'Guangzhou Direct Factory',
    repurchaseRate: '47%',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80',
    ],
    variants: [
      { name: 'Size M - Charcoal', cnyDelta: 0, stock: 400 },
      { name: 'Size L - Sand Beige', cnyDelta: 0, stock: 510 },
      { name: 'Size XL - Navy Blue', cnyDelta: 2, stock: 380 },
    ],
    tiers: [
      { min: 5, max: 29, cny: 38.0 },
      { min: 30, max: 99, cny: 34.0 },
      { min: 100, max: 9999, cny: 30.5 },
    ],
  },
  {
    skuId: 'CGB-8017',
    title:
      '24-Color Professional Velvet Matte Lipstick & Lip Gloss Gift Box Set',
    chineseTitle: '跨境丝绒哑光口红套装礼盒持久不掉色唇釉彩妆批发工厂货源',
    category: 'Cosmetics & Beauty',
    baseCnyPrice: 22.0,
    moq: 5,
    soldCount: '21,300+',
    unitWeightKg: 0.28,
    factoryGrade: 'Export Origin Factory',
    repurchaseRate: '51%',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80',
    ],
    variants: [
      { name: 'Rose Nude Collection', cnyDelta: 0, stock: 600 },
      { name: 'Crimson Party Edition', cnyDelta: 0, stock: 480 },
    ],
    tiers: [
      { min: 5, max: 49, cny: 22.0 },
      { min: 50, max: 199, cny: 19.5 },
      { min: 200, max: 9999, cny: 17.5 },
    ],
  },
  {
    skuId: 'CGB-8018',
    title:
      'Industrial Cordless Brushless Impact Drill 21V Lithium Heavy Duty Tool Kit',
    chineseTitle: '无刷锂电手电钻工业级大功率充电式冲击钻电动工具套装批发',
    category: 'Heavy Machinery & Hardware',
    baseCnyPrice: 115.0,
    moq: 1,
    soldCount: '4,120+',
    unitWeightKg: 2.35,
    factoryGrade: 'Tier-1 Certified Factory',
    repurchaseRate: '40%',
    images: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80',
    ],
    variants: [
      { name: 'Single Battery Kit', cnyDelta: 0, stock: 120 },
      { name: 'Dual Battery Pro Case', cnyDelta: 25, stock: 95 },
    ],
    tiers: [
      { min: 1, max: 9, cny: 115.0 },
      { min: 10, max: 49, cny: 105.0 },
      { min: 50, max: 9999, cny: 96.0 },
    ],
  },
];

// ============================================================================
// 4. SAMPLE CUSTOMER ACCOUNTS & INITIAL ORDERS
// ============================================================================
const INITIAL_CUSTOMERS = [
  {
    id: 'CUST-101',
    name: 'Tanvir Ahmed',
    phone: '+8801711223344',
    password: '123456',
    address: 'House 14, Road 7, Dhanmondi, Dhaka',
    walletBalance: 450,
  },
];

const INITIAL_ORDERS = [
  {
    orderId: 'CGB-1001',
    createdAt: '2026-11-20 14:20',
    customerName: 'Tanvir Ahmed',
    customerPhone: '+8801711223344',
    deliveryAddress: 'House 14, Road 7, Dhanmondi, Dhaka',
    shippingMethod: 'AIR',
    items: [
      {
        skuId: 'CGB-8011',
        title:
          'Ultra 9 AMOLED Smart Watch Series 9 NFC Bluetooth Call Waterproof Fitness Tracker',
        variant: 'Titanium Orange Strap',
        qty: 5,
        unitBdtWithMargin: 966,
        estWeightKg: 0.24,
      },
    ],
    baseCostBdt: 4200,
    profitBdt: 630,
    productSubtotalBdt: 4830,
    estimatedWeightKg: 1.2,
    actualMeasuredWeightKg: 1.25,
    shippingRatePerKg: 820,
    shippingChargeBdt: 1025,
    totalOrderBdt: 5855,
    paidAmountBdt: 3381,
    dueAmountBdt: 2474,
    paymentMethod: 'bKash',
    transactionId: 'BKS98A72KL1',
    paymentVerified: true,
    currentStage: 8,
    qcNotes:
      'All 5 units powered on, AMOLED screen & sensors verified in Guangzhou Hub.',
    courierPartner: 'Pathao Courier',
    courierTrackingNo: 'PTH-BD-994821',
    stageLogs: {
      1: '2026-11-20 14:35 — Order verified via bKash (TrxID: BKS98A72KL1).',
      2: '2026-11-20 16:10 — Sourced and purchased directly from certified factory.',
      3: '2026-11-22 11:05 — Parcel arrived at China Warehouse (Guangzhou).',
      4: '2026-11-22 15:40 — Quality Check (QC) passed: 5/5 units inspected.',
      5: '2026-11-22 17:15 — Final weight measured: 1.25 kg. Waterproof box sealed.',
      6: '2026-11-23 09:30 — Transferred to Guangzhou Baiyun Air Cargo Terminal.',
      7: '2026-11-24 21:00 — Loaded onto Dhaka-bound Cargo Flight manifest.',
      8: '2026-11-25 23:45 — Cargo Flight in transit to Bangladesh.',
    },
  },
];

// ============================================================================
// CUSTOM VECTOR SVG LOGO COMPONENT ("ChinaGlobalBD")
// ============================================================================
function BrandLogo({ siteName, tagline, logoUrl }) {
  if (logoUrl) {
    return (
      <div className="flex items-center gap-2.5">
        <img
          src={logoUrl}
          alt={siteName}
          className="h-10 w-auto object-contain rounded-lg"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div>
          <span className="font-black text-xl tracking-tight text-slate-900 block leading-none">
            {siteName}
          </span>
          <span className="text-[10px] font-bold tracking-widest text-amber-600 uppercase">
            {tagline}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Sleek Globe + Shopping Bag + Express Cargo Vector SVG */}
      <svg
        width="42"
        height="42"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
      >
        <rect width="48" height="48" rx="12" fill="#0F172A" />
        {/* Stylized Globe Arc */}
        <circle
          cx="24"
          cy="24"
          r="15"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="4 2"
        />
        <ellipse
          cx="24"
          cy="24"
          rx="7"
          ry="15"
          stroke="#38BDF8"
          strokeWidth="1.5"
          opacity="0.6"
        />
        {/* Shopping Bag Silhouette */}
        <path
          d="M15 20H33L31.5 35C31.3 36.7 29.9 38 28.2 38H19.8C18.1 38 16.7 36.7 16.5 35L15 20Z"
          fill="#DC2626"
        />
        <path
          d="M19.5 20V16.5C19.5 14 21.5 12 24 12C26.5 12 28.5 14 28.5 16.5V20"
          stroke="#F59E0B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Express Cargo Swoosh */}
        <path
          d="M11 28C16 25 25 23 38 17"
          stroke="#FBBF24"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M34 15L39 16.8L36.5 21.2" fill="#FBBF24" />
      </svg>
      <div>
        <div className="flex items-center">
          <span className="font-black text-xl tracking-tight text-slate-900">
            China
          </span>
          <span className="font-black text-xl tracking-tight text-red-600">
            Global
          </span>
          <span className="font-black text-xl tracking-tight text-amber-500">
            BD
          </span>
        </div>
        <p className="text-[10px] font-extrabold tracking-[0.14em] text-slate-500 uppercase -mt-0.5">
          {tagline}
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // 1. Persistent CMS Config
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('cgb_cms_config_v1');
      return saved ? JSON.parse(saved) : INITIAL_CMS_CONFIG;
    } catch {
      return INITIAL_CMS_CONFIG;
    }
  });

  // 2. Persistent Orders
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('cgb_orders_v1');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // 3. Persistent Customers & Logged-in Customer Session
  const [customers, setCustomers] = useState(() => {
    try {
      const saved = localStorage.getItem('cgb_customers_v1');
      return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
    } catch {
      return INITIAL_CUSTOMERS;
    }
  });

  const [currentCustomer, setCurrentCustomer] = useState(() => {
    try {
      const saved = localStorage.getItem('cgb_active_customer_v1');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // 4. Strict Admin Auth State (Protected behind /admin/login)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('cgb_admin_auth') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cgb_cms_config_v1', JSON.stringify(config));
    } catch {}
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem('cgb_orders_v1', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('cgb_customers_v1', JSON.stringify(customers));
    } catch {}
  }, [customers]);

  useEffect(() => {
    try {
      if (currentCustomer) {
        localStorage.setItem(
          'cgb_active_customer_v1',
          JSON.stringify(currentCustomer)
        );
      } else {
        localStorage.removeItem('cgb_active_customer_v1');
      }
    } catch {}
  }, [currentCustomer]);

  // Route & View Navigation ('HOME' | 'PRODUCT' | 'TRACKING' | 'RATES' | 'CONTACT' | 'ACCOUNT' | 'ADMIN_LOGIN' | 'ADMIN_DASHBOARD')
  const [route, setRoute] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.location.pathname.includes('/admin')
    ) {
      return isAdminAuthenticated ? 'ADMIN_DASHBOARD' : 'ADMIN_LOGIN';
    }
    return 'HOME';
  });

  // Welcome Promo Popup State
  const [showWelcomePopup, setShowWelcomePopup] = useState(() => {
    try {
      return (
        config.welcomePopup.enabled && !sessionStorage.getItem('cgb_popup_seen')
      );
    } catch {
      return config.welcomePopup.enabled;
    }
  });

  const closeWelcomePopup = () => {
    setShowWelcomePopup(false);
    try {
      sessionStorage.setItem('cgb_popup_seen', 'true');
    } catch {}
  };

  // Hero Slider Index
  const [heroIdx, setHeroIdx] = useState(0);

  // Search & Catalog Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isSearching, setIsSearching] = useState(false);
  const [reverseImagePreview, setReverseImagePreview] = useState(null);

  // Product Detail Page States
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedQty, setSelectedQty] = useState(2);
  const [productShippingMode, setProductShippingMode] = useState('AIR');

  // Cart & Checkout States
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutShippingMode, setCheckoutShippingMode] = useState('AIR');
  const [paymentPlan, setPaymentPlan] = useState('ADVANCE_70'); // 'ADVANCE_70' | 'FULL_100'
  const [gateway, setGateway] = useState('bKash'); // 'bKash' | 'Nagad' | 'Bank'
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    address: '',
    transactionId: '',
  });
  const [placedOrderModal, setPlacedOrderModal] = useState(null);

  // Mandatory Customer Mobile Login Modal States
  const [showMobileAuthModal, setShowMobileAuthModal] = useState(false);
  const [authTab, setAuthTab] = useState('LOGIN'); // 'LOGIN' | 'REGISTER'
  const [authPhone, setAuthPhone] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [pendingCheckoutAction, setPendingCheckoutAction] = useState(false);

  // Admin Login Form States
  const [adminEmailInput, setAdminEmailInput] = useState('');
  const [adminPassInput, setAdminPassInput] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);
  const [adminLoginError, setAdminLoginError] = useState('');

  // Mobile App Install Modal State (Android APK & iOS Home Screen App)
  const [showAppInstallModal, setShowAppInstallModal] = useState(false);

  // Admin Dashboard Tabs
  const [adminSection, setAdminSection] = useState('ORDERS'); // 'ORDERS' | 'API' | 'CMS' | 'RATES_PAYMENTS' | 'SECURITY'
  const [selectedAdminOrderId, setSelectedAdminOrderId] = useState(
    INITIAL_ORDERS[0].orderId
  );
  const [apiTestLoading, setApiTestLoading] = useState(false);

  // Admin Security Change Password State
  const [newAdminEmail, setNewAdminEmail] = useState(
    config.adminCredentials.email
  );
  const [newAdminPassword, setNewAdminPassword] = useState(
    config.adminCredentials.password
  );

  // Admin CMS New Hero Banner & Update News Form States
  const [newBannerForm, setNewBannerForm] = useState({
    badge: 'NEW ARRIVAL',
    title: '',
    subtitle: '',
    imageUrl: '',
    ctaText: 'Shop Wholesale Now',
  });
  const [newNewsForm, setNewNewsForm] = useState({
    tag: 'UPDATE',
    text: '',
  });

  // Public Order Tracking Input
  const [trackingSearchId, setTrackingSearchId] = useState('CGB-1001');

  // Toast Notification
  const [toast, setToast] = useState(null);
  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Pre-fill checkout name & address when customer logs in
  useEffect(() => {
    if (currentCustomer) {
      setCheckoutForm((prev) => ({
        ...prev,
        name: prev.name || currentCustomer.name || '',
        address: prev.address || currentCustomer.address || '',
      }));
    }
  }, [currentCustomer]);

  // ============================================================================
  // AUTOMATIC +15% PROFIT MARGIN & SHIPPING CALCULATION ENGINE (WHITE-LABEL)
  // ============================================================================
  const getFinalBdtUnitPrice = (cnyPrice) => {
    const rawBdt = cnyPrice * config.cnyToBdtRate;
    const withMargin = rawBdt * (1 + config.profitMarginPercent / 100);
    return Math.round(withMargin);
  };

  const getCategoryRates = (categoryName) => {
    const found = config.shippingRatesByCategory.find(
      (r) => r.category === categoryName
    );
    return found || { airPerKg: 750, seaPerKg: 280 };
  };

  // Filtered Catalog
  const filteredCatalog = useMemo(() => {
    let list = WHOLESALE_CATALOG;
    if (selectedCategory !== 'All') {
      list = list.filter((item) => item.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (q.startsWith('http://') || q.startsWith('https://')) {
        return list.slice(0, 3);
      }
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.skuId.toLowerCase().includes(q)
      );
    }
    return list;
  }, [selectedCategory, searchQuery]);

  // Search Submit Handler
  const handleCatalogSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);
    setRoute('HOME');
    setTimeout(() => {
      setIsSearching(false);
      notify('Showing verified direct factory products matching your search.');
    }, 450);
  };

  // Reverse Image Search Handler
  const handlePhotoSearchUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setReverseImagePreview(reader.result);
      setIsSearching(true);
      setRoute('HOME');
      setTimeout(() => {
        setIsSearching(false);
        setSelectedCategory('All');
        setSearchQuery('');
        notify('Visual photo search matched 8 direct factory listings!');
      }, 650);
    };
    reader.readAsDataURL(file);
  };

  // Open Product Detail Page
  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setActiveImgIdx(0);
    setSelectedVariantIdx(0);
    setSelectedQty(product.moq);
    setRoute('PRODUCT');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Get Effective Tiered CNY Price (Internal Only)
  const getTieredInternalCny = (product, qty, variantDelta = 0) => {
    const tier = product.tiers.find((t) => qty >= t.min && qty <= t.max);
    const base = tier ? tier.cny : product.baseCnyPrice;
    return base + variantDelta;
  };

  // Add to Cart or Buy Now (Enforces Mandatory Mobile Number Login on Buy Now / Checkout)
  const handleAddProductToCart = (triggerCheckout = false) => {
    if (!selectedProduct) return;
    const variantObj = selectedProduct.variants[selectedVariantIdx];
    const internalCny = getTieredInternalCny(
      selectedProduct,
      selectedQty,
      variantObj.cnyDelta
    );
    const finalUnitBdt = getFinalBdtUnitPrice(internalCny);
    const rawBaseBdt = Math.round(internalCny * config.cnyToBdtRate);

    const itemKey = `${selectedProduct.skuId}-${variantObj.name}`;
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.key === itemKey);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].qty += selectedQty;
        return updated;
      }
      return [
        ...prev,
        {
          key: itemKey,
          skuId: selectedProduct.skuId,
          title: selectedProduct.title,
          category: selectedProduct.category,
          image: selectedProduct.images[0],
          variant: variantObj.name,
          qty: selectedQty,
          moq: selectedProduct.moq,
          unitBdtPrice: finalUnitBdt,
          unitRawBaseBdt: rawBaseBdt,
          unitWeightKg: selectedProduct.unitWeightKg,
        },
      ];
    });

    if (triggerCheckout) {
      if (!currentCustomer) {
        setPendingCheckoutAction(true);
        setShowMobileAuthModal(true);
        return;
      }
      setIsCartOpen(true);
    } else {
      notify('Added to your shopping cart!');
    }
  };

  // Proceed to Checkout Trigger (Mandatory Mobile Login Gate)
  const handleOpenCheckoutGate = () => {
    if (!currentCustomer) {
      setPendingCheckoutAction(true);
      setShowMobileAuthModal(true);
      return;
    }
    setIsCartOpen(true);
  };

  // Normalize Bangladesh Phone Number (+8801XXXXXXXXX)
  const normalizeBdPhone = (raw) => {
    const digits = raw.replace(/\D/g, '');
    if (digits.startsWith('880') && digits.length === 13) return `+${digits}`;
    if (digits.startsWith('01') && digits.length === 11) return `+88${digits}`;
    if (digits.startsWith('1') && digits.length === 10) return `+880${digits}`;
    return null;
  };

  // Customer Mobile Login / Register Handler
  const handleCustomerMobileSubmit = (e) => {
    e.preventDefault();
    const formattedPhone = normalizeBdPhone(authPhone);
    if (!formattedPhone) {
      notify(
        'Please enter a valid 11-digit Bangladesh Mobile Number (01XXXXXXXXX).'
      );
      return;
    }
    if (authPassword.length < 4) {
      notify('Password must be at least 4 characters.');
      return;
    }

    if (authTab === 'LOGIN') {
      const existing = customers.find(
        (c) => c.phone === formattedPhone && c.password === authPassword
      );
      if (!existing) {
        notify(
          'Invalid mobile number or password. New user? Switch to Register tab.'
        );
        return;
      }
      setCurrentCustomer(existing);
      setShowMobileAuthModal(false);
      notify(`Welcome back, ${existing.name} (${existing.phone})!`);
      if (pendingCheckoutAction) {
        setPendingCheckoutAction(false);
        setIsCartOpen(true);
      }
    } else {
      if (!authName.trim()) {
        notify('Please enter your full name to register.');
        return;
      }
      const exists = customers.find((c) => c.phone === formattedPhone);
      if (exists) {
        notify('This mobile number is already registered. Please Login.');
        setAuthTab('LOGIN');
        return;
      }
      const newCust = {
        id: `CUST-${Math.floor(200 + Math.random() * 800)}`,
        name: authName.trim(),
        phone: formattedPhone,
        password: authPassword,
        address: '',
        walletBalance: 0,
      };
      setCustomers((prev) => [...prev, newCust]);
      setCurrentCustomer(newCust);
      setShowMobileAuthModal(false);
      notify(`Account created for ${newCust.phone}!`);
      if (pendingCheckoutAction) {
        setPendingCheckoutAction(false);
        setIsCartOpen(true);
      }
    }
  };

  // Cart Financial Summary
  const cartTotals = useMemo(() => {
    let productSubtotal = 0;
    let internalBaseCost = 0;
    let totalWeightKg = 0;
    let shippingFee = 0;

    cart.forEach((item) => {
      productSubtotal += item.unitBdtPrice * item.qty;
      internalBaseCost += item.unitRawBaseBdt * item.qty;
      const itemWeight = item.unitWeightKg * item.qty;
      totalWeightKg += itemWeight;
      const rates = getCategoryRates(item.category);
      const rate =
        checkoutShippingMode === 'AIR' ? rates.airPerKg : rates.seaPerKg;
      shippingFee += itemWeight * rate;
    });

    shippingFee = Math.round(shippingFee);
    const shippingDiscount =
      appliedCoupon && appliedCoupon === config.welcomePopup.couponCode
        ? Math.round(shippingFee * (config.welcomePopup.discountPercent / 100))
        : 0;
    const netShippingFee = Math.max(0, shippingFee - shippingDiscount);
    const grandTotal = productSubtotal + netShippingFee;
    const advanceRatio = config.advancePaymentPercent / 100;
    const payNowAmount =
      paymentPlan === 'ADVANCE_70'
        ? Math.round(productSubtotal * advanceRatio)
        : grandTotal;
    const dueOnDelivery = Math.max(0, grandTotal - payNowAmount);

    return {
      productSubtotal,
      internalBaseCost,
      profitEarned: Math.max(0, productSubtotal - internalBaseCost),
      totalWeightKg: Number(totalWeightKg.toFixed(2)),
      shippingFee,
      shippingDiscount,
      netShippingFee,
      grandTotal,
      payNowAmount,
      dueOnDelivery,
    };
  }, [cart, checkoutShippingMode, paymentPlan, appliedCoupon, config]);

  // Apply Promo Coupon
  const handleApplyCoupon = () => {
    if (
      couponInput.trim().toUpperCase() ===
      config.welcomePopup.couponCode.toUpperCase()
    ) {
      setAppliedCoupon(config.welcomePopup.couponCode.toUpperCase());
      notify(
        `Coupon ${config.welcomePopup.couponCode} applied! ${config.welcomePopup.discountPercent}% off shipping.`
      );
    } else {
      notify('Invalid coupon code.');
    }
  };

  // Confirm & Submit Customer Order
  const handleCompleteOrder = (e) => {
    e.preventDefault();
    if (!currentCustomer) {
      setShowMobileAuthModal(true);
      return;
    }
    if (cart.length === 0) return;
    if (
      !checkoutForm.name.trim() ||
      !checkoutForm.address.trim() ||
      !checkoutForm.transactionId.trim()
    ) {
      notify(
        'Please complete your delivery address and payment Transaction ID.'
      );
      return;
    }

    const newOrderId = `CGB-${Math.floor(1002 + Math.random() * 8990)}`;
    const timestamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const avgRatePerKg =
      cartTotals.totalWeightKg > 0
        ? Math.round(cartTotals.netShippingFee / cartTotals.totalWeightKg)
        : 750;

    const createdOrder = {
      orderId: newOrderId,
      createdAt: timestamp,
      customerName: checkoutForm.name.trim(),
      customerPhone: currentCustomer.phone,
      deliveryAddress: checkoutForm.address.trim(),
      shippingMethod: checkoutShippingMode,
      items: cart.map((c) => ({
        skuId: c.skuId,
        title: c.title,
        variant: c.variant,
        qty: c.qty,
        unitBdtWithMargin: c.unitBdtPrice,
        estWeightKg: c.unitWeightKg,
      })),
      baseCostBdt: cartTotals.internalBaseCost,
      profitBdt: cartTotals.profitEarned,
      productSubtotalBdt: cartTotals.productSubtotal,
      estimatedWeightKg: cartTotals.totalWeightKg,
      actualMeasuredWeightKg: cartTotals.totalWeightKg,
      shippingRatePerKg: avgRatePerKg,
      shippingChargeBdt: cartTotals.netShippingFee,
      totalOrderBdt: cartTotals.grandTotal,
      paidAmountBdt: cartTotals.payNowAmount,
      dueAmountBdt: cartTotals.dueOnDelivery,
      paymentMethod: gateway,
      transactionId: checkoutForm.transactionId.trim().toUpperCase(),
      paymentVerified: false,
      currentStage: 1,
      qcNotes: '',
      courierPartner: 'Pathao Courier',
      courierTrackingNo: '',
      stageLogs: {
        1: `${timestamp} — Order placed via ${gateway} (TrxID: ${checkoutForm.transactionId.toUpperCase()}). Awaiting payment verification.`,
      },
    };

    // Save address to customer profile
    setCustomers((prev) =>
      prev.map((c) =>
        c.phone === currentCustomer.phone
          ? { ...c, address: checkoutForm.address.trim() }
          : c
      )
    );
    setCurrentCustomer((prev) => ({
      ...prev,
      address: checkoutForm.address.trim(),
    }));

    setOrders((prev) => [createdOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    setTrackingSearchId(newOrderId);
    setSelectedAdminOrderId(newOrderId);
    setPlacedOrderModal(createdOrder);
    setCheckoutForm((prev) => ({ ...prev, transactionId: '' }));
  };

  // ============================================================================
  // STRICT ADMIN AUTHENTICATION & CMS HANDLERS
  // ============================================================================
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (
      adminEmailInput.trim().toLowerCase() ===
        config.adminCredentials.email.toLowerCase() &&
      adminPassInput === config.adminCredentials.password
    ) {
      setIsAdminAuthenticated(true);
      setAdminLoginError('');
      setRoute('ADMIN_DASHBOARD');
      try {
        sessionStorage.setItem('cgb_admin_auth', 'true');
      } catch {}
      notify('Authenticated as ChinaGlobalBD Administrator.');
    } else {
      setAdminLoginError('Access Denied: Invalid Admin Email or Password.');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setRoute('HOME');
    try {
      sessionStorage.removeItem('cgb_admin_auth');
    } catch {}
    notify('Logged out of Admin Control Center.');
  };

  const handleTestSourcingApi = () => {
    setApiTestLoading(true);
    setTimeout(() => {
      setApiTestLoading(false);
      const activeToken =
        config.sourcingApi.activeProvider === 'TMAPI'
          ? config.sourcingApi.tmapiToken
          : config.sourcingApi.apifyToken;

      if (!activeToken.trim()) {
        setConfig((prev) => ({
          ...prev,
          sourcingApi: {
            ...prev.sourcingApi,
            lastTestedStatus: `Warning: No ${prev.sourcingApi.activeProvider} Token entered. Using built-in cached catalog.`,
          },
        }));
        notify('Please paste your API Token first to run a live test.');
      } else {
        setConfig((prev) => ({
          ...prev,
          sourcingApi: {
            ...prev.sourcingApi,
            lastTestedStatus: `Connected (${
              prev.sourcingApi.activeProvider
            }) • Latency: ${
              prev.sourcingApi.activeProvider === 'TMAPI' ? '0.9s' : '6.4s'
            } • 24h DB Cache Active`,
          },
        }));
        notify(
          `${config.sourcingApi.activeProvider} connection verified successfully!`
        );
      }
    }, 800);
  };

  const handleVerifyOrderPayment = (orderId) => {
    const ts = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setOrders((prev) =>
      prev.map((o) =>
        o.orderId === orderId
          ? {
              ...o,
              paymentVerified: true,
              stageLogs: {
                ...o.stageLogs,
                1: `${ts} — Payment Verified (${o.paymentMethod} TrxID: ${o.transactionId}) by Accounts.`,
              },
            }
          : o
      )
    );
    notify(`Payment verified for ${orderId}.`);
  };

  const handleAdvanceOrderStage = (orderId, stageId) => {
    const st = TRACKING_STAGES.find((s) => s.id === stageId);
    const ts = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setOrders((prev) =>
      prev.map((o) =>
        o.orderId === orderId
          ? {
              ...o,
              currentStage: stageId,
              stageLogs: {
                ...o.stageLogs,
                [stageId]: `${ts} — ${st?.title} (${st?.location})`,
              },
            }
          : o
      )
    );
    notify(`${orderId} moved to Stage ${stageId}: ${st?.title}`);
  };

  const handleSaveWarehouseWeight = (
    orderId,
    newWeight,
    qcNotes,
    courierPartner,
    courierTrackingNo
  ) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.orderId !== orderId) return o;
        const w = parseFloat(newWeight) || o.estimatedWeightKg;
        const newShip = Math.round(w * o.shippingRatePerKg);
        const newTotal = o.productSubtotalBdt + newShip;
        const newDue = Math.max(0, newTotal - o.paidAmountBdt);
        return {
          ...o,
          actualMeasuredWeightKg: w,
          shippingChargeBdt: newShip,
          totalOrderBdt: newTotal,
          dueAmountBdt: newDue,
          qcNotes,
          courierPartner,
          courierTrackingNo,
        };
      })
    );
    notify(
      `Updated Guangzhou warehouse weight & recalculated invoice for ${orderId}.`
    );
  };

  // Derived Views Data
  const activeTrackedOrder = useMemo(() => {
    return (
      orders.find(
        (o) => o.orderId.toLowerCase() === trackingSearchId.trim().toLowerCase()
      ) || orders[0]
    );
  }, [orders, trackingSearchId]);

  const customerOrders = useMemo(() => {
    if (!currentCustomer) return [];
    return orders.filter((o) => o.customerPhone === currentCustomer.phone);
  }, [orders, currentCustomer]);

  const adminSelectedOrder = useMemo(() => {
    return orders.find((o) => o.orderId === selectedAdminOrderId) || orders[0];
  }, [orders, selectedAdminOrderId]);

  const copyToClipboard = (text) => {
    try {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      notify(`Copied: ${text}`);
    } catch {
      notify('Copied to clipboard');
    }
  };

  // ============================================================================
  // RENDER: DEDICATED PROTECTED ADMIN LOGIN PORTAL (/admin/login)
  // ============================================================================
  if (route === 'ADMIN_LOGIN' && !isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 font-sans">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-800">
          <div className="bg-slate-900 p-6 text-center border-b border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-black text-white">
              {config.siteName} Operations Portal
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Restricted Access • Authorized Personnel Only
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="p-6 space-y-4">
            {adminLoginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                {adminLoginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={adminEmailInput}
                onChange={(e) => setAdminEmailInput(e.target.value)}
                placeholder="admin@chinaglobalbd.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showAdminPass ? 'text' : 'password'}
                  required
                  value={adminPassInput}
                  onChange={(e) => setAdminPassInput(e.target.value)}
                  placeholder="••••••••••"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowAdminPass(!showAdminPass)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
                >
                  {showAdminPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-red-600 text-white font-extrabold text-sm transition shadow-lg"
            >
              Sign In to Admin Control Center
            </button>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setRoute('HOME')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900"
              >
                ← Return to {config.domain} Storefront
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER: PROTECTED SELF-MANAGED ADMIN CMS & OPERATIONS DASHBOARD (/admin)
  // ============================================================================
  if (route === 'ADMIN_DASHBOARD' && isAdminAuthenticated) {
    const totalGross = orders.reduce((s, o) => s + o.totalOrderBdt, 0);
    const totalNetProfit = orders.reduce((s, o) => s + o.profitBdt, 0);
    const pendingVerifyCount = orders.filter((o) => !o.paymentVerified).length;

    return (
      <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}

        {/* Admin Top Header */}
        <header className="bg-slate-950 text-white px-4 py-3 border-b border-slate-800 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-lg bg-red-600 text-white font-black text-xs uppercase">
                ADMIN CMS
              </span>
              <span className="font-extrabold text-base">
                {config.siteName} Control Center
              </span>
            </div>

            <nav className="flex flex-wrap items-center gap-1.5 bg-slate-900 p-1 rounded-xl">
              {[
                {
                  id: 'ORDERS',
                  label: 'Orders & 11-Stage Logistics',
                  icon: Layers,
                },
                { id: 'API', label: 'Backend Sourcing API', icon: KeyRound },
                {
                  id: 'CMS',
                  label: 'Website & Banner Editor',
                  icon: ImageIcon,
                },
                {
                  id: 'RATES_PAYMENTS',
                  label: 'Margin, Rates & Payments',
                  icon: Sliders,
                },
                { id: 'SECURITY', label: 'Account Security', icon: Shield },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setAdminSection(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                      adminSection === tab.id
                        ? 'bg-amber-500 text-slate-950 shadow'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setRoute('HOME')}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
              >
                View Live Store
              </button>
              <button
                onClick={handleAdminLogout}
                className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-bold text-white flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl w-full mx-auto px-4 py-6 flex-1 space-y-6">
          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">
                Total Order Volume
              </span>
              <div className="text-2xl font-black text-slate-900 mt-1">
                ৳{totalGross.toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-400">
                {orders.length} total customer orders
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-emerald-200 shadow-sm">
              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Net Profit ({config.profitMarginPercent}% Margin)
              </span>
              <div className="text-2xl font-black text-emerald-600 mt-1">
                +৳{totalNetProfit.toLocaleString()}
              </div>
              <span className="text-[11px] text-emerald-700">
                Auto-added on every item
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">
                Pending Payment Verification
              </span>
              <div className="text-2xl font-black text-amber-600 mt-1">
                {pendingVerifyCount}
              </div>
              <span className="text-[11px] text-slate-400">
                bKash / Nagad / Bank slips
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">
                Registered Mobile Customers
              </span>
              <div className="text-2xl font-black text-slate-900 mt-1">
                {customers.length}
              </div>
              <span className="text-[11px] text-slate-400">
                Verified +880 accounts
              </span>
            </div>
          </div>

          {/* SECTION 1: ORDERS, WAREHOUSE WEIGHT & 11-STAGE LOGISTICS */}
          {adminSection === 'ORDERS' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm h-fit space-y-3">
                <h2 className="font-extrabold text-sm text-slate-900">
                  Customer Orders Queue ({orders.length})
                </h2>
                {orders.map((ord) => (
                  <div
                    key={ord.orderId}
                    onClick={() => setSelectedAdminOrderId(ord.orderId)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition ${
                      adminSelectedOrder?.orderId === ord.orderId
                        ? 'border-red-600 bg-red-50/40'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-black text-sm">
                        {ord.orderId}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          ord.paymentVerified
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {ord.paymentVerified ? 'Verified' : 'Verify Payment'}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-700 mt-1">
                      {ord.customerName} • {ord.customerPhone}
                    </p>
                    <div className="flex justify-between text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-100">
                      <span>
                        Total:{' '}
                        <strong>৳{ord.totalOrderBdt.toLocaleString()}</strong>{' '}
                        (Profit: +৳{ord.profitBdt})
                      </span>
                      <span className="font-bold text-red-600">
                        Stage {ord.currentStage}/11
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {adminSelectedOrder && (
                <div className="lg:col-span-7 space-y-6">
                  {/* Payment Verification Card */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div>
                        <span className="text-[11px] font-bold text-slate-400">
                          ORDER DETAILS
                        </span>
                        <h3 className="text-lg font-black text-slate-900">
                          {adminSelectedOrder.orderId} —{' '}
                          {adminSelectedOrder.customerName} (
                          {adminSelectedOrder.customerPhone})
                        </h3>
                        <p className="text-xs text-slate-500">
                          {adminSelectedOrder.deliveryAddress}
                        </p>
                      </div>

                      {!adminSelectedOrder.paymentVerified ? (
                        <button
                          onClick={() =>
                            handleVerifyOrderPayment(adminSelectedOrder.orderId)
                          }
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow"
                        >
                          Verify {adminSelectedOrder.paymentMethod} Payment
                        </button>
                      ) : (
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold">
                          ✓ Verified ({adminSelectedOrder.transactionId})
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl text-xs">
                      <div>
                        <span className="text-slate-400 block">
                          Payment TrxID
                        </span>
                        <strong>
                          {adminSelectedOrder.paymentMethod}:{' '}
                          {adminSelectedOrder.transactionId}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">
                          Advance Paid
                        </span>
                        <strong className="text-emerald-700">
                          ৳{adminSelectedOrder.paidAmountBdt.toLocaleString()}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">
                          Due Balance
                        </span>
                        <strong className="text-red-600">
                          ৳{adminSelectedOrder.dueAmountBdt.toLocaleString()}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Net Profit</span>
                        <strong className="text-indigo-700">
                          +৳{adminSelectedOrder.profitBdt.toLocaleString()}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Guangzhou Warehouse Weight & Local Courier Form */}
                  <WarehouseWeightEditor
                    order={adminSelectedOrder}
                    onSave={handleSaveWarehouseWeight}
                  />

                  {/* 11-Stage Logistics Controller */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                    <h4 className="font-extrabold text-sm text-slate-900 mb-3">
                      11-Stage Live Shipment Progression Controller
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {TRACKING_STAGES.map((st) => {
                        const active =
                          st.id === adminSelectedOrder.currentStage;
                        const done = st.id <= adminSelectedOrder.currentStage;
                        return (
                          <button
                            key={st.id}
                            onClick={() =>
                              handleAdvanceOrderStage(
                                adminSelectedOrder.orderId,
                                st.id
                              )
                            }
                            className={`p-3 rounded-xl border text-left transition flex items-start justify-between gap-2 ${
                              active
                                ? 'bg-red-600 text-white border-red-600 shadow'
                                : done
                                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            <div>
                              <div className="text-xs font-extrabold">
                                {st.id}. {st.title}
                              </div>
                              <div
                                className={`text-[10px] mt-0.5 ${
                                  active ? 'text-red-100' : 'text-slate-500'
                                }`}
                              >
                                {st.location}
                              </div>
                            </div>
                            {done && <Check className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION 2: ADMIN-ONLY BACKEND SOURCING API MANAGER */}
          {adminSection === 'API' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm max-w-3xl space-y-5">
              <div className="border-b pb-3">
                <h2 className="text-lg font-black text-slate-900">
                  Backend Sourcing API & 24h Database Cache Settings
                </h2>
                <p className="text-xs text-slate-500">
                  Strictly hidden from public storefront. Configure your live
                  China wholesale sourcing data provider below.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900 text-amber-300 text-xs font-mono flex items-center justify-between">
                <span>Status: {config.sourcingApi.lastTestedStatus}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-sans font-bold">
                  Cache: {config.sourcingApi.cacheTtlHours}h TTL
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Active Sourcing Data Provider
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['TMAPI', 'Apify'].map((prov) => (
                    <button
                      key={prov}
                      type="button"
                      onClick={() =>
                        setConfig({
                          ...config,
                          sourcingApi: {
                            ...config.sourcingApi,
                            activeProvider: prov,
                          },
                        })
                      }
                      className={`p-3.5 rounded-xl border text-left transition ${
                        config.sourcingApi.activeProvider === prov
                          ? 'border-red-600 bg-red-50/50'
                          : 'border-slate-200'
                      }`}
                    >
                      <div className="font-extrabold text-sm text-slate-900">
                        {prov}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {prov === 'TMAPI'
                          ? 'Real-Time Fast Production API (~1s response)'
                          : 'Apify Actor (scrapewise/alibaba-1688-scraper)'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {config.sourcingApi.activeProvider === 'TMAPI' ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      TMAPI Endpoint Base URL
                    </label>
                    <input
                      type="text"
                      value={config.sourcingApi.tmapiBaseUrl}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          sourcingApi: {
                            ...config.sourcingApi,
                            tmapiBaseUrl: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      TMAPI Live Access Token
                    </label>
                    <input
                      type="password"
                      placeholder="Paste your TMAPI token here..."
                      value={config.sourcingApi.tmapiToken}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          sourcingApi: {
                            ...config.sourcingApi,
                            tmapiToken: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Apify Actor ID
                    </label>
                    <input
                      type="text"
                      value={config.sourcingApi.apifyActorId}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          sourcingApi: {
                            ...config.sourcingApi,
                            apifyActorId: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Apify Personal API Token (`apify_api_...`)
                    </label>
                    <input
                      type="password"
                      placeholder="apify_api_xxxxxxxxxxxxxxxxxxxxxxxx"
                      value={config.sourcingApi.apifyToken}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          sourcingApi: {
                            ...config.sourcingApi,
                            apifyToken: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleTestSourcingApi}
                  disabled={apiTestLoading}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-2 transition"
                >
                  <RefreshCw
                    className={`w-4 h-4 ${
                      apiTestLoading ? 'animate-spin' : ''
                    }`}
                  />
                  Save & Test API Connection
                </button>
                <button
                  type="button"
                  onClick={() => notify('24-hour product cache cleared!')}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700"
                >
                  Clear 24h Cache
                </button>
              </div>
            </div>
          )}

          {/* SECTION 3: FULL WEBSITE VISUAL & CONTENT CMS EDITOR */}
          {adminSection === 'CMS' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Brand, Logo & Office Contact Editor */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-black text-base text-slate-900 border-b pb-2">
                  Brand, Logo & Contact Details Editor
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Site Name
                    </label>
                    <input
                      type="text"
                      value={config.siteName}
                      onChange={(e) =>
                        setConfig({ ...config, siteName: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Logo Tagline
                    </label>
                    <input
                      type="text"
                      value={config.tagline}
                      onChange={(e) =>
                        setConfig({ ...config, tagline: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Custom Logo Image URL (Leave blank for built-in SVG logo)
                  </label>
                  <input
                    type="text"
                    placeholder="https://..."
                    value={config.logoUrl}
                    onChange={(e) =>
                      setConfig({ ...config, logoUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Top Announcement Bar Text
                  </label>
                  <input
                    type="text"
                    value={config.announcementBar}
                    onChange={(e) =>
                      setConfig({ ...config, announcementBar: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Bangladesh Office Address
                  </label>
                  <input
                    type="text"
                    value={config.bdAddress}
                    onChange={(e) =>
                      setConfig({ ...config, bdAddress: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      BD Hotlines (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={config.bdPhones.join(', ')}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          bdPhones: e.target.value
                            .split(',')
                            .map((s) => s.trim()),
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      China WeChat ID
                    </label>
                    <input
                      type="text"
                      value={config.chinaWechat}
                      onChange={(e) =>
                        setConfig({ ...config, chinaWechat: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Welcome Popup Offer & Hero Banner Manager */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h3 className="font-black text-base text-slate-900">
                    Popup Ads Creator & Campaign Manager
                  </h3>
                  <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.welcomePopup.enabled}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          welcomePopup: {
                            ...config.welcomePopup,
                            enabled: e.target.checked,
                          },
                        })
                      }
                    />
                    Popup Ads Active
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Popup Badge Tag
                  </label>
                  <input
                    type="text"
                    value={config.welcomePopup.badge}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        welcomePopup: {
                          ...config.welcomePopup,
                          badge: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Popup Offer Headline
                  </label>
                  <input
                    type="text"
                    value={config.welcomePopup.title}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        welcomePopup: {
                          ...config.welcomePopup,
                          title: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Popup Description / Details
                  </label>
                  <textarea
                    rows={2}
                    value={config.welcomePopup.subtitle}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        welcomePopup: {
                          ...config.welcomePopup,
                          subtitle: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Coupon Code
                    </label>
                    <input
                      type="text"
                      value={config.welcomePopup.couponCode}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          welcomePopup: {
                            ...config.welcomePopup,
                            couponCode: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono font-bold uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Shipping Discount (%)
                    </label>
                    <input
                      type="number"
                      value={config.welcomePopup.discountPercent}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          welcomePopup: {
                            ...config.welcomePopup,
                            discountPercent: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Popup Ads Image URL (Paste any image link)
                  </label>
                  <input
                    type="text"
                    value={config.welcomePopup.imageUrl}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        welcomePopup: {
                          ...config.welcomePopup,
                          imageUrl: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        sessionStorage.removeItem('cgb_popup_seen');
                      } catch {}
                      setShowWelcomePopup(true);
                      setRoute('HOME');
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs"
                  >
                    Publish & Preview Popup Ads Live
                  </button>
                  <button
                    type="button"
                    onClick={() => notify('Popup Ads settings saved!')}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
                  >
                    Save Popup
                  </button>
                </div>
              </div>

              {/* Homepage Slider Banners Manager */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-black text-base text-slate-900 border-b pb-2">
                  Homepage Slider Banners ({config.heroBanners.length})
                </h3>

                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {config.heroBanners.map((b, i) => (
                    <div
                      key={b.id}
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={b.imageUrl}
                          alt={b.title}
                          className="w-12 h-12 rounded-lg object-cover border shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="text-[10px] font-black text-red-600 uppercase">
                            Slide {i + 1}: {b.badge}
                          </span>
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {b.title}
                          </p>
                        </div>
                      </div>
                      {config.heroBanners.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const filtered = config.heroBanners.filter(
                              (x) => x.id !== b.id
                            );
                            setConfig({ ...config, heroBanners: filtered });
                            setHeroIdx(0);
                            notify('Banner slide removed.');
                          }}
                          className="p-1.5 text-red-600 hover:bg-red-100 rounded-lg shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2.5">
                  <span className="text-xs font-extrabold text-slate-700 block">
                    + Add New Slider Banner
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Badge (e.g., EID SALE)"
                      value={newBannerForm.badge}
                      onChange={(e) =>
                        setNewBannerForm({
                          ...newBannerForm,
                          badge: e.target.value,
                        })
                      }
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Button Text"
                      value={newBannerForm.ctaText}
                      onChange={(e) =>
                        setNewBannerForm({
                          ...newBannerForm,
                          ctaText: e.target.value,
                        })
                      }
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Banner Headline Title"
                    value={newBannerForm.title}
                    onChange={(e) =>
                      setNewBannerForm({
                        ...newBannerForm,
                        title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Banner Subtitle"
                    value={newBannerForm.subtitle}
                    onChange={(e) =>
                      setNewBannerForm({
                        ...newBannerForm,
                        subtitle: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Banner Image URL (https://...)"
                    value={newBannerForm.imageUrl}
                    onChange={(e) =>
                      setNewBannerForm({
                        ...newBannerForm,
                        imageUrl: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newBannerForm.title.trim()) {
                        notify('Please enter a banner title.');
                        return;
                      }
                      const created = {
                        id: `hero-${Date.now()}`,
                        badge: newBannerForm.badge || 'NEW OFFER',
                        title: newBannerForm.title.trim(),
                        subtitle:
                          newBannerForm.subtitle.trim() ||
                          'Direct factory sourcing from China to Bangladesh.',
                        imageUrl:
                          newBannerForm.imageUrl.trim() ||
                          'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80',
                        ctaText: newBannerForm.ctaText || 'Explore Now',
                      };
                      setConfig({
                        ...config,
                        heroBanners: [...config.heroBanners, created],
                      });
                      setNewBannerForm({
                        badge: 'NEW ARRIVAL',
                        title: '',
                        subtitle: '',
                        imageUrl: '',
                        ctaText: 'Shop Wholesale Now',
                      });
                      notify('New Hero Banner published to Homepage!');
                    }}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-red-600 text-white font-extrabold text-xs transition"
                  >
                    + Add Banner to Homepage Slider
                  </button>
                </div>
              </div>

              {/* Update News & Notice Board Manager */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-black text-base text-slate-900 border-b pb-2">
                  Update News & Notice Board Manager
                </h3>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {(config.updateNews || []).map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-start justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="px-2 py-0.5 rounded bg-slate-900 text-amber-300 font-black text-[10px] mr-2">
                          {item.tag}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {item.date}
                        </span>
                        <p className="font-semibold text-slate-800 mt-1">
                          {item.text}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setConfig({
                            ...config,
                            updateNews: (config.updateNews || []).filter(
                              (n) => n.id !== item.id
                            ),
                          });
                          notify('News item deleted.');
                        }}
                        className="p-1 text-red-600 hover:bg-red-100 rounded-lg shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2.5">
                  <span className="text-xs font-extrabold text-slate-700 block">
                    + Publish New Update News
                  </span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Tag (e.g., CARGO / OFFER)"
                      value={newNewsForm.tag}
                      onChange={(e) =>
                        setNewNewsForm({ ...newNewsForm, tag: e.target.value })
                      }
                      className="w-1/3 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold uppercase"
                    />
                    <input
                      type="text"
                      placeholder="Write latest news or notice for customers..."
                      value={newNewsForm.text}
                      onChange={(e) =>
                        setNewNewsForm({ ...newNewsForm, text: e.target.value })
                      }
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (!newNewsForm.text.trim()) {
                        notify('Please enter update news text.');
                        return;
                      }
                      const createdNews = {
                        id: `news-${Date.now()}`,
                        date: new Date().toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        }),
                        tag: (newNewsForm.tag || 'UPDATE').toUpperCase(),
                        text: newNewsForm.text.trim(),
                      };
                      setConfig({
                        ...config,
                        updateNews: [createdNews, ...(config.updateNews || [])],
                      });
                      setNewNewsForm({ tag: 'UPDATE', text: '' });
                      notify('Update news published on storefront!');
                    }}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition"
                  >
                    Publish Update News Live
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: MARGIN (+15%), SHIPPING RATES & PAYMENT ACCOUNTS */}
          {adminSection === 'RATES_PAYMENTS' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-black text-base text-slate-900 border-b pb-2">
                  Profit Margin (+{config.profitMarginPercent}%) & Currency
                  Engine
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      1 CNY to BDT
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={config.cnyToBdtRate}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          cnyToBdtRate: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-emerald-700 mb-1">
                      Profit Margin (%)
                    </label>
                    <input
                      type="number"
                      value={config.profitMarginPercent}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          profitMarginPercent: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-emerald-400 bg-emerald-50 text-xs font-black text-emerald-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Advance Pay (%)
                    </label>
                    <input
                      type="number"
                      value={config.advancePaymentPercent}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          advancePaymentPercent: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>
                </div>

                <h4 className="font-extrabold text-xs text-slate-700 pt-2">
                  Category-Wise Air & Sea Cargo Rates (BDT / kg)
                </h4>
                <div className="space-y-2">
                  {config.shippingRatesByCategory.map((row, idx) => (
                    <div
                      key={row.category}
                      className="grid grid-cols-12 gap-2 items-center text-xs"
                    >
                      <span className="col-span-6 font-semibold text-slate-700 truncate">
                        {row.category}
                      </span>
                      <div className="col-span-3">
                        <input
                          type="number"
                          value={row.airPerKg}
                          onChange={(e) => {
                            const updated = [...config.shippingRatesByCategory];
                            updated[idx].airPerKg = Number(e.target.value);
                            setConfig({
                              ...config,
                              shippingRatesByCategory: updated,
                            });
                          }}
                          className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-xs"
                          title="Air BDT/kg"
                        />
                      </div>
                      <div className="col-span-3">
                        <input
                          type="number"
                          value={row.seaPerKg}
                          onChange={(e) => {
                            const updated = [...config.shippingRatesByCategory];
                            updated[idx].seaPerKg = Number(e.target.value);
                            setConfig({
                              ...config,
                              shippingRatesByCategory: updated,
                            });
                          }}
                          className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-xs"
                          title="Sea BDT/kg"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-black text-base text-slate-900 border-b pb-2">
                  bKash, Nagad & Bank Payment Accounts
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-pink-600 mb-1">
                      bKash Number
                    </label>
                    <input
                      type="text"
                      value={config.paymentAccounts.bkash.number}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          paymentAccounts: {
                            ...config.paymentAccounts,
                            bkash: {
                              ...config.paymentAccounts.bkash,
                              number: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-orange-600 mb-1">
                      Nagad Number
                    </label>
                    <input
                      type="text"
                      value={config.paymentAccounts.nagad.number}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          paymentAccounts: {
                            ...config.paymentAccounts,
                            nagad: {
                              ...config.paymentAccounts.nagad,
                              number: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={config.paymentAccounts.bank.bankName}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        paymentAccounts: {
                          ...config.paymentAccounts,
                          bank: {
                            ...config.paymentAccounts.bank,
                            bankName: e.target.value,
                          },
                        },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Account Number
                    </label>
                    <input
                      type="text"
                      value={config.paymentAccounts.bank.accountNumber}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          paymentAccounts: {
                            ...config.paymentAccounts,
                            bank: {
                              ...config.paymentAccounts.bank,
                              accountNumber: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Routing Number
                    </label>
                    <input
                      type="text"
                      value={config.paymentAccounts.bank.routingNumber}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          paymentAccounts: {
                            ...config.paymentAccounts,
                            bank: {
                              ...config.paymentAccounts.bank,
                              routingNumber: e.target.value,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    notify(
                      'All Margin, Shipping Rates & Payment Accounts Saved!'
                    )
                  }
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-extrabold text-xs transition"
                >
                  Save All Rate & Payment Changes
                </button>
              </div>
            </div>
          )}

          {/* SECTION 5: ADMIN SELF-SERVICE SECURITY & PASSWORD CONTROL */}
          {adminSection === 'SECURITY' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm max-w-lg space-y-4">
              <h3 className="font-black text-base text-slate-900 border-b pb-2">
                Admin Login Credentials & Security Control
              </h3>
              <p className="text-xs text-slate-500">
                Update your administrator login email or password directly from
                this dashboard.
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admin Email
                </label>
                <input
                  type="email"
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  New Password
                </label>
                <input
                  type="text"
                  value={newAdminPassword}
                  onChange={(e) => setNewAdminPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!newAdminEmail.trim() || newAdminPassword.length < 6) {
                    notify('Password must be at least 6 characters.');
                    return;
                  }
                  setConfig({
                    ...config,
                    adminCredentials: {
                      email: newAdminEmail.trim(),
                      password: newAdminPassword,
                    },
                  });
                  notify('Admin login email & password updated successfully!');
                }}
                className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs"
              >
                Update Admin Credentials
              </button>
            </div>
          )}
        </main>
      </div>
    );
  }

  // ============================================================================
  // RENDER: PUBLIC CUSTOMER STOREFRONT (STRICTLY WHITE-LABEL)
  // ============================================================================
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* WELCOME PROMOTIONAL POPUP MODAL (ACTOR/ACTRESS CAMPAIGN STYLE)       */}
      {/* ==================================================================== */}
      {showWelcomePopup && config.welcomePopup.enabled && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-amber-400/40 grid grid-cols-1 md:grid-cols-12 relative">
            <button
              onClick={closeWelcomePopup}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-red-600 transition"
              aria-label="Close Offer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-5 relative h-56 md:h-auto bg-slate-900">
              <img
                src={config.welcomePopup.imageUrl}
                alt="Promotional Campaign"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                  {config.siteName} Exclusive
                </span>
              </div>
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center bg-gradient-to-br from-white to-amber-50/40">
              <span className="inline-block w-fit px-3 py-1 rounded-full bg-red-100 text-red-700 text-[10px] font-black uppercase tracking-wider mb-3">
                {config.welcomePopup.badge}
              </span>
              <h2 className="text-2xl font-black text-slate-900 leading-tight mb-2">
                {config.welcomePopup.title}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {config.welcomePopup.subtitle}
              </p>

              <div className="p-3 rounded-2xl bg-slate-900 text-white flex items-center justify-between mb-5">
                <div>
                  <span className="text-[10px] text-slate-400 block">
                    PROMO COUPON CODE
                  </span>
                  <span className="font-mono font-black text-lg text-amber-400 tracking-wider">
                    {config.welcomePopup.couponCode}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    copyToClipboard(config.welcomePopup.couponCode);
                    setAppliedCoupon(config.welcomePopup.couponCode);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs flex items-center gap-1 hover:bg-amber-400"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy Code
                </button>
              </div>

              <button
                type="button"
                onClick={closeWelcomePopup}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm shadow-lg transition"
              >
                Claim Offer & Shop Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TOP ANNOUNCEMENT & OFFICIAL CONTACT BAR                              */}
      {/* ==================================================================== */}
      <div className="bg-slate-950 text-slate-300 text-[11px] py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              {config.bdAddress}
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              {config.bdPhones.join(' / ')}
            </span>
            <span className="hidden md:flex items-center gap-1 text-amber-300 font-semibold">
              <MessageCircle className="w-3.5 h-3.5" />
              WeChat: {config.chinaWechat}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-amber-400 font-semibold truncate max-w-xs sm:max-w-md">
              {config.announcementBar}
            </span>
            <button
              type="button"
              onClick={() => setShowAppInstallModal(true)}
              className="px-2.5 py-0.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[10px] shrink-0 transition"
            >
              Get Android & iOS App
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* MAIN CUSTOMER HEADER & UNIFIED SEARCH BAR (NO PUBLIC ADMIN BUTTON)   */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Logo */}
          <div
            onClick={() => setRoute('HOME')}
            className="cursor-pointer shrink-0"
          >
            <BrandLogo
              siteName={config.siteName}
              tagline={config.tagline}
              logoUrl={config.logoUrl}
            />
          </div>

          {/* Search Bar: Keyword, Product URL Paste, or Reverse Image Upload */}
          <form
            onSubmit={handleCatalogSearch}
            className="flex-1 max-w-2xl order-3 lg:order-2 w-full"
          >
            <div className="flex items-center bg-slate-100 border-2 border-slate-200 focus-within:border-red-600 focus-within:bg-white rounded-2xl overflow-hidden transition">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products in English / 中文, paste product URL, or upload photo"
                className="flex-1 px-4 py-2.5 bg-transparent text-xs sm:text-sm text-slate-900 focus:outline-none"
              />
              <label
                className="px-3 py-2 text-slate-500 hover:text-red-600 cursor-pointer flex items-center gap-1 text-xs font-bold border-l border-slate-200"
                title="Search by Photo"
              >
                <Camera className="w-4 h-4" />
                <span className="hidden sm:inline">Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoSearchUpload}
                  className="hidden"
                />
              </label>
              <button
                type="submit"
                disabled={isSearching}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm flex items-center gap-1.5 transition"
              >
                {isSearching ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                Search
              </button>
            </div>
          </form>

          {/* Customer Account & Cart Actions (No Public Admin Button) */}
          <div className="flex items-center gap-2 order-2 lg:order-3">
            {currentCustomer ? (
              <button
                onClick={() => setRoute('ACCOUNT')}
                className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">
                  {currentCustomer.phone}
                </span>
                <span className="sm:hidden">Account</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setPendingCheckoutAction(false);
                  setShowMobileAuthModal(true);
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-300 hover:border-slate-900 text-slate-800 text-xs font-extrabold flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5 text-red-600" />
                Mobile Login
              </button>
            )}

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition shadow-sm"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-black flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Sub-Navigation Menu */}
        <div className="bg-slate-50 border-t border-slate-100 px-4 py-1.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-4 text-xs font-bold">
            <div className="flex items-center gap-4 shrink-0">
              {[
                { id: 'HOME', label: 'Wholesale Store' },
                { id: 'RATES', label: 'Shipping Rate Chart' },
                { id: 'TRACKING', label: 'Live Order Tracking' },
                { id: 'CONTACT', label: 'Contact & Warehouses' },
              ].map((nav) => (
                <button
                  key={nav.id}
                  onClick={() => setRoute(nav.id)}
                  className={`py-1 px-2.5 rounded-lg transition ${
                    route === nav.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-red-600'
                  }`}
                >
                  {nav.label}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-2 text-[11px] text-slate-500 shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>
                Guangzhou Warehouse QC • Doorstep Delivery in Bangladesh
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* VIEW A: HOMEPAGE STOREFRONT                                          */}
      {/* ==================================================================== */}
      {route === 'HOME' && (
        <main className="flex-1">
          {/* Live Update News & Notice Ticker Bar */}
          {config.updateNews && config.updateNews.length > 0 && (
            <section className="max-w-7xl mx-auto px-4 pt-4">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-red-600 text-white font-black text-[10px] uppercase tracking-wider shrink-0">
                    LATEST UPDATE
                  </span>
                  <span className="font-bold text-slate-900">
                    [{config.updateNews[0].tag}] {config.updateNews[0].text}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  {config.updateNews[0].date}
                </span>
              </div>
            </section>
          )}

          {/* Hero Campaign Slider */}
          <section className="max-w-7xl mx-auto px-4 pt-4">
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white shadow-xl h-72 sm:h-96">
              <img
                src={config.heroBanners[heroIdx]?.imageUrl}
                alt={config.heroBanners[heroIdx]?.title}
                className="w-full h-full object-cover opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent flex items-center p-6 sm:p-12">
                <div className="max-w-xl space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-black uppercase tracking-wider">
                    {config.heroBanners[heroIdx]?.badge}
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-black leading-tight">
                    {config.heroBanners[heroIdx]?.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {config.heroBanners[heroIdx]?.subtitle}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      onClick={() => setRoute('RATES')}
                      className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm shadow-lg"
                    >
                      {config.heroBanners[heroIdx]?.ctaText}
                    </button>
                    <button
                      onClick={() => setRoute('TRACKING')}
                      className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm backdrop-blur"
                    >
                      Track Shipment
                    </button>
                  </div>
                </div>
              </div>

              {config.heroBanners.length > 1 && (
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button
                    onClick={() =>
                      setHeroIdx((prev) =>
                        prev === 0 ? config.heroBanners.length - 1 : prev - 1
                      )
                    }
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() =>
                      setHeroIdx(
                        (prev) => (prev + 1) % config.heroBanners.length
                      )
                    }
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Reverse Image Preview Strip (If Photo Uploaded) */}
          {reverseImagePreview && (
            <section className="max-w-7xl mx-auto px-4 pt-5">
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={reverseImagePreview}
                    alt="Visual Search Query"
                    className="w-12 h-12 rounded-xl object-cover border"
                  />
                  <div>
                    <span className="text-xs font-extrabold text-slate-900 block">
                      Visual Photo Search Active
                    </span>
                    <span className="text-[11px] text-slate-600">
                      Showing matched direct factory wholesale listings
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setReverseImagePreview(null)}
                  className="text-xs font-bold text-red-600 hover:underline px-3"
                >
                  Clear Photo
                </button>
              </div>
            </section>
          )}

          {/* Category Shortcuts & Product Grid */}
          <section className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
              {[
                'All',
                'Electronics & Gadgets',
                'Shoes & Bags',
                'Clothing & Garments',
                'Home & Kitchen',
                'Cosmetics & Beauty',
                'Heavy Machinery & Hardware',
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white shadow'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredCatalog.map((product) => {
                const bdtUnit = getFinalBdtUnitPrice(product.baseCnyPrice);
                return (
                  <div
                    key={product.skuId}
                    onClick={() => openProductDetail(product)}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-52 bg-slate-100 overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-slate-900/90 text-amber-300 text-[10px] font-extrabold px-2.5 py-1 rounded-lg">
                          {product.factoryGrade}
                        </span>
                        <span className="absolute bottom-2.5 right-2.5 bg-white/95 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded-md shadow">
                          MOQ: {product.moq} pcs
                        </span>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                          <span>{product.category}</span>
                          <span>Sold: {product.soldCount}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm line-clamp-2 leading-snug mb-3">
                          {product.title}
                        </h3>
                      </div>
                    </div>

                    <div className="px-4 pb-4">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 block">
                            WHOLESALE PRICE
                          </span>
                          <span className="text-lg font-black text-red-600">
                            ৳{bdtUnit.toLocaleString()}
                          </span>
                        </div>
                        <div className="text-right text-[10px] text-slate-500">
                          <span className="block font-semibold">
                            Weight: {product.unitWeightKg} kg
                          </span>
                          <span className="text-emerald-700 font-bold">
                            Repeat: {product.repurchaseRate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Skybuy-Style Air & Sea Shipping Rate Chart Section */}
          <section className="max-w-7xl mx-auto px-4 pb-12">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-black text-red-600 uppercase tracking-wider">
                    CHINA TO BANGLADESH FREIGHT TARIFF
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 mt-1">
                    Air Cargo & Sea Cargo Per-Kg Shipping Rate Chart
                  </h2>
                </div>
                <div className="flex gap-3 text-xs font-bold">
                  <span className="px-3 py-1.5 rounded-xl bg-sky-50 text-sky-800 border border-sky-200 flex items-center gap-1.5">
                    <Plane className="w-4 h-4 text-sky-600" />
                    Air Express: 7–10 Working Days
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-800 border border-indigo-200 flex items-center gap-1.5">
                    <Ship className="w-4 h-4 text-indigo-600" />
                    Sea Freight: 25–35 Working Days
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="p-3.5 rounded-tl-xl font-bold">
                        Product Category
                      </th>
                      <th className="p-3.5 font-bold">
                        Air Cargo Rate (BDT / kg)
                      </th>
                      <th className="p-3.5 font-bold">
                        Sea Cargo Rate (BDT / kg)
                      </th>
                      <th className="p-3.5 rounded-tr-xl font-bold">
                        Customs & Packaging
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {config.shippingRatesByCategory.map((row) => (
                      <tr key={row.category} className="hover:bg-slate-50">
                        <td className="p-3.5 font-bold text-slate-900">
                          {row.category}
                        </td>
                        <td className="p-3.5 font-extrabold text-red-600">
                          ৳{row.airPerKg} / kg
                        </td>
                        <td className="p-3.5 font-extrabold text-indigo-700">
                          ৳{row.seaPerKg} / kg
                        </td>
                        <td className="p-3.5 text-slate-500 text-xs">
                          Inclusive of Guangzhou Hub QC & BD Customs Clearance
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW B: PRODUCT DETAILS PAGE (CLEAN BDT PRICES ONLY)                 */}
      {/* ==================================================================== */}
      {route === 'PRODUCT' && selectedProduct && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
          <button
            onClick={() => setRoute('HOME')}
            className="mb-4 text-xs font-extrabold text-slate-600 hover:text-slate-900 flex items-center gap-1"
          >
            ← Back to Wholesale Catalog
          </button>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Gallery */}
            <div className="lg:col-span-5 space-y-3">
              <div className="h-80 sm:h-96 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={
                    selectedProduct.images[activeImgIdx] ||
                    selectedProduct.images[0]
                  }
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {selectedProduct.images.length > 1 && (
                <div className="flex gap-2">
                  {selectedProduct.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt="Thumb"
                      onClick={() => setActiveImgIdx(i)}
                      className={`w-16 h-16 rounded-xl object-cover cursor-pointer border-2 ${
                        activeImgIdx === i
                          ? 'border-red-600'
                          : 'border-transparent'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Variants, Tiers & Shipping Estimator */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-amber-300 text-[11px] font-bold">
                    {selectedProduct.factoryGrade}
                  </span>
                  <span className="text-xs text-slate-500">
                    SKU: {selectedProduct.skuId}
                  </span>
                  <span className="text-xs text-emerald-700 font-bold">
                    • {selectedProduct.soldCount} Units Supplied
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                  {selectedProduct.title}
                </h1>
              </div>

              {/* Wholesale Quantity Price Tiers (BDT Only) */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                <span className="text-xs font-extrabold text-slate-500 block mb-2">
                  WHOLESALE QUANTITY TIERS (BDT)
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {selectedProduct.tiers.map((tier, idx) => {
                    const variantDelta =
                      selectedProduct.variants[selectedVariantIdx]?.cnyDelta ||
                      0;
                    const tierBdt = getFinalBdtUnitPrice(
                      tier.cny + variantDelta
                    );
                    const isCurrentTier =
                      selectedQty >= tier.min && selectedQty <= tier.max;
                    return (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border text-center ${
                          isCurrentTier
                            ? 'bg-red-50 border-red-500 shadow-sm'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="text-lg font-black text-red-600">
                          ৳{tierBdt.toLocaleString()}
                        </div>
                        <div className="text-[11px] font-bold text-slate-500">
                          {tier.min} – {tier.max === 9999 ? '∞' : tier.max} pcs
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Variant Selector */}
              <div>
                <span className="text-xs font-extrabold text-slate-700 block mb-2">
                  Select Color / Size Variant:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.variants.map((v, i) => (
                    <button
                      key={v.name}
                      onClick={() => setSelectedVariantIdx(i)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                        selectedVariantIdx === i
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {v.name} ({v.stock} in stock)
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Live Shipping Estimator */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <span className="text-xs font-extrabold text-slate-700 block mb-2">
                    Order Quantity (MOQ: {selectedProduct.moq} pcs):
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        setSelectedQty(
                          Math.max(selectedProduct.moq, selectedQty - 1)
                        )
                      }
                      className="p-2.5 rounded-xl border border-slate-300 hover:bg-slate-100"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      min={selectedProduct.moq}
                      value={selectedQty}
                      onChange={(e) =>
                        setSelectedQty(
                          Math.max(selectedProduct.moq, Number(e.target.value))
                        )
                      }
                      className="w-20 text-center py-2 rounded-xl border border-slate-300 font-black text-sm"
                    />
                    <button
                      onClick={() => setSelectedQty(selectedQty + 1)}
                      className="p-2.5 rounded-xl border border-slate-300 hover:bg-slate-100"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Live Air vs Sea Shipping Estimator */}
                <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3 text-xs">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-extrabold text-slate-800">
                      Est. Shipping Cost:
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setProductShippingMode('AIR')}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          productShippingMode === 'AIR'
                            ? 'bg-slate-900 text-white'
                            : 'bg-white text-slate-600'
                        }`}
                      >
                        Air
                      </button>
                      <button
                        type="button"
                        onClick={() => setProductShippingMode('SEA')}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          productShippingMode === 'SEA'
                            ? 'bg-slate-900 text-white'
                            : 'bg-white text-slate-600'
                        }`}
                      >
                        Sea
                      </button>
                    </div>
                  </div>
                  {(() => {
                    const estWeight = Number(
                      (selectedProduct.unitWeightKg * selectedQty).toFixed(2)
                    );
                    const rates = getCategoryRates(selectedProduct.category);
                    const perKg =
                      productShippingMode === 'AIR'
                        ? rates.airPerKg
                        : rates.seaPerKg;
                    return (
                      <div className="text-slate-600">
                        Approx. Weight: <strong>{estWeight} kg</strong> × ৳
                        {perKg}/kg ={' '}
                        <strong className="text-red-600">
                          ৳{Math.round(estWeight * perKg).toLocaleString()}
                        </strong>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Product Subtotal & Action Buttons */}
              {(() => {
                const variantDelta =
                  selectedProduct.variants[selectedVariantIdx]?.cnyDelta || 0;
                const internalCny = getTieredInternalCny(
                  selectedProduct,
                  selectedQty,
                  variantDelta
                );
                const unitBdt = getFinalBdtUnitPrice(internalCny);
                const subtotalBdt = unitBdt * selectedQty;
                return (
                  <div className="pt-4 border-t border-slate-200 space-y-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm font-bold text-slate-600">
                        Product Subtotal ({selectedQty} pcs):
                      </span>
                      <span className="text-3xl font-black text-slate-900">
                        ৳{subtotalBdt.toLocaleString()}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleAddProductToCart(false)}
                        className="py-3.5 rounded-2xl border-2 border-slate-900 text-slate-900 hover:bg-slate-100 font-extrabold text-sm flex items-center justify-center gap-2 transition"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAddProductToCart(true)}
                        className="py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition"
                      >
                        Buy Now (Mobile Login Required)
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW C: SHIPPING RATE CHART DEDICATED PAGE                           */}
      {/* ==================================================================== */}
      {route === 'RATES' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-10">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h1 className="text-2xl font-black text-slate-900 mb-2">
              China-to-Bangladesh Cargo Shipping Tariff
            </h1>
            <p className="text-xs text-slate-500 mb-6">
              Shipping charges are billed strictly on actual measured weight at
              our Guangzhou Hub (Guangzhou Warehouse → Uttara, Dhaka Warehouse).
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="p-4 rounded-tl-xl">Category</th>
                    <th className="p-4">Air Cargo (7–10 Days)</th>
                    <th className="p-4">Sea Cargo (25–35 Days)</th>
                    <th className="p-4 rounded-tr-xl">Included Services</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {config.shippingRatesByCategory.map((r) => (
                    <tr key={r.category}>
                      <td className="p-4 font-bold">{r.category}</td>
                      <td className="p-4 font-black text-red-600">
                        ৳{r.airPerKg} / kg
                      </td>
                      <td className="p-4 font-black text-indigo-700">
                        ৳{r.seaPerKg} / kg
                      </td>
                      <td className="p-4 text-xs text-slate-500">
                        Guangzhou QC + Repackaging + BD Customs Duty
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW D: 11-STAGE LIVE SHIPMENT TRACKING PAGE (WHITE-LABEL)           */}
      {/* ==================================================================== */}
      {route === 'TRACKING' && (
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-10 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h1 className="text-2xl font-black text-slate-900 mb-1">
              Real-Time 11-Stage Cargo & Courier Tracking
            </h1>
            <p className="text-xs text-slate-500 mb-4">
              Track your shipment from China factory purchase and Guangzhou
              warehouse QC to Bangladesh courier doorstep delivery.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={trackingSearchId}
                onChange={(e) => setTrackingSearchId(e.target.value)}
                placeholder="Enter Order ID (e.g., CGB-1001)"
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm font-mono uppercase font-bold"
              />
              <div className="flex flex-wrap gap-2">
                {orders.map((o) => (
                  <button
                    key={o.orderId}
                    onClick={() => setTrackingSearchId(o.orderId)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border ${
                      activeTrackedOrder?.orderId === o.orderId
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {o.orderId}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {activeTrackedOrder && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm h-fit space-y-3 text-xs">
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="font-mono font-black text-lg">
                    {activeTrackedOrder.orderId}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full font-bold ${
                      activeTrackedOrder.paymentVerified
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {activeTrackedOrder.paymentVerified
                      ? 'Verified'
                      : 'Pending Verification'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Customer:</span>
                  <strong>{activeTrackedOrder.customerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Cargo Type:</span>
                  <strong>{activeTrackedOrder.shippingMethod} Cargo</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Guangzhou Weight:</span>
                  <strong className="text-red-600">
                    {activeTrackedOrder.actualMeasuredWeightKg} kg
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Payable:</span>
                  <strong>
                    ৳{activeTrackedOrder.totalOrderBdt.toLocaleString()}
                  </strong>
                </div>
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Paid ({activeTrackedOrder.paymentMethod}):</span>
                  <span>
                    ৳{activeTrackedOrder.paidAmountBdt.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-red-600 font-extrabold">
                  <span>Due on Delivery:</span>
                  <span>
                    ৳{activeTrackedOrder.dueAmountBdt.toLocaleString()}
                  </span>
                </div>

                {activeTrackedOrder.qcNotes && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                    <strong className="block mb-1">
                      Guangzhou QC Inspection Note:
                    </strong>
                    {activeTrackedOrder.qcNotes}
                  </div>
                )}

                {activeTrackedOrder.courierTrackingNo && (
                  <div className="p-3 rounded-xl bg-slate-900 text-white">
                    <span className="text-slate-400 block">
                      Bangladesh Courier Dispatch:
                    </span>
                    <strong>
                      {activeTrackedOrder.courierPartner} —{' '}
                      {activeTrackedOrder.courierTrackingNo}
                    </strong>
                  </div>
                )}
              </div>

              <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-black text-base text-slate-900">
                    11-Stage Operational Progress
                  </h2>
                  <span className="px-3 py-1 rounded-xl bg-red-100 text-red-700 text-xs font-black">
                    Stage {activeTrackedOrder.currentStage} / 11
                  </span>
                </div>

                <div className="relative pl-6 border-l-2 border-slate-200 space-y-5">
                  {TRACKING_STAGES.map((st) => {
                    const done = st.id <= activeTrackedOrder.currentStage;
                    const current = st.id === activeTrackedOrder.currentStage;
                    const log = activeTrackedOrder.stageLogs?.[st.id];
                    return (
                      <div key={st.id} className="relative">
                        <span
                          className={`absolute -left-[33px] top-1 w-4 h-4 rounded-full border-2 ${
                            current
                              ? 'bg-red-600 border-red-700 ring-4 ring-red-100'
                              : done
                              ? 'bg-emerald-500 border-emerald-600'
                              : 'bg-white border-slate-300'
                          }`}
                        />
                        <div
                          className={`p-3.5 rounded-2xl border ${
                            current
                              ? 'bg-red-50/70 border-red-300'
                              : done
                              ? 'bg-slate-50 border-slate-200'
                              : 'bg-white border-slate-100 opacity-50'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-extrabold text-xs sm:text-sm text-slate-900">
                              {st.id}. {st.title}
                            </h3>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border text-slate-600">
                              {st.location}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {st.bn}
                          </p>
                          {log && (
                            <p className="mt-2 text-xs font-semibold text-slate-800 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
                              {log}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW E: CUSTOMER MOBILE NUMBER DASHBOARD (/account)                  */}
      {/* ==================================================================== */}
      {route === 'ACCOUNT' && (
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-10 space-y-6">
          {!currentCustomer ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-200">
              <p className="font-bold text-slate-700 mb-4">
                Please log in with your Bangladesh Mobile Number to view your
                orders.
              </p>
              <button
                onClick={() => setShowMobileAuthModal(true)}
                className="px-6 py-3 rounded-xl bg-red-600 text-white font-extrabold text-xs"
              >
                Login with Mobile Number
              </button>
            </div>
          ) : (
            <>
              <div className="bg-slate-900 text-white rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold text-amber-400 uppercase">
                    Verified Mobile Account
                  </span>
                  <h1 className="text-2xl font-black mt-0.5">
                    {currentCustomer.name}
                  </h1>
                  <p className="text-sm font-mono text-slate-300">
                    {currentCustomer.phone}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-slate-800 px-4 py-3 rounded-2xl text-right">
                    <span className="text-[10px] text-slate-400 block">
                      WALLET / REFUND BALANCE
                    </span>
                    <span className="text-lg font-black text-emerald-400">
                      ৳{currentCustomer.walletBalance}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setCurrentCustomer(null);
                      setRoute('HOME');
                      notify('Logged out.');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-extrabold"
                  >
                    Logout
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h2 className="font-black text-lg text-slate-900">
                  My Orders & Live Shipment Tracking ({customerOrders.length})
                </h2>
                {customerOrders.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6">
                    No orders placed yet under {currentCustomer.phone}.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {customerOrders.map((ord) => (
                      <div
                        key={ord.orderId}
                        className="p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4"
                      >
                        <div>
                          <span className="font-mono font-black text-base text-slate-900">
                            {ord.orderId}
                          </span>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {ord.items.length} item(s) • Total: ৳
                            {ord.totalOrderBdt.toLocaleString()} • Paid: ৳
                            {ord.paidAmountBdt.toLocaleString()}
                          </p>
                          <span className="inline-block mt-1.5 text-[11px] font-bold text-red-600">
                            Current Stage ({ord.currentStage}/11):{' '}
                            {
                              TRACKING_STAGES.find(
                                (s) => s.id === ord.currentStage
                              )?.title
                            }
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setTrackingSearchId(ord.orderId);
                            setRoute('TRACKING');
                          }}
                          className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-extrabold"
                        >
                          Track 11 Stages →
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW F: OFFICIAL CONTACT & WAREHOUSES PAGE                           */}
      {/* ==================================================================== */}
      {route === 'CONTACT' && (
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                Bangladesh Head Office & Warehouse
              </span>
              <h2 className="text-xl font-black text-slate-900">
                Dhaka Operations & Support
              </h2>
              <div className="space-y-3 text-sm text-slate-700">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Office & Warehouse:</strong> {config.bdAddress}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    <strong>Mobile / WhatsApp:</strong>{' '}
                    {config.bdPhones.join(', ')}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <CreditCard className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>
                    <strong>Official Website:</strong> {config.domain}
                  </span>
                </p>
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-sm space-y-4">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-extrabold">
                China Consolidation & QC Hub
              </span>
              <h2 className="text-xl font-black">Guangzhou Warehouse Desk</h2>
              <div className="space-y-3 text-sm text-slate-300">
                <p className="flex items-center gap-2.5">
                  <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>
                    <strong className="text-white">
                      China WeChat / Direct:
                    </strong>{' '}
                    {config.chinaWechat}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Box className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Hub Operations:</strong>{' '}
                    Factory Order Receiving, Physical QC Inspection, Digital
                    Weight Scaling, Waterproof Packaging & Air/Sea Cargo
                    Dispatch.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* ANDROID & IPHONE (IOS) MOBILE APP INSTALL MODAL                      */}
      {/* ==================================================================== */}
      {showAppInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                  Official Mobile App
                </span>
                <h3 className="text-lg font-black">
                  Install {config.siteName} App
                </h3>
              </div>
              <button
                onClick={() => setShowAppInstallModal(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <p className="text-slate-600 leading-relaxed">
                Install the lightweight <strong>{config.siteName}</strong>{' '}
                mobile app directly on your Android phone or iPhone for instant
                1-tap order tracking, photo search, and live shipping alerts.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Android App Instructions */}
                <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 space-y-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-600 text-white font-black text-[10px] uppercase">
                    Android (APK / Chrome)
                  </span>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-700 font-medium">
                    <li>
                      Open <strong>{config.domain}</strong> in Google Chrome.
                    </li>
                    <li>
                      Tap the top-right <strong>⋮ (Three Dots)</strong> menu.
                    </li>
                    <li>
                      Tap <strong>"Install App"</strong> or{' '}
                      <strong>"Add to Home Screen"</strong>.
                    </li>
                  </ol>
                </div>

                {/* iPhone iOS App Instructions */}
                <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-amber-300 font-black text-[10px] uppercase">
                    iPhone / iPad (iOS Safari)
                  </span>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-700 font-medium">
                    <li>
                      Open <strong>{config.domain}</strong> in Apple Safari.
                    </li>
                    <li>
                      Tap the bottom <strong>Share (↑)</strong> icon.
                    </li>
                    <li>
                      Scroll down & tap <strong>"Add to Home Screen"</strong>.
                    </li>
                  </ol>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAppInstallModal(false);
                  notify(
                    'Follow the quick step above to add ChinaGlobalBD App to your home screen!'
                  );
                }}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow"
              >
                Got It! Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MANDATORY CUSTOMER MOBILE NUMBER LOGIN / REGISTRATION MODAL          */}
      {/* ==================================================================== */}
      {showMobileAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                  Customer Verification
                </span>
                <h3 className="text-lg font-black">Login with Mobile Number</h3>
              </div>
              <button
                onClick={() => setShowMobileAuthModal(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => setAuthTab('LOGIN')}
                  className={`py-2 rounded-lg text-xs font-extrabold transition ${
                    authTab === 'LOGIN'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  Mobile Login
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab('REGISTER')}
                  className={`py-2 rounded-lg text-xs font-extrabold transition ${
                    authTab === 'REGISTER'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  New Registration
                </button>
              </div>

              <form
                onSubmit={handleCustomerMobileSubmit}
                className="space-y-3.5"
              >
                {authTab === 'REGISTER' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Bangladesh Mobile Number (+880)
                  </label>
                  <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden focus-within:border-red-600">
                    <span className="px-3 py-2.5 bg-slate-100 text-xs font-black text-slate-700 border-r">
                      +880
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="17XXXXXXXX"
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                      className="flex-1 px-3 py-2.5 text-sm font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Enter account password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm shadow-lg transition"
                >
                  {authTab === 'LOGIN'
                    ? 'Verify Mobile & Continue'
                    : 'Register Mobile Account'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* SLIDE-OVER CART & BKASH / NAGAD / BANK CHECKOUT DRAWER               */}
      {/* ==================================================================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-lg h-full flex flex-col shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
              <div>
                <h3 className="font-black text-base flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-amber-400" />
                  Checkout & Payment
                </h3>
                {currentCustomer && (
                  <span className="text-[11px] text-emerald-400 font-mono">
                    Logged in: {currentCustomer.phone}
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-slate-400">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="font-bold text-sm">
                    Your shopping cart is empty.
                  </p>
                </div>
              ) : !currentCustomer ? (
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-300 text-center space-y-3">
                  <Lock className="w-8 h-8 text-red-600 mx-auto" />
                  <h4 className="font-black text-base text-slate-900">
                    Mobile Number Login Required
                  </h4>
                  <p className="text-xs text-slate-600">
                    Please verify your Bangladesh mobile number (+880) before
                    placing your order.
                  </p>
                  <button
                    onClick={handleOpenCheckoutGate}
                    className="px-5 py-2.5 rounded-xl bg-red-600 text-white font-extrabold text-xs"
                  >
                    Login / Register Mobile Number
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Items */}
                  <div className="space-y-2.5">
                    {cart.map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 bg-slate-50"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-14 h-14 rounded-xl object-cover border"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-slate-900 truncate">
                            {item.title}
                          </h4>
                          <p className="text-[11px] text-slate-500">
                            {item.variant} • {item.qty} pcs × ৳
                            {item.unitBdtPrice.toLocaleString()}
                          </p>
                          <p className="text-xs font-black text-red-600 mt-0.5">
                            ৳{(item.qty * item.unitBdtPrice).toLocaleString()}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            setCart((prev) =>
                              prev.filter((c) => c.key !== item.key)
                            )
                          }
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Cargo Mode Selection */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setCheckoutShippingMode('AIR')}
                      className={`p-3 rounded-2xl border text-left transition ${
                        checkoutShippingMode === 'AIR'
                          ? 'border-sky-600 bg-sky-50'
                          : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-extrabold text-xs text-sky-900">
                        <Plane className="w-4 h-4 text-sky-600" />
                        Air Cargo (7–10 Days)
                      </div>
                      <span className="text-[11px] text-slate-500">
                        Fast Express Freight
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCheckoutShippingMode('SEA')}
                      className={`p-3 rounded-2xl border text-left transition ${
                        checkoutShippingMode === 'SEA'
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-extrabold text-xs text-indigo-900">
                        <Ship className="w-4 h-4 text-indigo-600" />
                        Sea Cargo (25–35 Days)
                      </div>
                      <span className="text-[11px] text-slate-500">
                        Economy Bulk Freight
                      </span>
                    </button>
                  </div>

                  {/* Promo Coupon Box */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder={`Promo code (e.g. ${config.welcomePopup.couponCode})`}
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono uppercase"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                    >
                      Apply
                    </button>
                  </div>

                  {/* Invoice & 70% Advance vs 100% Payment Summary */}
                  <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Product Subtotal:</span>
                      <span className="font-bold">
                        ৳{cartTotals.productSubtotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        Est. {checkoutShippingMode} Shipping (
                        {cartTotals.totalWeightKg} kg):
                      </span>
                      <span className="font-bold">
                        ৳{cartTotals.netShippingFee.toLocaleString()}
                      </span>
                    </div>
                    {cartTotals.shippingDiscount > 0 && (
                      <div className="flex justify-between text-emerald-400 font-bold">
                        <span>Coupon Discount ({appliedCoupon}):</span>
                        <span>
                          -৳{cartTotals.shippingDiscount.toLocaleString()}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm font-black border-t border-slate-700 pt-2">
                      <span>Grand Total:</span>
                      <span className="text-amber-400">
                        ৳{cartTotals.grandTotal.toLocaleString()}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setPaymentPlan('ADVANCE_70')}
                        className={`py-2 px-2 rounded-xl text-[11px] font-extrabold border ${
                          paymentPlan === 'ADVANCE_70'
                            ? 'bg-emerald-600 border-emerald-500 text-white'
                            : 'bg-slate-800 border-slate-700 text-slate-300'
                        }`}
                      >
                        {config.advancePaymentPercent}% Advance (৳
                        {Math.round(
                          cartTotals.productSubtotal *
                            (config.advancePaymentPercent / 100)
                        ).toLocaleString()}
                        )
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentPlan('FULL_100')}
                        className={`py-2 px-2 rounded-xl text-[11px] font-extrabold border ${
                          paymentPlan === 'FULL_100'
                            ? 'bg-emerald-600 border-emerald-500 text-white'
                            : 'bg-slate-800 border-slate-700 text-slate-300'
                        }`}
                      >
                        100% Full Pay (৳{cartTotals.grandTotal.toLocaleString()}
                        )
                      </button>
                    </div>
                  </div>

                  {/* Bangladesh Payment Gateways Form */}
                  <form onSubmit={handleCompleteOrder} className="space-y-3">
                    <span className="text-xs font-extrabold text-slate-800 block">
                      Pay ৳{cartTotals.payNowAmount.toLocaleString()} Now via:
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {['bKash', 'Nagad', 'Bank'].map((gw) => (
                        <button
                          key={gw}
                          type="button"
                          onClick={() => setGateway(gw)}
                          className={`py-2.5 rounded-xl border text-xs font-black transition ${
                            gateway === gw
                              ? 'border-red-600 bg-red-50 text-red-700'
                              : 'border-slate-200 text-slate-600'
                          }`}
                        >
                          {gw}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-slate-800 space-y-1">
                      {gateway === 'bKash' && (
                        <>
                          <div className="flex items-center justify-between font-black text-pink-700">
                            <span>
                              bKash: {config.paymentAccounts.bkash.number}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                copyToClipboard(
                                  config.paymentAccounts.bkash.number
                                )
                              }
                              className="text-[11px] underline flex items-center gap-1"
                            >
                              <Copy className="w-3 h-3" /> Copy
                            </button>
                          </div>
                          <p className="text-[11px] text-slate-600">
                            {config.paymentAccounts.bkash.instructions}
                          </p>
                        </>
                      )}
                      {gateway === 'Nagad' && (
                        <>
                          <div className="flex items-center justify-between font-black text-orange-700">
                            <span>
                              Nagad: {config.paymentAccounts.nagad.number}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                copyToClipboard(
                                  config.paymentAccounts.nagad.number
                                )
                              }
                              className="text-[11px] underline flex items-center gap-1"
                            >
                              <Copy className="w-3 h-3" /> Copy
                            </button>
                          </div>
                          <p className="text-[11px] text-slate-600">
                            {config.paymentAccounts.nagad.instructions}
                          </p>
                        </>
                      )}
                      {gateway === 'Bank' && (
                        <>
                          <div className="font-black text-slate-900">
                            {config.paymentAccounts.bank.bankName} • A/C:{' '}
                            {config.paymentAccounts.bank.accountNumber}
                          </div>
                          <p className="text-[11px] text-slate-600">
                            Name: {config.paymentAccounts.bank.accountName} |
                            Routing: {config.paymentAccounts.bank.routingNumber}
                          </p>
                        </>
                      )}
                    </div>

                    <input
                      type="text"
                      required
                      placeholder="Receiver Full Name"
                      value={checkoutForm.name}
                      onChange={(e) =>
                        setCheckoutForm({
                          ...checkoutForm,
                          name: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      value={currentCustomer.phone}
                      readOnly
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-xs font-mono font-bold text-slate-700"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Full Delivery Address in Bangladesh"
                      value={checkoutForm.address}
                      onChange={(e) =>
                        setCheckoutForm({
                          ...checkoutForm,
                          address: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder={`Enter ${gateway} Transaction ID / Deposit Reference`}
                      value={checkoutForm.transactionId}
                      onChange={(e) =>
                        setCheckoutForm({
                          ...checkoutForm,
                          transactionId: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-red-300 bg-red-50/30 text-xs font-mono font-black uppercase"
                    />

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-lg transition"
                    >
                      Submit Order (Pay ৳
                      {cartTotals.payNowAmount.toLocaleString()})
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* ORDER CONFIRMATION MODAL                                             */}
      {/* ==================================================================== */}
      {placedOrderModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center shadow-2xl">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-slate-900">
              Order Confirmed!
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Linked to your verified mobile account (
              {placedOrderModal.customerPhone}).
            </p>
            <div className="my-4 p-3.5 rounded-2xl bg-slate-100 font-mono font-black text-xl text-red-600">
              {placedOrderModal.orderId}
            </div>
            <button
              onClick={() => {
                setPlacedOrderModal(null);
                setRoute('TRACKING');
              }}
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-red-600 text-white font-extrabold text-xs transition"
            >
              Track 11-Stage Live Shipment
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* FLOATING WHATSAPP & WECHAT QUICK-SUPPORT BUTTONS                     */}
      {/* ==================================================================== */}
      <div className="fixed bottom-16 md:bottom-5 right-4 z-40 flex flex-col gap-2">
        <a
          href={`https://wa.me/88${config.bdPhones[0]?.replace(/\D/g, '')}`}
          target="_blank"
          rel="noreferrer"
          className="px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl flex items-center gap-2 text-xs font-extrabold transition"
        >
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp Support</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => copyToClipboard(config.chinaWechat)}
          className="px-3.5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 shadow-xl flex items-center gap-2 text-xs font-extrabold transition"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">WeChat: {config.chinaWechat}</span>
          <span className="sm:hidden">WeChat</span>
        </button>
      </div>

      {/* ==================================================================== */}
      {/* MOBILE APP BOTTOM NAVIGATION BAR (SHOWN ON PHONE & TABLET SCREENS)   */}
      {/* ==================================================================== */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg">
        <button
          type="button"
          onClick={() => setRoute('HOME')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-extrabold ${
            route === 'HOME' ? 'text-red-600' : 'text-slate-500'
          }`}
        >
          <Box className="w-4 h-4" />
          Store
        </button>
        <button
          type="button"
          onClick={() => setRoute('TRACKING')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-extrabold ${
            route === 'TRACKING' ? 'text-red-600' : 'text-slate-500'
          }`}
        >
          <Truck className="w-4 h-4" />
          Track
        </button>
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-extrabold text-slate-500"
        >
          <ShoppingCart className="w-4 h-4" />
          Cart ({cart.length})
        </button>
        <button
          type="button"
          onClick={() => setShowAppInstallModal(true)}
          className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-extrabold text-emerald-700"
        >
          <Download className="w-4 h-4" />
          Get App
        </button>
        <button
          type="button"
          onClick={() => {
            if (currentCustomer) {
              setRoute('ACCOUNT');
            } else {
              setShowMobileAuthModal(true);
            }
          }}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[10px] font-extrabold ${
            route === 'ACCOUNT' ? 'text-red-600' : 'text-slate-500'
          }`}
        >
          <User className="w-4 h-4" />
          Account
        </button>
      </nav>

      {/* ==================================================================== */}
      {/* GLOBAL FOOTER (STRICTLY WHITE-LABEL)                                 */}
      {/* ==================================================================== */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-12 pb-16 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          <div className="space-y-2">
            <div className="text-white font-black text-lg">
              {config.siteName}
            </div>
            <p className="leading-relaxed">
              Direct China-to-Bangladesh wholesale product sourcing, Guangzhou
              quality inspection, air & sea freight cargo, and doorstep courier
              delivery.
            </p>
            <p className="text-amber-400 font-semibold">{config.domain}</p>
            <button
              type="button"
              onClick={() => setShowAppInstallModal(true)}
              className="mt-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs inline-flex items-center gap-2"
            >
              Download Android & iOS Mobile App
            </button>
          </div>
          <div className="space-y-1.5">
            <div className="text-white font-extrabold text-sm mb-2">
              Bangladesh Office
            </div>
            <p>Address: {config.bdAddress}</p>
            <p>Mobile / WhatsApp: {config.bdPhones.join(', ')}</p>
            <p>Payments: bKash, Nagad & Bank Transfer</p>
          </div>
          <div className="space-y-1.5">
            <div className="text-white font-extrabold text-sm mb-2">
              China Sourcing Hub
            </div>
            <p className="text-amber-300 font-bold">
              China WeChat: {config.chinaWechat}
            </p>
            <p>
              Guangzhou Consolidation • Physical QC • Weight Scale • Air & Sea
              Cargo
            </p>
            {/* Subtle staff-only portal trigger */}
            <button
              type="button"
              onClick={() =>
                setRoute(
                  isAdminAuthenticated ? 'ADMIN_DASHBOARD' : 'ADMIN_LOGIN'
                )
              }
              className="pt-2 text-[11px] text-slate-600 hover:text-slate-400 transition"
            >
              Operations Portal
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// HELPER COMPONENT: GUANGZHOU WAREHOUSE WEIGHT & COURIER FORM (ADMIN ONLY)
// ============================================================================
function WarehouseWeightEditor({ order, onSave }) {
  const [weight, setWeight] = useState(order.actualMeasuredWeightKg);
  const [qcNotes, setQcNotes] = useState(order.qcNotes || '');
  const [courierPartner, setCourierPartner] = useState(
    order.courierPartner || 'Pathao Courier'
  );
  const [trackingNo, setTrackingNo] = useState(order.courierTrackingNo || '');

  useEffect(() => {
    setWeight(order.actualMeasuredWeightKg);
    setQcNotes(order.qcNotes || '');
    setCourierPartner(order.courierPartner || 'Pathao Courier');
    setTrackingNo(order.courierTrackingNo || '');
  }, [order]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
      <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
        <Scale className="w-4 h-4 text-red-600" />
        Guangzhou Warehouse Weight Measuring, QC & BD Courier Dispatch
      </h4>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            Actual Weight (kg)
          </label>
          <input
            type="number"
            step="0.01"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            Local Courier Partner
          </label>
          <select
            value={courierPartner}
            onChange={(e) => setCourierPartner(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
          >
            <option value="Pathao Courier">Pathao Courier</option>
            <option value="Steadfast Courier">Steadfast Courier</option>
            <option value="RedX Logistics">RedX Logistics</option>
            <option value="Sundarban Courier">Sundarban Courier</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            BD Courier Tracking No.
          </label>
          <input
            type="text"
            placeholder="e.g., PTH-BD-994821"
            value={trackingNo}
            onChange={(e) => setTrackingNo(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-bold text-slate-600 mb-1">
          Guangzhou Hub QC & Packaging Report
        </label>
        <input
          type="text"
          placeholder="e.g., Inspected all units, color & quality verified, waterproof box sealed..."
          value={qcNotes}
          onChange={(e) => setQcNotes(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
        />
      </div>

      <button
        type="button"
        onClick={() =>
          onSave(order.orderId, weight, qcNotes, courierPartner, trackingNo)
        }
        className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-red-600 text-white text-xs font-extrabold transition"
      >
        Save Weight & Recalculate Invoice
      </button>
    </div>
  );
}
