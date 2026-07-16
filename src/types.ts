export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  available: boolean;
}

export interface Order {
  id: string;
  type: 'delivery' | 'food';
  customerName: string;
  customerPhone: string;
  customerId: string;
  pickupLocation: Location;
  deliveryLocation: Location;
  scheduledTime?: string;
  items?: MenuItem[];
  instructions?: string;
  status: 'pending' | 'accepted' | 'picked-up' | 'delivered' | 'cancelled';
  riderId?: string;
  riderName?: string;
  createdAt: string;
  estimatedPickupTime?: string;
  acceptedAt?: string;
  pickedUpAt?: string;
  deliveredAt?: string;
  paymentMethod?: 'cash' | 'bkash' | 'nagad' | 'rocket';
  paymentTransactionId?: string;
  totalAmount?: number;
  deliveryFee?: number;
  riderCommission?: number;
  photoUrl?: string;
}

export interface Rider {
  id: string;
  name: string;
  phone: string;
  password: string;
  available: boolean;
  currentLocation?: Location;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  type: 'guest' | 'registered';
  createdAt: string;
}

export interface Admin {
  username: string;
  password: string;
}
