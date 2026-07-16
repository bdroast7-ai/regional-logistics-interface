import { saveAs } from 'file-saver';
import { Order, Rider, MenuItem } from '../types';

// Phone number validation for Bangladesh
export const formatPhoneNumber = (value: string): string => {
  // Remove all non-numeric characters
  const cleaned = value.replace(/\D/g, '');
  
  // Limit to 11 digits
  const limited = cleaned.slice(0, 11);
  
  // Format: 01XXX-XXXXXX
  if (limited.length > 5) {
    return `${limited.slice(0, 5)}-${limited.slice(5)}`;
  }
  return limited;
};

export const validateBangladeshiPhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  // Must be 11 digits and start with 01
  return cleaned.length === 11 && cleaned.startsWith('01');
};

// GPS Location
export const getCurrentLocation = (): Promise<{ lat: number; lng: number }> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
};

// Reverse geocoding using OpenStreetMap
export const getAddressFromCoords = async (
  lat: number,
  lng: number
): Promise<string> => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
    );
    const data = await response.json();
    return data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  } catch (error) {
    return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  }
};

// Analytics calculations
export const calculateRiderStats = (
  orders: Order[],
  riderId: string,
  period: 'daily' | 'weekly' | 'monthly'
) => {
  const now = new Date();
  const startDate = new Date();

  if (period === 'daily') {
    startDate.setHours(0, 0, 0, 0);
  } else if (period === 'weekly') {
    startDate.setDate(now.getDate() - 7);
  } else if (period === 'monthly') {
    startDate.setDate(1);
    startDate.setHours(0, 0, 0, 0);
  }

  const filteredOrders = orders.filter(
    (order) =>
      order.riderId === riderId &&
      order.status === 'delivered' &&
      new Date(order.deliveredAt || order.createdAt) >= startDate
  );

  const totalDeliveries = filteredOrders.length;
  const totalRevenue = filteredOrders.reduce(
    (sum, order) => sum + (order.totalAmount || 0),
    0
  );
  const totalCommission = filteredOrders.reduce(
    (sum, order) => sum + (order.riderCommission || 0),
    0
  );

  return {
    totalDeliveries,
    totalRevenue,
    totalCommission,
  };
};

// Export to CSV
export const exportToCSV = (
  orders: Order[],
  riders: Rider[],
  menuItems: MenuItem[]
) => {
  const timestamp = new Date().toISOString().split('T')[0];

  // Orders CSV
  const ordersCSV = [
    [
      'Order ID',
      'Type',
      'Customer',
      'Phone',
      'Pickup',
      'Delivery',
      'Status',
      'Rider',
      'Amount',
      'Payment',
      'Created',
      'Delivered',
    ],
    ...orders.map((o) => [
      o.id,
      o.type,
      o.customerName,
      o.customerPhone,
      o.pickupLocation.address,
      o.deliveryLocation.address,
      o.status,
      o.riderName || '-',
      o.totalAmount || '-',
      o.paymentMethod || 'cash',
      new Date(o.createdAt).toLocaleString(),
      o.deliveredAt ? new Date(o.deliveredAt).toLocaleString() : '-',
    ]),
  ]
    .map((row) => row.join(','))
    .join('\n');

  // Riders CSV
  const ridersCSV = [
    ['Rider ID', 'Name', 'Phone', 'Status'],
    ...riders.map((r) => [
      r.id,
      r.name,
      r.phone,
      r.available ? 'Available' : 'Busy',
    ]),
  ]
    .map((row) => row.join(','))
    .join('\n');

  // Menu CSV
  const menuCSV = [
    ['Item ID', 'Name', 'Price', 'Category', 'Available'],
    ...menuItems.map((m) => [
      m.id,
      m.name,
      m.price,
      m.category,
      m.available ? 'Yes' : 'No',
    ]),
  ]
    .map((row) => row.join(','))
    .join('\n');

  // Create zip-like structure (concatenated CSVs)
  const fullExport = `=== FORDO EXPORT ${timestamp} ===\n\n=== ORDERS ===\n${ordersCSV}\n\n=== RIDERS ===\n${ridersCSV}\n\n=== MENU ===\n${menuCSV}`;

  const blob = new Blob([fullExport], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, `fordo-backup-${timestamp}.csv`);
};

// Copy to clipboard
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textArea);
      return success;
    }
  } catch (err) {
    return false;
  }
};

// Open in Google Maps
export const openInGoogleMaps = (lat: number, lng: number) => {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const url = isIOS
    ? `maps://maps.google.com/maps?daddr=${lat},${lng}`
    : `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  
  window.open(url, '_blank');
};

// Bangla number conversion
export const toBengaliNumber = (num: number | string): string => {
  const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/\d/g, (digit) => bengaliDigits[parseInt(digit)]);
};

// Calculate delivery fee based on distance (simple version)
export const calculateDeliveryFee = (
  pickupLat: number,
  pickupLng: number,
  deliveryLat: number,
  deliveryLng: number
): number => {
  // Simple distance calculation (Haversine formula simplified)
  const R = 6371; // Earth's radius in km
  const dLat = ((deliveryLat - pickupLat) * Math.PI) / 180;
  const dLng = ((deliveryLng - pickupLng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((pickupLat * Math.PI) / 180) *
      Math.cos((deliveryLat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  // Base fee + per km rate
  const baseFee = 30; // BDT
  const perKmRate = 10; // BDT per km
  const fee = baseFee + distance * perKmRate;

  return Math.round(fee);
};
