export const translations = {
  en: {
    // Common
    back: 'Back',
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    
    // Home
    appName: 'FORDO',
    tagline: 'Fast, Reliable & Local Delivery in Joypurhat',
    placeOrder: 'Place an Order',
    riderLogin: 'Rider Login',
    adminLogin: 'Admin Login',
    trackOrder: 'Track Order',
    contactUs: 'Contact Us',
    
    // Order Form
    orderType: 'Order Type',
    delivery: 'Pickup & Delivery',
    foodDelivery: 'Food Delivery',
    customerDetails: 'Customer Details',
    yourName: 'Your Name',
    phoneNumber: 'Phone Number',
    pickupLocation: 'Pickup Location',
    deliveryLocation: 'Delivery Location',
    itemsToPickup: 'What items should the rider pick up?',
    scheduleTime: 'Schedule Pickup Time',
    instructions: 'Special Instructions',
    placeOrderBtn: 'Place Order',
    
    // Rider Dashboard
    riderDashboard: 'Rider Dashboard',
    newOrders: 'New Orders',
    myOrders: 'My Orders',
    acceptOrder: 'Accept Order',
    rejectOrder: 'Reject',
    markPickedUp: 'Mark as Picked Up',
    markDelivered: 'Mark as Delivered',
    
    // Admin
    adminPanel: 'Admin Panel',
    menuItems: 'Menu Items',
    riders: 'Riders',
    allOrders: 'All Orders',
    analytics: 'Analytics',
    settings: 'Settings',
    
    // Status
    pending: 'Pending',
    accepted: 'Accepted',
    pickedUp: 'Picked Up',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  },
  bn: {
    // Common
    back: 'ফিরে যান',
    submit: 'জমা দিন',
    cancel: 'বাতিল',
    save: 'সংরক্ষণ',
    delete: 'মুছুন',
    edit: 'সম্পাদনা',
    loading: 'লোড হচ্ছে...',
    error: 'ত্রুটি',
    success: 'সফল',
    
    // Home
    appName: 'ফর্দ',
    tagline: 'দ্রুত, নির্ভরযোগ্য এবং স্থানীয় ডেলিভারি জয়পুরহাটে',
    placeOrder: 'অর্ডার করুন',
    riderLogin: 'রাইডার লগইন',
    adminLogin: 'অ্যাডমিন লগইন',
    trackOrder: 'অর্ডার ট্র্যাক করুন',
    contactUs: 'যোগাযোগ করুন',
    
    // Order Form
    orderType: 'অর্ডারের ধরন',
    delivery: 'পিকআপ ও ডেলিভারি',
    foodDelivery: 'খাবার ডেলিভারি',
    customerDetails: 'গ্রাহকের তথ্য',
    yourName: 'আপনার নাম',
    phoneNumber: 'ফোন নম্বর',
    pickupLocation: 'পিকআপ লোকেশন',
    deliveryLocation: 'ডেলিভারি লোকেশন',
    itemsToPickup: 'রাইডার কী কী জিনিস পিকআপ করবে?',
    scheduleTime: 'পিকআপের সময় নির্ধারণ করুন',
    instructions: 'বিশেষ নির্দেশনা',
    placeOrderBtn: 'অর্ডার করুন',
    
    // Rider Dashboard
    riderDashboard: 'রাইডার ড্যাশবোর্ড',
    newOrders: 'নতুন অর্ডার',
    myOrders: 'আমার অর্ডার',
    acceptOrder: 'অর্ডার গ্রহণ করুন',
    rejectOrder: 'প্রত্যাখ্যান',
    markPickedUp: 'পিকআপ সম্পন্ন',
    markDelivered: 'ডেলিভার সম্পন্ন',
    
    // Admin
    adminPanel: 'অ্যাডমিন প্যানেল',
    menuItems: 'মেনু আইটেম',
    riders: 'রাইডার',
    allOrders: 'সকল অর্ডার',
    analytics: 'বিশ্লেষণ',
    settings: 'সেটিংস',
    
    // Status
    pending: 'অপেক্ষমাণ',
    accepted: 'গৃহীত',
    pickedUp: 'পিকআপ হয়েছে',
    delivered: 'ডেলিভার হয়েছে',
    cancelled: 'বাতিল',
  },
};

export type Language = 'en' | 'bn';

export const getTranslation = (key: string, lang: Language = 'en'): string => {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
};
