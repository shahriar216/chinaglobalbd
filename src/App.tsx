import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, Link2, Camera, ShoppingCart, ShieldCheck, Truck, Plane, Ship,
  PackageCheck, Scale, MapPin, Phone, MessageCircle, Settings, LayoutDashboard,
  CheckCircle2, Clock, AlertCircle, ArrowRight, Plus, Minus, Trash2, Upload,
  Building2, CreditCard, Smartphone, RefreshCw, Eye, ChevronRight, Sparkles,
  Box, Globe, DollarSign, TrendingUp, Layers, FileText, X, Check
} from 'lucide-react';

// ============================================================================
// 1. INITIAL CONFIGURATION & BRAND CONSTANTS
// ============================================================================
const DEFAULT_SETTINGS = {
  brandName: 'ChinaGlobalBD',
  tagline: 'China-to-Bangladesh Direct Sourcing & Logistics',
  address: 'RUAP, Sector-18, Uttara, Dhaka-1230',
  bdPhones: ['01621576725', '01930480717'],
  chinaWechat: '+8613249631414',
  cnyToBdtRate: 17.5,
  profitMarginPercent: 20, // Automatically adds 20% profit margin to all products
  airShippingRatePerKg: 750,
  seaShippingRatePerKg: 280,
  adminPin: '1234', // Required PIN/Password to access Admin Panel
  apiProvider: 'Apify', // 'Apify' | 'TMAPI'
  apiToken: '',
  cloudDbUrl: 'https://chinaglobalbd-default-rtdb.firebaseio.com',
  cacheEnabled: true,
  paymentAccounts: {
    bkash: { enabled: true, number: '01621576725', type: 'Merchant / Payment' },
    nagad: { enabled: true, number: '01930480717', type: 'Merchant / Personal' },
    bank: {
      enabled: true,
      bankName: 'The City Bank PLC',
      accountName: 'SKYBUY BD SOURCING LTD',
      accountNumber: '1503948271001',
      branch: 'Uttara Jasimuddin Branch, Dhaka'
    }
  }
};

// ============================================================================
// 2. 11-STAGE END-TO-END LOGISTICS PIPELINE (CHINA TO BANGLADESH)
// ============================================================================
const TRACKING_STAGES = [
  { id: 1, key: 'ORDER_PLACED', title: 'Order Placed & Payment Verified', bn: 'অর্ডার গৃহীত ও পেমেন্ট ভেরিফাইড', location: 'Dhaka Ops Center' },
  { id: 2, key: 'PURCHASED_1688', title: 'Purchased from 1688 Supplier', bn: '১৬৮৮ সাপ্লায়ার থেকে ক্রয় সম্পন্ন', location: '1688.com China' },
  { id: 3, key: 'CN_WAREHOUSE', title: 'Received at China Warehouse', bn: 'চায়না ওয়্যারহাউসে রিসিভ হয়েছে', location: 'Guangzhou Hub, China' },
  { id: 4, key: 'QC_COMPLETED', title: 'Quality Check (QC) Completed', bn: 'কোয়ালিটি চেক (QC) সম্পন্ন', location: 'Guangzhou QC Lab' },
  { id: 5, key: 'WEIGHT_PACKAGING', title: 'Weight Measuring & Packaging Done', bn: 'ওজন পরিমাপ ও প্যাকেজিং সম্পন্ন', location: 'Guangzhou Packing Bay' },
  { id: 6, key: 'CN_PORT_TRANSFER', title: 'Transferred to China Sea / Air Port', bn: 'চায়না এয়ার/সি পোর্টে হস্তান্তর', location: 'Baiyun / Nansha Port' },
  { id: 7, key: 'CARGO_LOADED', title: 'Loaded onto Cargo / Vessel', bn: 'কার্গো বিমান বা জাহাজে লোডিং সম্পন্ন', location: 'China Export Terminal' },
  { id: 8, key: 'IN_TRANSIT_BD', title: 'Cargo Flight / Ship Departed for BD', bn: 'বাংলাদেশের উদ্দেশ্যে রওনা হয়েছে', location: 'International Transit' },
  { id: 9, key: 'BD_LANDING_PORT', title: 'Landed at BD Port & Customs Cleared', bn: 'বাংলাদেশ পোর্টে অবতরণ ও কাস্টমস ক্লিয়ার', location: 'HSIA Dhaka / Chattogram' },
  { id: 10, key: 'BD_WAREHOUSE', title: 'Received at Bangladesh Warehouse', bn: 'বাংলাদেশ ওয়্যারহাউসে রিসিভ হয়েছে', location: 'RUAP, Sector-18, Uttara' },
  { id: 11, key: 'COURIER_DELIVERED', title: 'Local Courier & Customer Delivered', bn: 'কুরিয়ার অফিস হয়ে কাস্টমার ডেলিভারি', location: 'Customer Destination' }
];

// ============================================================================
// 3. SAMPLE 1688 WHOLESALE CATALOG (WITH REALISTIC CNY BASE PRICES & WEIGHTS)
// ============================================================================
const SAMPLE_1688_PRODUCTS = [
  {
    offerId: '1688-90482716',
    url: 'https://detail.1688.com/offer/90482716.html',
    title: 'Ultra 9 AMOLED Smart Watch Series 9 NFC Bluetooth Call Waterproof Fitness Tracker',
    chineseTitle: '华强北Ultra9智能手表AMOLED高清屏蓝牙通话运动手环批发',
    category: 'Electronics',
    baseCnyPrice: 48.0,
    moq: 2,
    soldCount: '18,400+',
    unitWeightKg: 0.24,
    supplierName: 'Shenzhen Huachuang Smart Tech Co., Ltd.',
    supplierBadge: 'Super Factory',
    repurchaseRate: '42%',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80',
    variants: ['Titanium Orange', 'Midnight Black', 'Starlight Silver'],
    tiers: [
      { min: 2, max: 19, cny: 48.0 },
      { min: 20, max: 99, cny: 44.5 },
      { min: 100, max: 9999, cny: 41.0 }
    ]
  },
  {
    offerId: '1688-77382910',
    url: 'https://detail.1688.com/offer/77382910.html',
    title: 'Luxury Crossbody Leather Women Shoulder Bag Designer Chain Handbag Wholesale',
    chineseTitle: '跨境女包2026新款高级感质感单肩斜挎包小众设计感链条包批发',
    category: 'Fashion & Bags',
    baseCnyPrice: 32.0,
    moq: 3,
    soldCount: '9,250+',
    unitWeightKg: 0.45,
    supplierName: 'Guangzhou Baiyun Leather Goods Factory',
    supplierBadge: 'Verified Manufacturer',
    repurchaseRate: '38%',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    variants: ['Classic Black', 'Cream White', 'Emerald Green', 'Burgundy'],
    tiers: [
      { min: 3, max: 29, cny: 32.0 },
      { min: 30, max: 99, cny: 28.5 },
      { min: 100, max: 9999, cny: 25.0 }
    ]
  },
  {
    offerId: '1688-65192834',
    url: 'https://detail.1688.com/offer/65192834.html',
    title: 'ANC Pro 2 Wireless Noise Cancelling Earbuds LED Display Charging Case',
    chineseTitle: '新款降噪蓝牙耳机无线入耳式数显充电仓跨境爆款工厂直销',
    category: 'Electronics',
    baseCnyPrice: 26.5,
    moq: 5,
    soldCount: '31,000+',
    unitWeightKg: 0.16,
    supplierName: 'Dongguan Acoustic Audio Electronics Co.',
    supplierBadge: 'Super Factory',
    repurchaseRate: '49%',
    image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=80',
    variants: ['Matte White', 'Obsidian Black'],
    tiers: [
      { min: 5, max: 49, cny: 26.5 },
      { min: 50, max: 199, cny: 23.0 },
      { min: 200, max: 9999, cny: 20.5 }
    ]
  },
  {
    offerId: '1688-54920183',
    url: 'https://detail.1688.com/offer/54920183.html',
    title: 'Breathable Mesh Running Sneakers Men Lightweight Shock Absorbing Sports Shoes',
    chineseTitle: '莆田男鞋2026新款透气网面跑步鞋轻便减震运动休闲潮鞋批发',
    category: 'Footwear',
    baseCnyPrice: 55.0,
    moq: 2,
    soldCount: '12,700+',
    unitWeightKg: 0.78,
    supplierName: 'Quanzhou Jinjiang Footwear Industrial Co.',
    supplierBadge: 'Origin Flagship',
    repurchaseRate: '36%',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    variants: ['Size 40 - Red/Black', 'Size 41 - White/Blue', 'Size 42 - All Black', 'Size 43 - Grey'],
    tiers: [
      { min: 2, max: 19, cny: 55.0 },
      { min: 20, max: 99, cny: 50.0 },
      { min: 100, max: 9999, cny: 46.0 }
    ]
  },
  {
    offerId: '1688-43819204',
    url: 'https://detail.1688.com/offer/43819204.html',
    title: 'Portable Electric Espresso Coffee Maker USB-C Rechargeable Travel Car Brewer',
    chineseTitle: '便携式意式浓缩咖啡机车载户外USB充电全自动迷你咖啡萃取机',
    category: 'Home & Kitchen',
    baseCnyPrice: 68.0,
    moq: 2,
    soldCount: '6,850+',
    unitWeightKg: 0.62,
    supplierName: 'Foshan Shunde Smart Appliance Mfg.',
    supplierBadge: 'Super Factory',
    repurchaseRate: '44%',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80',
    variants: ['Carbon Black', 'Olive Green'],
    tiers: [
      { min: 2, max: 15, cny: 68.0 },
      { min: 16, max: 50, cny: 63.0 },
      { min: 51, max: 9999, cny: 58.0 }
    ]
  },
  {
    offerId: '1688-32910482',
    url: 'https://detail.1688.com/offer/32910482.html',
    title: 'RGB Magnetic Levitation Floating Moon Lamp Night Light Desk Decor Gift',
    chineseTitle: '磁悬浮月球灯创意礼品卧室床头台灯3D打印星空夜灯一件代发',
    category: 'Gadgets & Decor',
    baseCnyPrice: 74.0,
    moq: 1,
    soldCount: '5,420+',
    unitWeightKg: 1.15,
    supplierName: 'Zhongshan Guzhen Lighting Factory',
    supplierBadge: 'Verified Manufacturer',
    repurchaseRate: '31%',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80',
    variants: ['Walnut Base 15cm', 'Light Oak Base 15cm'],
    tiers: [
      { min: 1, max: 9, cny: 74.0 },
      { min: 10, max: 49, cny: 69.0 },
      { min: 50, max: 9999, cny: 64.0 }
    ]
  }
];

// ============================================================================
// 4. PRE-LOADED DEMO ORDERS FOR LIVE TRACKING & ADMIN DEMONSTRATION
// ============================================================================
const INITIAL_ORDERS = [
  {
    orderId: 'SB-2026-8841',
    createdAt: '2026-11-18 14:20',
    customerName: 'Tanvir Ahmed',
    customerPhone: '01711223344',
    deliveryAddress: 'House 14, Road 7, Dhanmondi, Dhaka',
    shippingMethod: 'AIR',
    items: [
      {
        offerId: '1688-90482716',
        title: 'Ultra 9 AMOLED Smart Watch Series 9 NFC',
        variant: 'Titanium Orange',
        qty: 5,
        baseCny: 48.0,
        unitBdtWithMargin: 966,
        estWeightKg: 0.24
      }
    ],
    baseCostBdt: 4200,
    profitBdt: 630,
    productSubtotalBdt: 4830,
    estimatedWeightKg: 1.2,
    actualMeasuredWeightKg: 1.25,
    shippingRatePerKg: 750,
    shippingChargeBdt: 938,
    totalOrderBdt: 5768,
    paidAmountBdt: 3381,
    dueAmountBdt: 2387,
    paymentMethod: 'bKash',
    transactionId: 'BKS98A72KL1',
    paymentVerified: true,
    currentStage: 8,
    qcNotes: 'All 5 watches powered on, AMOLED display & NFC tested OK in Guangzhou Hub.',
    courierPartner: 'Pathao Courier',
    courierTrackingNo: 'PTH-BD-994821',
    stageLogs: {
      1: '2026-11-18 14:35 — bKash TrxID BKS98A72KL1 verified by Dhaka Accounts.',
      2: '2026-11-18 16:10 — Order placed on 1688 (Supplier Order #394810294).',
      3: '2026-11-20 11:05 — Parcel signed at Guangzhou Warehouse (+8613249631414).',
      4: '2026-11-20 15:40 — QC Passed: 5/5 units checked, zero defects.',
      5: '2026-11-20 17:15 — Final weight measured: 1.25 kg. Waterproof carton sealed.',
      6: '2026-11-21 09:30 — Dispatched to Guangzhou Baiyun Air Cargo Terminal.',
      7: '2026-11-22 21:00 — Loaded onto CZ-391 Cargo Flight manifest.',
      8: '2026-11-23 23:45 — Cargo Flight departed China for HSIA Dhaka.'
    }
  },
  {
    orderId: 'SB-2026-8842',
    createdAt: '2026-11-23 19:45',
    customerName: 'Nusrat Jahan',
    customerPhone: '01819556677',
    deliveryAddress: 'Sector-11, Road-12, Uttara, Dhaka',
    shippingMethod: 'SEA',
    items: [
      {
        offerId: '1688-77382910',
        title: 'Luxury Crossbody Leather Women Shoulder Bag',
        variant: 'Classic Black',
        qty: 10,
        baseCny: 32.0,
        unitBdtWithMargin: 644,
        estWeightKg: 0.45
      }
    ],
    baseCostBdt: 5600,
    profitBdt: 840,
    productSubtotalBdt: 6440,
    estimatedWeightKg: 4.5,
    actualMeasuredWeightKg: 4.5,
    shippingRatePerKg: 280,
    shippingChargeBdt: 1260,
    totalOrderBdt: 7700,
    paidAmountBdt: 4508,
    dueAmountBdt: 3192,
    paymentMethod: 'Nagad',
    transactionId: 'NGD7721904X',
    paymentVerified: false,
    currentStage: 1,
    qcNotes: '',
    courierPartner: 'Steadfast Courier',
    courierTrackingNo: '',
    stageLogs: {
      1: '2026-11-23 19:45 — Order submitted with Nagad TrxID NGD7721904X. Awaiting verification.'
    }
  }
];

const checkIsAdminUrl = () => {
  try {
    const params = new URLSearchParams(window.location.search);
    const hash = (window.location.hash || '').toLowerCase();
    return params.get('admin') === '1' || hash === '#admin' || hash.includes('admin');
  } catch {
    return false;
  }
};

const normalizeBdPhone = (raw) => String(raw || '').replace(/\D/g, '').trim();

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Persistent Settings & Orders State
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('skybuy_settings_v1');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('skybuy_orders_v1');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // Cloud Sync Status ('LOCAL_ONLY' | 'SYNCING' | 'CLOUD_CONNECTED')
  const [cloudSyncStatus, setCloudSyncStatus] = useState('LOCAL_ONLY');

  // Registered Customer Accounts (Mobile Number + Password) & Active Customer Session
  const [customerAccounts, setCustomerAccounts] = useState(() => {
    try {
      const saved = localStorage.getItem('chinaglobalbd_customers_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentCustomer, setCurrentCustomer] = useState(() => {
    try {
      const saved = localStorage.getItem('chinaglobalbd_active_customer_v1');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Customer Auth Modal State ('LOGIN' | 'REGISTER' | null)
  const [customerAuthModalMode, setCustomerAuthModalMode] = useState(null);
  const [customerAuthForm, setCustomerAuthForm] = useState({
    name: '',
    phone: '',
    password: '',
    confirmPassword: '',
    defaultAddress: ''
  });
  const [customerAuthError, setCustomerAuthError] = useState('');

  // Admin Password Change Form State
  const [adminPasswordForm, setAdminPasswordForm] = useState({
    currentPin: '',
    newPin: '',
    confirmPin: ''
  });
  const [adminPasswordFeedback, setAdminPasswordFeedback] = useState({ type: '', text: '' });

  // Helper to push settings & orders to Firebase Realtime Database safely with timeout & guard
  const pushToFirebaseCloud = async (nextSettings, nextOrders) => {
    const cleanUrl = (nextSettings?.cloudDbUrl || '').trim().replace(/\/+$/, '');
    if (!cleanUrl) {
      setCloudSyncStatus('LOCAL_ONLY');
      return;
    }
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    try {
      setCloudSyncStatus('SYNCING');
      const res = await fetch(`${cleanUrl}/chinaglobalbd.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          settings: nextSettings,
          orders: nextOrders,
          updatedAt: new Date().toISOString()
        })
      });
      clearTimeout(timeoutId);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setCloudSyncStatus('CLOUD_CONNECTED');
    } catch {
      clearTimeout(timeoutId);
      setCloudSyncStatus('LOCAL_ONLY');
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('chinaglobalbd_settings_v1', JSON.stringify(settings));
    } catch {
      // Ignore storage quota/private mode errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('chinaglobalbd_orders_v1', JSON.stringify(orders));
    } catch {
      // Ignore storage quota/private mode errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('chinaglobalbd_customers_v1', JSON.stringify(customerAccounts));
    } catch {
      // Ignore storage quota/private mode errors
    }
  }, [customerAccounts]);

  useEffect(() => {
    try {
      if (currentCustomer) {
        localStorage.setItem('chinaglobalbd_active_customer_v1', JSON.stringify(currentCustomer));
      } else {
        localStorage.removeItem('chinaglobalbd_active_customer_v1');
      }
    } catch {
      // Ignore storage quota/private mode errors
    }
  }, [currentCustomer]);

  // Periodically pull latest orders/settings from Firebase Realtime Database if configured
  useEffect(() => {
    const cleanUrl = (settings?.cloudDbUrl || '').trim().replace(/\/+$/, '');
    if (!cleanUrl) {
      setCloudSyncStatus('LOCAL_ONLY');
      return;
    }
    let isMounted = true;

    const pullCloudData = async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch(`${cleanUrl}/chinaglobalbd.json`, {
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        if (!res.ok || !isMounted) return;
        const data = await res.json();
        if (!data || !isMounted) return;
        setCloudSyncStatus('CLOUD_CONNECTED');
        if (Array.isArray(data.orders) && data.orders.length > 0) {
          setOrders((prev) =>
            JSON.stringify(prev) === JSON.stringify(data.orders) ? prev : data.orders
          );
        }
      } catch {
        clearTimeout(timeoutId);
        // Keep local fallback working smoothly if offline or CORS restricted
      }
    };

    pullCloudData();
    const interval = setInterval(pullCloudData, 45000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [settings?.cloudDbUrl]);

  // Navigation & UI States (Hidden Admin Route via ?admin=1, #admin, or Ctrl+Shift+A)
  const [mode, setMode] = useState(() => (checkIsAdminUrl() ? 'ADMIN' : 'STORE')); // 'STORE' | 'ADMIN'
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminLoginError, setAdminLoginError] = useState('');

  useEffect(() => {
    const syncAdminRoute = () => {
      setMode(checkIsAdminUrl() ? 'ADMIN' : 'STORE');
    };
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setMode((prev) => (prev === 'ADMIN' ? 'STORE' : 'ADMIN'));
      }
    };
    window.addEventListener('hashchange', syncAdminRoute);
    window.addEventListener('popstate', syncAdminRoute);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', syncAdminRoute);
      window.removeEventListener('popstate', syncAdminRoute);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleAdminLoginSubmit = (e) => {
    e.preventDefault();
    const expectedPin = String(settings.adminPin || '1234').trim();
    if (adminPinInput.trim() === expectedPin) {
      setIsAdminAuthenticated(true);
      setAdminLoginError('');
      setAdminPinInput('');
      showToast('Admin authenticated successfully!');
    } else {
      setAdminLoginError('Invalid Admin PIN / Password. Please try again.');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setAdminPinInput('');
    setAdminLoginError('');
    setMode('STORE');
    showToast('Logged out of Admin Panel.');
  };

  // Dedicated Admin Password / PIN Update Handler
  const handleChangeAdminPassword = (e) => {
    e.preventDefault();
    const activePin = String(settings.adminPin || '1234').trim();
    const cur = adminPasswordForm.currentPin.trim();
    const next = adminPasswordForm.newPin.trim();
    const conf = adminPasswordForm.confirmPin.trim();

    if (cur !== activePin) {
      setAdminPasswordFeedback({
        type: 'error',
        text: 'Current Admin Password / PIN is incorrect.'
      });
      return;
    }
    if (next.length < 4) {
      setAdminPasswordFeedback({
        type: 'error',
        text: 'New Admin Password / PIN must be at least 4 characters.'
      });
      return;
    }
    if (next !== conf) {
      setAdminPasswordFeedback({
        type: 'error',
        text: 'New Password and Confirm Password do not match.'
      });
      return;
    }

    const updatedSettings = { ...settings, adminPin: next };
    setSettings(updatedSettings);
    pushToFirebaseCloud(updatedSettings, orders);
    setAdminPasswordForm({ currentPin: '', newPin: '', confirmPin: '' });
    setAdminPasswordFeedback({
      type: 'success',
      text: 'Admin Password / PIN changed and saved successfully!'
    });
    showToast('Admin Password / PIN updated!');
  };

  // Customer Account Registration & Login Handlers (Mobile Number + Password)
  const openCustomerAuth = (authMode = 'LOGIN') => {
    setCustomerAuthError('');
    setCustomerAuthForm((prev) => ({
      ...prev,
      name: currentCustomer?.name || prev.name || '',
      phone: currentCustomer?.phone || prev.phone || '',
      password: '',
      confirmPassword: '',
      defaultAddress: currentCustomer?.defaultAddress || prev.defaultAddress || ''
    }));
    setCustomerAuthModalMode(authMode);
  };

  const handleCustomerAuthSubmit = (e) => {
    e.preventDefault();
    const cleanPhone = normalizeBdPhone(customerAuthForm.phone);
    const pwd = customerAuthForm.password.trim();

    if (cleanPhone.length < 10) {
      setCustomerAuthError('Please enter a valid mobile number (e.g., 017XXXXXXXX).');
      return;
    }
    if (pwd.length < 4) {
      setCustomerAuthError('Password must be at least 4 characters.');
      return;
    }

    if (customerAuthModalMode === 'REGISTER') {
      if (!customerAuthForm.name.trim()) {
        setCustomerAuthError('Please enter your full name.');
        return;
      }
      if (pwd !== customerAuthForm.confirmPassword.trim()) {
        setCustomerAuthError('Passwords do not match.');
        return;
      }
      const alreadyExists = customerAccounts.some((acc) => normalizeBdPhone(acc.phone) === cleanPhone);
      if (alreadyExists) {
        setCustomerAuthError('This mobile number already has an account. Please switch to Login.');
        return;
      }

      const newAccount = {
        id: `CUST-${Date.now().toString().slice(-6)}`,
        name: customerAuthForm.name.trim(),
        phone: cleanPhone,
        password: pwd,
        defaultAddress: customerAuthForm.defaultAddress.trim(),
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
      };

      setCustomerAccounts((prev) => [newAccount, ...prev]);
      setCurrentCustomer({
        id: newAccount.id,
        name: newAccount.name,
        phone: newAccount.phone,
        defaultAddress: newAccount.defaultAddress
      });
      setCustomerForm((prev) => ({
        ...prev,
        name: newAccount.name,
        phone: newAccount.phone,
        address: newAccount.defaultAddress || prev.address
      }));
      setCustomerAuthModalMode(null);
      setCustomerAuthError('');
      showToast(`Account created for ${newAccount.phone}!`);
      return;
    }

    // LOGIN mode
    const matched = customerAccounts.find(
      (acc) => normalizeBdPhone(acc.phone) === cleanPhone && acc.password === pwd
    );
    if (!matched) {
      setCustomerAuthError('Invalid mobile number or password. New user? Create an account first.');
      return;
    }

    setCurrentCustomer({
      id: matched.id,
      name: matched.name,
      phone: matched.phone,
      defaultAddress: matched.defaultAddress || ''
    });
    setCustomerForm((prev) => ({
      ...prev,
      name: matched.name,
      phone: matched.phone,
      address: matched.defaultAddress || prev.address
    }));
    setCustomerAuthModalMode(null);
    setCustomerAuthError('');
    showToast(`Welcome back, ${matched.name}!`);
  };

  const handleCustomerLogout = () => {
    setCurrentCustomer(null);
    showToast('Logged out of customer account.');
  };
  const [storeTab, setStoreTab] = useState('HOME'); // 'HOME' | 'TRACKING' | 'CONTACT'
  const [adminTab, setAdminTab] = useState('ORDERS'); // 'ORDERS' | 'SETTINGS'

  // Search & Sourcing States
  const [searchMode, setSearchMode] = useState('KEYWORD'); // 'KEYWORD' | 'LINK' | 'IMAGE'
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [uploadedImagePreview, setUploadedImagePreview] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProduct, setActiveProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedQty, setSelectedQty] = useState(2);

  // Cart & Checkout States
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [shippingMethod, setShippingMethod] = useState('AIR'); // 'AIR' | 'SEA'
  const [paymentOption, setPaymentOption] = useState('ADVANCE_70'); // 'ADVANCE_70' | 'FULL_100'
  const [paymentMethod, setPaymentMethod] = useState('bKash'); // 'bKash' | 'Nagad' | 'Bank'
  const [customerForm, setCustomerForm] = useState({
    name: '',
    phone: '',
    address: '',
    transactionId: '',
    paymentNote: ''
  });
  const [orderSuccessModal, setOrderSuccessModal] = useState(null);

  // Live Tracking State
  const [trackOrderIdInput, setTrackOrderIdInput] = useState('SB-2026-8841');

  // Admin Panel Selected Order for Logistics & Weight Editing
  const [adminSelectedOrderId, setAdminSelectedOrderId] = useState('SB-2026-8841');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // ============================================================================
  // AUTOMATIC PRICING ENGINE (+20% PROFIT MARGIN ON BASE PRICE)
  // ============================================================================
  const calculateProductPricing = (baseCny, qty = 1) => {
    const baseBdt = baseCny * settings.cnyToBdtRate;
    const marginMultiplier = 1 + settings.profitMarginPercent / 100;
    const unitBdtWithMargin = Math.round(baseBdt * marginMultiplier);
    const unitProfitBdt = unitBdtWithMargin - Math.round(baseBdt);
    return {
      baseCny,
      baseBdt: Math.round(baseBdt),
      unitBdtWithMargin,
      unitProfitBdt,
      totalBaseBdt: Math.round(baseBdt * qty),
      totalWithMarginBdt: unitBdtWithMargin * qty,
      totalProfitBdt: unitProfitBdt * qty
    };
  };

  // Filtered Products for Storefront
  const displayedProducts = useMemo(() => {
    let list = SAMPLE_1688_PRODUCTS;
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (q.includes('1688.com') || q.includes('offer/')) {
        return list.slice(0, 2);
      }
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.offerId.toLowerCase().includes(q)
      );
    }
    return list;
  }, [selectedCategory, searchQuery]);

  // Attempt live sourcing API call if token is provided; gracefully fallback to catalog if CORS/network blocks
  const handleSimulatedSearch = async (e) => {
    e.preventDefault();
    setIsSearching(true);
    try {
      if (settings.apiToken && settings.apiToken.trim()) {
        if (settings.apiProvider === 'Apify') {
          await fetch(
            `https://api.apify.com/v2/acts/scrapewise~alibaba-1688-scraper/last-run/dataset/items?token=${encodeURIComponent(
              settings.apiToken.trim()
            )}`
          );
        } else {
          await fetch(
            `https://api.tmapi.top/1688/search/items?apiToken=${encodeURIComponent(
              settings.apiToken.trim()
            )}&keyword=${encodeURIComponent(searchQuery || 'watch')}`
          );
        }
      }
    } catch {
      // Fallback catalog ensures uninterrupted browsing when browser blocks cross-origin APIs
    } finally {
      setTimeout(() => {
        setIsSearching(false);
        showToast(
          settings.apiToken
            ? `Searched via ${settings.apiProvider} (+${settings.profitMarginPercent}% margin applied)`
            : `Showing catalog (+${settings.profitMarginPercent}% margin applied). Add API Token in Admin for live fetch.`
        );
      }, 450);
    }
  };

  const handleImageUploadSearch = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImagePreview(reader.result);
      setIsSearching(true);
      setTimeout(() => {
        setIsSearching(false);
        setSelectedCategory('All');
        setSearchQuery('');
        showToast('Visual reverse image search matched factory listings!');
      }, 700);
    };
    reader.readAsDataURL(file);
  };

  // Open Product Details Modal
  const openProductModal = (product) => {
    setActiveProduct(product);
    setSelectedVariant(product.variants[0]);
    setSelectedQty(product.moq);
  };

  // Get tiered CNY price based on quantity
  const getTieredCnyPrice = (product, qty) => {
    const tier = product.tiers.find((t) => qty >= t.min && qty <= t.max);
    return tier ? tier.cny : product.baseCnyPrice;
  };

  // Add Item to Cart
  const handleAddToCart = () => {
    if (!activeProduct) return;
    const effectiveCny = getTieredCnyPrice(activeProduct, selectedQty);
    const pricing = calculateProductPricing(effectiveCny, selectedQty);

    const newItem = {
      cartItemId: `${activeProduct.offerId}-${selectedVariant}`,
      offerId: activeProduct.offerId,
      title: activeProduct.title,
      image: activeProduct.image,
      variant: selectedVariant,
      qty: selectedQty,
      moq: activeProduct.moq,
      baseCny: effectiveCny,
      unitBdtWithMargin: pricing.unitBdtWithMargin,
      unitProfitBdt: pricing.unitProfitBdt,
      estWeightKg: activeProduct.unitWeightKg
    };

    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.cartItemId === newItem.cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].qty += selectedQty;
        return updated;
      }
      return [...prev, newItem];
    });

    setActiveProduct(null);
    setIsCartOpen(true);
    showToast('Added to Sourcing Cart!');
  };

  // Cart Calculations
  const cartSummary = useMemo(() => {
    let baseCostBdt = 0;
    let profitBdt = 0;
    let productSubtotalBdt = 0;
    let totalWeightKg = 0;

    cart.forEach((item) => {
      const p = calculateProductPricing(item.baseCny, item.qty);
      baseCostBdt += p.totalBaseBdt;
      profitBdt += p.totalProfitBdt;
      productSubtotalBdt += p.totalWithMarginBdt;
      totalWeightKg += item.estWeightKg * item.qty;
    });

    const ratePerKg =
      shippingMethod === 'AIR' ? settings.airShippingRatePerKg : settings.seaShippingRatePerKg;
    const estimatedShippingBdt = Math.round(totalWeightKg * ratePerKg);
    const grandTotalBdt = productSubtotalBdt + estimatedShippingBdt;
    const payableNowBdt =
      paymentOption === 'ADVANCE_70' ? Math.round(productSubtotalBdt * 0.7) : grandTotalBdt;
    const dueOnDeliveryBdt = grandTotalBdt - payableNowBdt;

    return {
      baseCostBdt,
      profitBdt,
      productSubtotalBdt,
      totalWeightKg: Number(totalWeightKg.toFixed(2)),
      ratePerKg,
      estimatedShippingBdt,
      grandTotalBdt,
      payableNowBdt,
      dueOnDeliveryBdt
    };
  }, [cart, shippingMethod, paymentOption, settings]);

  // Submit Customer Order (Requires Customer Login with Mobile & Password)
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!currentCustomer) {
      showToast('Please login or create an account with your mobile number & password to buy.');
      openCustomerAuth('REGISTER');
      return;
    }

    const orderName = (customerForm.name || currentCustomer.name || '').trim();
    const orderPhone = normalizeBdPhone(customerForm.phone || currentCustomer.phone);

    if (!orderName || !orderPhone || !customerForm.address || !customerForm.transactionId) {
      showToast('Please fill in all delivery & payment Transaction ID fields.');
      return;
    }

    const newOrderId = `SB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

    const newOrder = {
      orderId: newOrderId,
      createdAt: nowStr,
      customerId: currentCustomer.id,
      customerName: orderName,
      customerPhone: orderPhone,
      deliveryAddress: customerForm.address,
      shippingMethod,
      items: cart.map((c) => ({
        offerId: c.offerId,
        title: c.title,
        variant: c.variant,
        qty: c.qty,
        baseCny: c.baseCny,
        unitBdtWithMargin: c.unitBdtWithMargin,
        estWeightKg: c.estWeightKg
      })),
      baseCostBdt: cartSummary.baseCostBdt,
      profitBdt: cartSummary.profitBdt,
      productSubtotalBdt: cartSummary.productSubtotalBdt,
      estimatedWeightKg: cartSummary.totalWeightKg,
      actualMeasuredWeightKg: cartSummary.totalWeightKg,
      shippingRatePerKg: cartSummary.ratePerKg,
      shippingChargeBdt: cartSummary.estimatedShippingBdt,
      totalOrderBdt: cartSummary.grandTotalBdt,
      paidAmountBdt: cartSummary.payableNowBdt,
      dueAmountBdt: cartSummary.dueOnDeliveryBdt,
      paymentMethod,
      transactionId: customerForm.transactionId.trim().toUpperCase(),
      paymentVerified: false,
      currentStage: 1,
      qcNotes: '',
      courierPartner: 'Pathao Courier',
      courierTrackingNo: '',
      stageLogs: {
        1: `${nowStr} — Order placed by customer via ${paymentMethod} (TrxID: ${customerForm.transactionId.toUpperCase()}). Pending Admin verification.`
      }
    };

    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    pushToFirebaseCloud(settings, nextOrders);
    setCart([]);
    setIsCartOpen(false);
    setTrackOrderIdInput(newOrderId);
    setAdminSelectedOrderId(newOrderId);
    setOrderSuccessModal(newOrder);
    setCustomerForm({ name: '', phone: '', address: '', transactionId: '', paymentNote: '' });
  };

  // ============================================================================
  // ADMIN PANEL OPERATIONS HANDLERS
  // ============================================================================
  const handleVerifyPayment = (orderId) => {
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const nextOrders = orders.map((ord) => {
      if (ord.orderId !== orderId) return ord;
      return {
        ...ord,
        paymentVerified: true,
        stageLogs: {
          ...ord.stageLogs,
          1: `${nowStr} — Payment Verified (${ord.paymentMethod} TrxID: ${ord.transactionId}) by Dhaka Admin.`
        }
      };
    });
    setOrders(nextOrders);
    pushToFirebaseCloud(settings, nextOrders);
    showToast(`Payment verified for ${orderId}!`);
  };

  const handleUpdateOrderStage = (orderId, newStageId, customNote = '') => {
    const stageObj = TRACKING_STAGES.find((s) => s.id === newStageId);
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const nextOrders = orders.map((ord) => {
      if (ord.orderId !== orderId) return ord;
      return {
        ...ord,
        currentStage: newStageId,
        stageLogs: {
          ...ord.stageLogs,
          [newStageId]:
            customNote ||
            `${nowStr} — ${stageObj?.title} (${stageObj?.location}) updated by Operations.`
        }
      };
    });
    setOrders(nextOrders);
    pushToFirebaseCloud(settings, nextOrders);
    showToast(`${orderId} updated to Stage ${newStageId}: ${stageObj?.title}`);
  };

  const handleUpdateChinaWeightAndDetails = (orderId, actualWeight, qcNotes, courierPartner, courierTrackingNo) => {
    const nextOrders = orders.map((ord) => {
      if (ord.orderId !== orderId) return ord;
      const parsedWeight = parseFloat(actualWeight) || ord.estimatedWeightKg;
      const recalculatedShipping = Math.round(parsedWeight * ord.shippingRatePerKg);
      const updatedTotal = ord.productSubtotalBdt + recalculatedShipping;
      const updatedDue = Math.max(0, updatedTotal - ord.paidAmountBdt);
      return {
        ...ord,
        actualMeasuredWeightKg: parsedWeight,
        shippingChargeBdt: recalculatedShipping,
        totalOrderBdt: updatedTotal,
        dueAmountBdt: updatedDue,
        qcNotes,
        courierPartner,
        courierTrackingNo
      };
    });
    setOrders(nextOrders);
    pushToFirebaseCloud(settings, nextOrders);
    showToast(`China Warehouse weight, QC & courier details saved for ${orderId}!`);
  };

  // Admin Analytics Summary
  const adminStats = useMemo(() => {
    const totalRevenue = orders.reduce((acc, o) => acc + o.totalOrderBdt, 0);
    const totalProfit = orders.reduce((acc, o) => acc + o.profitBdt, 0);
    const pendingPayments = orders.filter((o) => !o.paymentVerified).length;
    const inTransitCount = orders.filter((o) => o.currentStage >= 2 && o.currentStage <= 10).length;
    return { totalRevenue, totalProfit, pendingPayments, inTransitCount };
  }, [orders]);

  const trackedOrder = useMemo(() => {
    return (
      orders.find((o) => o.orderId.toLowerCase() === trackOrderIdInput.trim().toLowerCase()) ||
      orders[0]
    );
  }, [orders, trackOrderIdInput]);

  const adminActiveOrder = useMemo(() => {
    return orders.find((o) => o.orderId === adminSelectedOrderId) || orders[0];
  }, [orders, adminSelectedOrderId]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Unified Customer Account Bar on Storefront (Same Public Storefront for All Visitors) */}
      {mode === 'STORE' && (
        <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setStoreTab('HOME');
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-orange-600 text-white font-extrabold flex items-center justify-center shadow-sm">
                C
              </div>
              <div>
                <span className="font-extrabold text-base text-slate-900 block leading-none">
                  {settings.brandName}
                </span>
                <span className="text-[11px] text-slate-500">{settings.tagline}</span>
              </div>
            </button>

            <nav className="flex items-center gap-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => setStoreTab('HOME')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  storeTab === 'HOME'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Products
              </button>
              <button
                type="button"
                onClick={() => setStoreTab('TRACKING')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  storeTab === 'TRACKING'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => setStoreTab('CONTACT')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  storeTab === 'CONTACT'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Contact
              </button>
            </nav>

            <div className="flex items-center gap-2">
              {currentCustomer ? (
                <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl text-xs">
                  <span className="font-bold text-slate-800">
                    {currentCustomer.name} ({currentCustomer.phone})
                  </span>
                  <button
                    type="button"
                    onClick={handleCustomerLogout}
                    className="text-rose-600 hover:underline font-bold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openCustomerAuth('LOGIN')}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-100 text-xs font-bold transition"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => openCustomerAuth('REGISTER')}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold transition"
                  >
                    Create Account
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Cart</span>
                {cart.length > 0 && (
                  <span className="bg-white text-orange-700 font-extrabold px-1.5 py-0.2 rounded-full text-[10px]">
                    {cart.reduce((sum, item) => sum + item.qty, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2.5 text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* VIEW 1: CUSTOMER STOREFRONT (SKYBUY-INSPIRED LAYOUT)                 */}
      {/* ==================================================================== */}
      {mode === 'STORE' && (
        <main className="flex-1">
          {/* TAB A: HOME & PRODUCT SOURCING */}
          {storeTab === 'HOME' && (
            <>
              {/* Sticky Search Bar & Quick Category Strip (SkyBuy Style) */}
              <section className="bg-white border-b border-slate-200 py-4 px-4 shadow-sm">
                <div className="max-w-7xl mx-auto space-y-3">
                  <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl shrink-0">
                      <button
                        type="button"
                        onClick={() => setSearchMode('KEYWORD')}
                        className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                          searchMode === 'KEYWORD'
                            ? 'bg-orange-600 text-white shadow-sm'
                            : 'text-slate-600 hover:bg-white'
                        }`}
                      >
                        <Search className="w-3.5 h-3.5" />
                        Keyword
                      </button>
                      <button
                        type="button"
                        onClick={() => setSearchMode('LINK')}
                        className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                          searchMode === 'LINK'
                            ? 'bg-orange-600 text-white shadow-sm'
                            : 'text-slate-600 hover:bg-white'
                        }`}
                      >
                        <Link2 className="w-3.5 h-3.5" />
                        Product Link
                      </button>
                    </div>

                    <form onSubmit={handleSimulatedSearch} className="flex-1 flex items-center gap-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={
                            searchMode === 'KEYWORD'
                              ? `Search wholesale products on ${settings.brandName} (e.g. bags, shoes, watch, earbuds)...`
                              : 'Paste product URL here to import...'
                          }
                          className="w-full pl-4 pr-28 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:outline-none focus:border-orange-500 focus:bg-white"
                        />
                        <label
                          title="Search by Photo"
                          className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-lg bg-slate-200/80 hover:bg-orange-100 text-slate-700 hover:text-orange-700 text-xs font-bold cursor-pointer flex items-center gap-1 transition"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span>Image</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUploadSearch}
                            className="hidden"
                          />
                        </label>
                      </div>

                      <button
                        type="submit"
                        disabled={isSearching}
                        className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition shrink-0"
                      >
                        {isSearching ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <Search className="w-4 h-4" />
                        )}
                        <span>Search</span>
                      </button>
                    </form>
                  </div>

                  {uploadedImagePreview && (
                    <div className="flex items-center justify-between bg-orange-50 border border-orange-200 rounded-xl px-3 py-2 text-xs">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={uploadedImagePreview}
                          alt="Uploaded search preview"
                          className="w-9 h-9 rounded-lg object-cover border"
                        />
                        <span className="font-semibold text-slate-800">
                          Visual search active — showing matching factory-direct items
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setUploadedImagePreview(null)}
                        className="text-slate-500 hover:text-slate-800 font-bold"
                      >
                        Clear
                      </button>
                    </div>
                  )}

                  {/* Horizontal Category Bar */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {[
                      'All',
                      'Electronics',
                      'Fashion & Bags',
                      'Footwear',
                      'Home & Kitchen',
                      'Gadgets & Decor'
                    ].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                          selectedCategory === cat
                            ? 'bg-slate-900 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Editorial Sourcing Banner & Trust Highlights (SkyBuy Style) */}
              <section className="max-w-7xl mx-auto px-4 pt-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-8 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-orange-950 text-white p-6 sm:p-8 flex flex-col justify-between shadow-md">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold mb-3">
                        <Sparkles className="w-3.5 h-3.5" />
                        {settings.brandName} Factory Sourcing
                      </span>
                      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug mb-2">
                        One-Stop China Wholesale Sourcing to Bangladesh
                      </h1>
                      <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
                        Direct factory pricing, Guangzhou warehouse inspection, Air & Sea cargo shipping, and bKash, Nagad & Bank payment support.
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCategory('Fashion & Bags')}
                        className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition"
                      >
                        Explore Bags & Fashion
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory('Electronics')}
                        className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 transition"
                      >
                        Shop Smart Gadgets
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between shadow-sm">
                      <Plane className="w-5 h-5 text-orange-600" />
                      <div>
                        <div className="font-bold text-xs text-slate-900">Fast Air & Sea Cargo</div>
                        <p className="text-[11px] text-slate-500 mt-0.5">Reliable transit to BD</p>
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between shadow-sm">
                      <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      <div>
                        <div className="font-bold text-xs text-slate-900">Warehouse QC Check</div>
                        <p className="text-[11px] text-slate-500 mt-0.5">Verified before dispatch</p>
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between shadow-sm">
                      <PackageCheck className="w-5 h-5 text-sky-600" />
                      <div>
                        <div className="font-bold text-xs text-slate-900">Flexible MOQ Orders</div>
                        <p className="text-[11px] text-slate-500 mt-0.5">Small & bulk sourcing</p>
                      </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between shadow-sm">
                      <Truck className="w-5 h-5 text-indigo-600" />
                      <div>
                        <div className="font-bold text-xs text-slate-900">Nationwide Delivery</div>
                        <p className="text-[11px] text-slate-500 mt-0.5">Courier across 64 districts</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Product Catalog Grid (SkyBuy Card Style: Price, Rating, Sold, Repurchase) */}
              <section className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      {selectedCategory === 'All' ? 'Trending Wholesale Products' : selectedCategory}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {displayedProducts.length} products available • Transparent BDT pricing with shipping calculator at checkout
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {displayedProducts.map((product) => {
                    const pricing = calculateProductPricing(product.baseCnyPrice, 1);
                    return (
                      <div
                        key={product.offerId}
                        onClick={() => openProductModal(product)}
                        className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:border-orange-300 transition flex flex-col justify-between group cursor-pointer"
                      >
                        <div>
                          <div className="relative h-48 bg-slate-100 overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                            />
                            <span className="absolute top-2.5 left-2.5 bg-slate-900/85 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                              {product.supplierBadge}
                            </span>
                            <span className="absolute bottom-2.5 right-2.5 bg-white/95 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm">
                              MOQ: {product.moq}
                            </span>
                          </div>

                          <div className="p-3.5">
                            <div className="flex items-baseline justify-between gap-2 mb-1.5">
                              <span className="text-lg font-extrabold text-orange-600">
                                ৳{pricing.unitBdtWithMargin.toLocaleString()}
                              </span>
                              <span className="text-[11px] font-semibold text-slate-500">
                                {product.unitWeightKg} kg
                              </span>
                            </div>

                            <h3 className="font-semibold text-slate-900 text-xs leading-relaxed line-clamp-2 mb-2.5">
                              {product.title}
                            </h3>

                            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                              <span className="font-semibold text-slate-700">{product.soldCount} SOLD</span>
                              <span className="text-emerald-700 font-semibold">
                                {product.repurchaseRate} Repurchase
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="px-3.5 pb-3.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openProductModal(product);
                            }}
                            className="w-full py-2 rounded-xl bg-slate-900 group-hover:bg-orange-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
                          >
                            <span>Select & Order</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {/* TAB B: LIVE 11-STAGE END-TO-END ORDER TRACKING */}
          {storeTab === 'TRACKING' && (
            <section className="max-w-5xl mx-auto px-4 py-10">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6">
                <h2 className="text-xl font-extrabold text-slate-900 mb-1">
                  Live End-to-End Shipment Tracking (China to Bangladesh)
                </h2>
                <p className="text-xs text-slate-500 mb-4">
                  Track every operational step from factory purchase & Guangzhou warehouse QC to Cargo flight/ship and Bangladesh courier delivery.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={trackOrderIdInput}
                    onChange={(e) => setTrackOrderIdInput(e.target.value)}
                    placeholder="Enter Order ID (e.g., SB-2026-8841)"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono uppercase focus:outline-none focus:border-orange-500"
                  />
                  <div className="flex flex-wrap gap-2">
                    {orders.map((o) => (
                      <button
                        key={o.orderId}
                        onClick={() => setTrackOrderIdInput(o.orderId)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
                          trackedOrder?.orderId === o.orderId
                            ? 'bg-orange-600 text-white border-orange-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {o.orderId}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {trackedOrder && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm h-fit space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <span className="text-[11px] text-slate-400 block">ORDER ID</span>
                        <span className="font-mono font-extrabold text-lg text-slate-900">
                          {trackedOrder.orderId}
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          trackedOrder.paymentVerified
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {trackedOrder.paymentVerified ? 'Payment Verified' : 'Payment Pending'}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Customer:</span>
                        <span className="font-bold">{trackedOrder.customerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Cargo Mode:</span>
                        <span className="font-bold flex items-center gap-1">
                          {trackedOrder.shippingMethod === 'AIR' ? (
                            <Plane className="w-3.5 h-3.5 text-sky-600" />
                          ) : (
                            <Ship className="w-3.5 h-3.5 text-indigo-600" />
                          )}
                          {trackedOrder.shippingMethod} Cargo (৳{trackedOrder.shippingRatePerKg}/kg)
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">China Measured Weight:</span>
                        <span className="font-bold text-orange-600">
                          {trackedOrder.actualMeasuredWeightKg} kg
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Product Subtotal:</span>
                        <span className="font-bold">৳{trackedOrder.productSubtotalBdt.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Shipping Charge:</span>
                        <span className="font-bold">৳{trackedOrder.shippingChargeBdt.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2 text-sm font-extrabold">
                        <span>Total Payable:</span>
                        <span>৳{trackedOrder.totalOrderBdt.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-emerald-700 font-semibold">
                        <span>Paid ({trackedOrder.paymentMethod}):</span>
                        <span>৳{trackedOrder.paidAmountBdt.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-rose-600 font-bold">
                        <span>Due on BD Delivery:</span>
                        <span>৳{trackedOrder.dueAmountBdt.toLocaleString()}</span>
                      </div>
                    </div>

                    {trackedOrder.qcNotes && (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs">
                        <span className="font-bold text-emerald-900 block mb-1">
                          Guangzhou Warehouse QC Report:
                        </span>
                        <p className="text-emerald-800">{trackedOrder.qcNotes}</p>
                      </div>
                    )}

                    {trackedOrder.courierTrackingNo && (
                      <div className="bg-slate-900 text-white rounded-xl p-3 text-xs">
                        <span className="text-slate-400 block">Bangladesh Local Courier:</span>
                        <span className="font-bold text-sm">
                          {trackedOrder.courierPartner} — {trackedOrder.courierTrackingNo}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="font-extrabold text-base text-slate-900 mb-5 flex items-center justify-between">
                      <span>11-Stage Live Operational Timeline</span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-orange-100 text-orange-700">
                        Stage {trackedOrder.currentStage} of 11
                      </span>
                    </h3>

                    <div className="relative pl-6 border-l-2 border-slate-200 space-y-6">
                      {TRACKING_STAGES.map((stage) => {
                        const isCompleted = stage.id <= trackedOrder.currentStage;
                        const isCurrent = stage.id === trackedOrder.currentStage;
                        const logText = trackedOrder.stageLogs?.[stage.id];

                        return (
                          <div key={stage.id} className="relative">
                            <span
                              className={`absolute -left-[33px] top-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                isCurrent
                                  ? 'bg-orange-500 border-orange-600 ring-4 ring-orange-100'
                                  : isCompleted
                                  ? 'bg-emerald-500 border-emerald-600'
                                  : 'bg-white border-slate-300'
                              }`}
                            />
                            <div
                              className={`p-3 rounded-xl border ${
                                isCurrent
                                  ? 'bg-orange-50/70 border-orange-300'
                                  : isCompleted
                                  ? 'bg-slate-50 border-slate-200'
                                  : 'bg-white border-slate-100 opacity-55'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1">
                                <h4 className="font-bold text-sm text-slate-900">
                                  {stage.id}. {stage.title}
                                </h4>
                                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                                  {stage.location}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5">{stage.bn}</p>
                              {logText && (
                                <p className="text-xs text-slate-700 font-medium mt-2 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                                  {logText}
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
            </section>
          )}

          {/* TAB C: OFFICES & CONTACT INFORMATION */}
          {storeTab === 'CONTACT' && (
            <section className="max-w-5xl mx-auto px-4 py-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    Bangladesh Head Office & Warehouse
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900 mt-3 mb-4">
                    Dhaka Operations & Customer Care
                  </h2>
                  <div className="space-y-3 text-sm text-slate-700">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>Address:</strong> {settings.address}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Hotlines / WhatsApp:</strong> {settings.bdPhones.join(', ')}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <CreditCard className="w-5 h-5 text-sky-600 shrink-0" />
                      <span>
                        <strong>bKash / Nagad Payment Numbers:</strong> {settings.paymentAccounts.bkash.number} /{' '}
                        {settings.paymentAccounts.nagad.number}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm">
                  <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-bold">
                    China Sourcing & Consolidation Hub
                  </span>
                  <h2 className="text-xl font-extrabold mt-3 mb-4">
                    Guangzhou Warehouse & Quality Control
                  </h2>
                  <div className="space-y-3 text-sm text-slate-300">
                    <p className="flex items-center gap-2.5">
                      <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>
                        <strong className="text-white">China WeChat / Direct Call:</strong>{' '}
                        {settings.chinaWechat}
                      </span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Box className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Warehouse Services:</strong> Parcel Receiving, Physical QC Photo Inspection, Exact Weight Measuring, Repackaging & Air/Sea Cargo Dispatch.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW 2: COMPLETE SKYBUY ADMIN PANEL & OPERATIONS BACKEND             */}
      {/* ==================================================================== */}
      {mode === 'ADMIN' && !isAdminAuthenticated && (
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-orange-400" />
              </div>
              <button
                type="button"
                onClick={() => setMode('STORE')}
                className="text-xs font-bold text-slate-500 hover:text-slate-900"
              >
                Back to Storefront
              </button>
            </div>

            <h2 className="text-xl font-extrabold text-slate-900">Admin Panel Login</h2>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              Enter your Admin PIN / Password to access orders, 1688 API settings, and profit margin controls.
            </p>

            <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Admin PIN / Password
                </label>
                <input
                  type="password"
                  required
                  value={adminPinInput}
                  onChange={(e) => {
                    setAdminPinInput(e.target.value);
                    if (adminLoginError) setAdminLoginError('');
                  }}
                  placeholder="Enter admin PIN (default: 1234)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:outline-none focus:border-orange-500"
                />
                {adminLoginError && (
                  <p className="text-xs text-rose-600 font-semibold mt-1.5">{adminLoginError}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-orange-600 text-white font-bold text-sm transition"
              >
                Unlock Admin Panel
              </button>
            </form>
          </div>
        </main>
      )}

      {mode === 'ADMIN' && isAdminAuthenticated && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAdminTab('ORDERS')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  adminTab === 'ORDERS'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                Orders & Logistics
              </button>
              <button
                type="button"
                onClick={() => setAdminTab('SETTINGS')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  adminTab === 'SETTINGS'
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                API, Margin & Settings
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMode('STORE')}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                Back to Storefront
              </button>
              <button
                type="button"
                onClick={handleAdminLogout}
                className="px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-100"
              >
                Logout
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">Total Gross Order Value</span>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                ৳{adminStats.totalRevenue.toLocaleString()}
              </div>
              <span className="text-[11px] text-slate-400">Across {orders.length} customer orders</span>
            </div>

            <div className="bg-white rounded-2xl border border-emerald-200 p-4 shadow-sm">
              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Net Sourcing Profit ({settings.profitMarginPercent}% Margin)
              </span>
              <div className="text-2xl font-extrabold text-emerald-600 mt-1">
                ৳{adminStats.totalProfit.toLocaleString()}
              </div>
              <span className="text-[11px] text-emerald-700">Auto-calculated on base cost</span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">Shipments in Logistics Pipeline</span>
              <div className="text-2xl font-extrabold text-orange-600 mt-1">
                {adminStats.inTransitCount} Active
              </div>
              <span className="text-[11px] text-slate-400">China Hub to BD Courier</span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">Pending Payment Verifications</span>
              <div className="text-2xl font-extrabold text-amber-600 mt-1">
                {adminStats.pendingPayments} Orders
              </div>
              <span className="text-[11px] text-slate-400">bKash / Nagad / Bank TrxID check</span>
            </div>
          </div>

          {adminTab === 'ORDERS' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm h-fit">
                <h2 className="font-extrabold text-base text-slate-900 mb-3">
                  Customer Orders Queue ({orders.length})
                </h2>
                <div className="space-y-3">
                  {orders.map((ord) => (
                    <div
                      key={ord.orderId}
                      onClick={() => setAdminSelectedOrderId(ord.orderId)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition ${
                        adminActiveOrder?.orderId === ord.orderId
                          ? 'border-orange-500 bg-orange-50/50 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono font-extrabold text-sm text-slate-900">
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
                      <p className="text-xs font-semibold text-slate-700">
                        {ord.customerName} ({ord.customerPhone})
                      </p>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-100">
                        <span>
                          Total: <strong>৳{ord.totalOrderBdt.toLocaleString()}</strong> (Profit: +৳{ord.profitBdt})
                        </span>
                        <span className="font-bold text-orange-600">Stage {ord.currentStage}/11</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {adminActiveOrder && (
                <div className="lg:col-span-7 space-y-6">
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div>
                        <span className="text-xs text-slate-400">MANAGING ORDER</span>
                        <h3 className="text-xl font-extrabold text-slate-900">
                          {adminActiveOrder.orderId} — {adminActiveOrder.customerName}
                        </h3>
                      </div>

                      {!adminActiveOrder.paymentVerified ? (
                        <button
                          onClick={() => handleVerifyPayment(adminActiveOrder.orderId)}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Verify {adminActiveOrder.paymentMethod} Payment
                        </button>
                      ) : (
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4" />
                          Payment Verified ({adminActiveOrder.transactionId})
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl text-xs">
                      <div>
                        <span className="text-slate-400 block">Method & TrxID</span>
                        <strong className="text-slate-800">
                          {adminActiveOrder.paymentMethod}: {adminActiveOrder.transactionId}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Advance Paid</span>
                        <strong className="text-emerald-700">
                          ৳{adminActiveOrder.paidAmountBdt.toLocaleString()}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Due on Delivery</span>
                        <strong className="text-rose-600">
                          ৳{adminActiveOrder.dueAmountBdt.toLocaleString()}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Net Profit</span>
                        <strong className="text-indigo-700">
                          +৳{adminActiveOrder.profitBdt.toLocaleString()}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <ChinaWarehouseForm
                    order={adminActiveOrder}
                    onSave={handleUpdateChinaWeightAndDetails}
                  />

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                    <h4 className="font-extrabold text-sm text-slate-900 mb-1">
                      11-Stage End-to-End Logistics Controller
                    </h4>
                    <p className="text-xs text-slate-500 mb-4">
                      Click any stage below to update live customer tracking immediately.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {TRACKING_STAGES.map((st) => {
                        const isDone = st.id <= adminActiveOrder.currentStage;
                        const isActive = st.id === adminActiveOrder.currentStage;
                        return (
                          <button
                            key={st.id}
                            onClick={() => handleUpdateOrderStage(adminActiveOrder.orderId, st.id)}
                            className={`p-3 rounded-xl border text-left transition flex items-start justify-between gap-2 ${
                              isActive
                                ? 'bg-orange-600 text-white border-orange-600 shadow'
                                : isDone
                                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-orange-400'
                            }`}
                          >
                            <div>
                              <div className="text-xs font-extrabold">
                                {st.id}. {st.title}
                              </div>
                              <div
                                className={`text-[11px] mt-0.5 ${
                                  isActive ? 'text-orange-100' : 'text-slate-500'
                                }`}
                              >
                                {st.location}
                              </div>
                            </div>
                            {isDone && <Check className="w-4 h-4 shrink-0 mt-0.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {adminTab === 'SETTINGS' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border-2 border-orange-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900">
                      Sourcing API Key, Margin & Cloud Sync
                    </h3>
                    <p className="text-xs text-slate-500">
                      Connect your Apify or TMAPI key here to fetch live products
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-orange-100 text-orange-700">
                    {settings.apiToken ? 'API Key Added' : 'No Key Yet'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Automatic Profit Margin (%)
                    </label>
                    <input
                      type="number"
                      value={settings.profitMarginPercent}
                      onChange={(e) =>
                        setSettings({ ...settings, profitMarginPercent: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      1 CNY to BDT Exchange Rate
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={settings.cnyToBdtRate}
                      onChange={(e) =>
                        setSettings({ ...settings, cnyToBdtRate: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Air Cargo Rate (BDT / kg)
                    </label>
                    <input
                      type="number"
                      value={settings.airShippingRatePerKg}
                      onChange={(e) =>
                        setSettings({ ...settings, airShippingRatePerKg: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Sea Cargo Rate (BDT / kg)
                    </label>
                    <input
                      type="number"
                      value={settings.seaShippingRatePerKg}
                      onChange={(e) =>
                        setSettings({ ...settings, seaShippingRatePerKg: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Admin Panel Login PIN / Password
                  </label>
                  <input
                    type="text"
                    value={settings.adminPin}
                    onChange={(e) => setSettings({ ...settings, adminPin: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    1688 Data Provider
                  </label>
                  <select
                    value={settings.apiProvider}
                    onChange={(e) => setSettings({ ...settings, apiProvider: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                  >
                    <option value="Apify">Apify (1688 Scraper API)</option>
                    <option value="TMAPI">TMAPI (1688 Real-Time API)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1">
                    1688 API Key / Token (Apify / TMAPI)
                  </label>
                  <input
                    type="text"
                    placeholder="Paste your 1688 Apify or TMAPI key here..."
                    value={settings.apiToken}
                    onChange={(e) => setSettings({ ...settings, apiToken: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-orange-300 bg-orange-50/40 text-xs font-mono"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Saves automatically in browser & syncs to cloud when you click Save below.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Firebase Realtime Database URL
                  </label>
                  <input
                    type="text"
                    value={settings.cloudDbUrl}
                    onChange={(e) => setSettings({ ...settings, cloudDbUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-extrabold text-lg text-slate-900 border-b pb-3">
                  bKash, Nagad, Bank & Office Contacts
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-pink-600 mb-1">
                      bKash Account Number
                    </label>
                    <input
                      type="text"
                      value={settings.paymentAccounts.bkash.number}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          paymentAccounts: {
                            ...settings.paymentAccounts,
                            bkash: { ...settings.paymentAccounts.bkash, number: e.target.value }
                          }
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-orange-600 mb-1">
                      Nagad Account Number
                    </label>
                    <input
                      type="text"
                      value={settings.paymentAccounts.nagad.number}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          paymentAccounts: {
                            ...settings.paymentAccounts,
                            nagad: { ...settings.paymentAccounts.nagad, number: e.target.value }
                          }
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Bank Transfer Account Details
                  </label>
                  <input
                    type="text"
                    value={`${settings.paymentAccounts.bank.bankName} | A/C: ${settings.paymentAccounts.bank.accountNumber}`}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        paymentAccounts: {
                          ...settings.paymentAccounts,
                          bank: { ...settings.paymentAccounts.bank, accountNumber: e.target.value }
                        }
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Bangladesh Office Address
                  </label>
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    China Warehouse WeChat / Contact
                  </label>
                  <input
                    type="text"
                    value={settings.chinaWechat}
                    onChange={(e) => setSettings({ ...settings, chinaWechat: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <button
                  onClick={() => {
                    pushToFirebaseCloud(settings, orders);
                    showToast('All Backend Settings & Cloud Sync Saved!');
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-sm transition"
                >
                  Save Backend Configuration & Sync Cloud
                </button>
              </div>

              {/* Dedicated Admin Password / PIN Change Card */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 mb-4">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">
                      Change Admin Panel Password / PIN
                    </h3>
                    <p className="text-xs text-slate-500">
                      Update your admin login password/PIN anytime. Default PIN is currently <span className="font-mono font-bold">{settings.adminPin || '1234'}</span>.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleChangeAdminPassword} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Current PIN / Password
                    </label>
                    <input
                      type="password"
                      required
                      value={adminPasswordForm.currentPin}
                      onChange={(e) =>
                        setAdminPasswordForm({ ...adminPasswordForm, currentPin: e.target.value })
                      }
                      placeholder="Current PIN"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      New PIN / Password
                    </label>
                    <input
                      type="password"
                      required
                      value={adminPasswordForm.newPin}
                      onChange={(e) =>
                        setAdminPasswordForm({ ...adminPasswordForm, newPin: e.target.value })
                      }
                      placeholder="New PIN (min 4 chars)"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Confirm New PIN
                    </label>
                    <input
                      type="password"
                      required
                      value={adminPasswordForm.confirmPin}
                      onChange={(e) =>
                        setAdminPasswordForm({ ...adminPasswordForm, confirmPin: e.target.value })
                      }
                      placeholder="Confirm New PIN"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    className="py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition"
                  >
                    Update Admin Password
                  </button>
                </form>

                {adminPasswordFeedback.text && (
                  <p
                    className={`text-xs font-bold mt-3 ${
                      adminPasswordFeedback.type === 'success' ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {adminPasswordFeedback.text}
                  </p>
                )}
              </div>
            </div>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* CUSTOMER ACCOUNT LOGIN & REGISTRATION MODAL (MOBILE + PASSWORD)      */}
      {/* ==================================================================== */}
      {customerAuthModalMode && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {customerAuthModalMode === 'REGISTER'
                    ? 'Create Customer Account'
                    : 'Customer Account Login'}
                </h3>
                <p className="text-xs text-slate-500">
                  Use your mobile number & password to purchase products.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCustomerAuthModalMode(null);
                  setCustomerAuthError('');
                }}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl mb-4 text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setCustomerAuthModalMode('LOGIN');
                  setCustomerAuthError('');
                }}
                className={`py-2 rounded-lg transition ${
                  customerAuthModalMode === 'LOGIN'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setCustomerAuthModalMode('REGISTER');
                  setCustomerAuthError('');
                }}
                className={`py-2 rounded-lg transition ${
                  customerAuthModalMode === 'REGISTER'
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                Create New Account
              </button>
            </div>

            <form onSubmit={handleCustomerAuthSubmit} className="space-y-3">
              {customerAuthModalMode === 'REGISTER' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerAuthForm.name}
                    onChange={(e) =>
                      setCustomerAuthForm({ ...customerAuthForm, name: e.target.value })
                    }
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={customerAuthForm.phone}
                  onChange={(e) =>
                    setCustomerAuthForm({ ...customerAuthForm, phone: e.target.value })
                  }
                  placeholder="017XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {customerAuthModalMode === 'REGISTER' ? 'Create New Password' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  value={customerAuthForm.password}
                  onChange={(e) =>
                    setCustomerAuthForm({ ...customerAuthForm, password: e.target.value })
                  }
                  placeholder={
                    customerAuthModalMode === 'REGISTER'
                      ? 'Set a password (min 4 chars)'
                      : 'Enter your password'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                />
              </div>

              {customerAuthModalMode === 'REGISTER' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      required
                      value={customerAuthForm.confirmPassword}
                      onChange={(e) =>
                        setCustomerAuthForm({ ...customerAuthForm, confirmPassword: e.target.value })
                      }
                      placeholder="Re-enter new password"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Default Delivery Address (Optional)
                    </label>
                    <input
                      type="text"
                      value={customerAuthForm.defaultAddress}
                      onChange={(e) =>
                        setCustomerAuthForm({ ...customerAuthForm, defaultAddress: e.target.value })
                      }
                      placeholder="House, Road, Area, District"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </>
              )}

              {customerAuthError && (
                <p className="text-xs text-rose-600 font-bold">{customerAuthError}</p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-orange-600 text-white font-bold text-xs transition"
              >
                {customerAuthModalMode === 'REGISTER'
                  ? 'Create Account & Continue'
                  : 'Login to Account'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* PRODUCT VARIANT & QUANTITY MODAL                                     */}
      {/* ==================================================================== */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <span className="text-xs font-bold text-orange-600 uppercase">
                Wholesale Sourcing • {activeProduct.offerId}
              </span>
              <button
                onClick={() => setActiveProduct(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5 max-h-[80vh] overflow-y-auto">
              <div>
                <img
                  src={activeProduct.image}
                  alt={activeProduct.title}
                  className="w-full h-56 object-cover rounded-xl border"
                />
                <div className="mt-3 bg-slate-50 p-3 rounded-xl text-xs space-y-1">
                  <div className="font-bold text-slate-800">Supplier: {activeProduct.supplierName}</div>
                  <div className="text-slate-500">Unit Weight: {activeProduct.unitWeightKg} kg</div>
                  <div className="text-emerald-700 font-semibold">
                    Includes +{settings.profitMarginPercent}% Sourcing & QC Margin
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-base text-slate-900 leading-snug">
                  {activeProduct.title}
                </h3>

                <div>
                  <span className="text-xs font-bold text-slate-600 block mb-1.5">
                    Wholesale Price Tiers (BDT):
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {activeProduct.tiers.map((tier, idx) => {
                      const tierPricing = calculateProductPricing(tier.cny, 1);
                      return (
                        <div
                          key={idx}
                          className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-center"
                        >
                          <div className="text-sm font-extrabold text-orange-600">
                            ৳{tierPricing.unitBdtWithMargin}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {tier.min}–{tier.max === 9999 ? '∞' : tier.max} pcs
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-600 block mb-1.5">
                    Select Color / Size Variant:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.variants.map((v) => (
                      <button
                        key={v}
                        onClick={() => setSelectedVariant(v)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                          selectedVariant === v
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-600 block mb-1.5">
                    Quantity (Minimum {activeProduct.moq} pcs):
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedQty(Math.max(activeProduct.moq, selectedQty - 1))}
                      className="p-2 rounded-lg border border-slate-300 hover:bg-slate-100"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-extrabold text-base w-12 text-center">{selectedQty}</span>
                    <button
                      onClick={() => setSelectedQty(selectedQty + 1)}
                      className="p-2 rounded-lg border border-slate-300 hover:bg-slate-100"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <div className="flex justify-between text-sm font-bold mb-3">
                    <span>Subtotal ({selectedQty} pcs):</span>
                    <span className="text-orange-600 text-lg">
                      ৳
                      {calculateProductPricing(
                        getTieredCnyPrice(activeProduct, selectedQty),
                        selectedQty
                      ).totalWithMarginBdt.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-lg transition"
                  >
                    Add to Cart & Checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* SLIDE-OVER CART & BKASH / NAGAD / BANK CHECKOUT DRAWER               */}
      {/* ==================================================================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-lg h-full flex flex-col shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-slate-900 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-orange-600" />
                Sourcing Cart & Checkout
              </h3>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-slate-400">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="font-semibold">Your sourcing cart is empty.</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.cartItemId}
                        className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-14 h-14 rounded-lg object-cover border"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-slate-900 truncate">{item.title}</h4>
                          <p className="text-[11px] text-slate-500">
                            Variant: {item.variant} • {item.qty} pcs × ৳{item.unitBdtWithMargin}
                          </p>
                          <p className="text-xs font-extrabold text-orange-600 mt-0.5">
                            ৳{(item.qty * item.unitBdtWithMargin).toLocaleString()}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            setCart((prev) => prev.filter((c) => c.cartItemId !== item.cartItemId))
                          }
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div>
                    <span className="text-xs font-bold text-slate-700 block mb-2">
                      Select China-to-BD Shipping Method:
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setShippingMethod('AIR')}
                        className={`p-3 rounded-xl border text-left transition ${
                          shippingMethod === 'AIR'
                            ? 'border-sky-600 bg-sky-50'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-bold text-xs text-sky-900">
                          <Plane className="w-4 h-4 text-sky-600" />
                          Air Cargo (7–10 Days)
                        </div>
                        <div className="text-xs font-extrabold text-slate-800 mt-1">
                          ৳{settings.airShippingRatePerKg} / kg
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShippingMethod('SEA')}
                        className={`p-3 rounded-xl border text-left transition ${
                          shippingMethod === 'SEA'
                            ? 'border-indigo-600 bg-indigo-50'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-bold text-xs text-indigo-900">
                          <Ship className="w-4 h-4 text-indigo-600" />
                          Sea Cargo (25–35 Days)
                        </div>
                        <div className="text-xs font-extrabold text-slate-800 mt-1">
                          ৳{settings.seaShippingRatePerKg} / kg
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Product Subtotal (+{settings.profitMarginPercent}% Included):</span>
                      <span className="font-bold">৳{cartSummary.productSubtotalBdt.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">
                        Est. Shipping ({cartSummary.totalWeightKg} kg × ৳{cartSummary.ratePerKg}):
                      </span>
                      <span className="font-bold">৳{cartSummary.estimatedShippingBdt.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm font-extrabold border-t border-slate-700 pt-2">
                      <span>Estimated Grand Total:</span>
                      <span className="text-orange-400">
                        ৳{cartSummary.grandTotalBdt.toLocaleString()}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setPaymentOption('ADVANCE_70')}
                        className={`py-2 px-2 rounded-lg text-[11px] font-bold border ${
                          paymentOption === 'ADVANCE_70'
                            ? 'bg-emerald-600 border-emerald-500 text-white'
                            : 'bg-slate-800 border-slate-700 text-slate-300'
                        }`}
                      >
                        70% Advance (৳{Math.round(cartSummary.productSubtotalBdt * 0.7).toLocaleString()})
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentOption('FULL_100')}
                        className={`py-2 px-2 rounded-lg text-[11px] font-bold border ${
                          paymentOption === 'FULL_100'
                            ? 'bg-emerald-600 border-emerald-500 text-white'
                            : 'bg-slate-800 border-slate-700 text-slate-300'
                        }`}
                      >
                        100% Full Pay (৳{cartSummary.grandTotalBdt.toLocaleString()})
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handlePlaceOrder} className="space-y-3">
                    <span className="text-xs font-bold text-slate-800 block">
                      Select Payment Gateway (Pay ৳{cartSummary.payableNowBdt.toLocaleString()} Now):
                    </span>

                    <div className="grid grid-cols-3 gap-2">
                      {['bKash', 'Nagad', 'Bank'].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setPaymentMethod(m)}
                          className={`py-2.5 rounded-xl border text-xs font-extrabold transition ${
                            paymentMethod === m
                              ? 'border-orange-600 bg-orange-50 text-orange-700'
                              : 'border-slate-200 text-slate-600'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      {paymentMethod === 'bKash' && (
                        <p>
                          Send Money / Payment to <strong>bKash: {settings.paymentAccounts.bkash.number}</strong> ({settings.paymentAccounts.bkash.type}) and enter the Transaction ID below.
                        </p>
                      )}
                      {paymentMethod === 'Nagad' && (
                        <p>
                          Send Money to <strong>Nagad: {settings.paymentAccounts.nagad.number}</strong> ({settings.paymentAccounts.nagad.type}) and enter the Transaction ID below.
                        </p>
                      )}
                      {paymentMethod === 'Bank' && (
                        <p>
                          Transfer to <strong>{settings.paymentAccounts.bank.bankName}</strong> • A/C:{' '}
                          <strong>{settings.paymentAccounts.bank.accountNumber}</strong> ({settings.paymentAccounts.bank.accountName}) and enter Reference/TrxID below.
                        </p>
                      )}
                    </div>

                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={customerForm.name}
                      onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Bangladesh Mobile Number (e.g., 017XXXXXXXX)"
                      value={customerForm.phone}
                      onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Full Delivery Address in Bangladesh"
                      value={customerForm.address}
                      onChange={(e) => setCustomerForm({ ...customerForm, address: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      required
                      placeholder={`${paymentMethod} Transaction ID / Reference No.`}
                      value={customerForm.transactionId}
                      onChange={(e) =>
                        setCustomerForm({ ...customerForm, transactionId: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-orange-300 bg-orange-50/30 text-xs font-mono font-bold uppercase"
                    />

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg transition"
                    >
                      {currentCustomer
                        ? `Confirm Order (Pay ৳${cartSummary.payableNowBdt.toLocaleString()})`
                        : 'Login / Create Account to Buy'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* ORDER SUCCESS CONFIRMATION MODAL                                     */}
      {/* ==================================================================== */}
      {orderSuccessModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 text-center shadow-2xl">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">Order Placed Successfully!</h3>
            <p className="text-xs text-slate-500 mt-1">
              Your order has been forwarded to our Guangzhou Sourcing Team & Dhaka Accounts.
            </p>
            <div className="my-4 p-3.5 rounded-xl bg-slate-100 font-mono font-extrabold text-lg text-orange-600">
              {orderSuccessModal.orderId}
            </div>
            <div className="flex gap-2.5">
              <button
                onClick={() => {
                  setOrderSuccessModal(null);
                  setStoreTab('TRACKING');
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                Track Live Status
              </button>
              <button
                onClick={() => {
                  setOrderSuccessModal(null);
                  setMode('ADMIN');
                  setAdminTab('ORDERS');
                }}
                className="flex-1 py-2.5 rounded-xl bg-orange-600 text-white text-xs font-bold"
              >
                Manage in Admin Panel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* GLOBAL FOOTER WITH EXACT CONTACT INFORMATION                         */}
      {/* ==================================================================== */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          <div>
            <div className="text-white font-extrabold text-lg mb-2">{settings.brandName}</div>
            <p className="leading-relaxed">
              End-to-end China wholesale sourcing, Guangzhou warehouse quality inspection, air & sea freight cargo, and doorstep courier delivery across Bangladesh.
            </p>
          </div>
          <div>
            <div className="text-white font-bold text-sm mb-2">Bangladesh Office & Support</div>
            <p className="mb-1.5">Address: {settings.address}</p>
            <p className="mb-1.5">Phone / WhatsApp: {settings.bdPhones.join(', ')}</p>
            <p>Payment Gateways: bKash, Nagad & Local Bank Transfer</p>
          </div>
          <div>
            <div className="text-white font-bold text-sm mb-2">China Sourcing & Warehouse Hub</div>
            <p className="mb-1.5 text-amber-300 font-semibold">
              China WeChat / Hotline: {settings.chinaWechat}
            </p>
            <p>Guangzhou Consolidation • QC • Weight Scale • Air/Sea Cargo</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// HELPER COMPONENT: CHINA WAREHOUSE WEIGHT, QC & COURIER FORM IN ADMIN PANEL
// ============================================================================
function ChinaWarehouseForm({ order, onSave }) {
  const [weight, setWeight] = useState(order.actualMeasuredWeightKg);
  const [qcNotes, setQcNotes] = useState(order.qcNotes || '');
  const [courierPartner, setCourierPartner] = useState(order.courierPartner || 'Pathao Courier');
  const [trackingNo, setTrackingNo] = useState(order.courierTrackingNo || '');

  useEffect(() => {
    setWeight(order.actualMeasuredWeightKg);
    setQcNotes(order.qcNotes || '');
    setCourierPartner(order.courierPartner || 'Pathao Courier');
    setTrackingNo(order.courierTrackingNo || '');
  }, [order]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <h4 className="font-extrabold text-sm text-slate-900 mb-3 flex items-center gap-2">
        <Scale className="w-4 h-4 text-orange-600" />
        China Warehouse Weight Measuring, QC & Local Courier Dispatch
      </h4>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
        <div>
          <label className="block text-[11px] font-bold text-slate-600 mb-1">
            Actual Measured Weight (kg)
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
            BD Local Courier Partner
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
            BD Courier Tracking / CN No.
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

      <div className="mb-3">
        <label className="block text-[11px] font-bold text-slate-600 mb-1">
          Guangzhou Warehouse QC & Packaging Notes
        </label>
        <input
          type="text"
          placeholder="e.g., Checked 5 units, color & quality OK, packed in waterproof carton..."
          value={qcNotes}
          onChange={(e) => setQcNotes(e.target.value)}
          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
        />
      </div>

      <button
        type="button"
        onClick={() => onSave(order.orderId, weight, qcNotes, courierPartner, trackingNo)}
        className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-xs font-bold transition"
      >
        Update Weight & Recalculate Shipping Fee
      </button>
    </div>
  );
}
