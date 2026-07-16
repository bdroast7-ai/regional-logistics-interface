import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Order, MenuItem, Rider, User } from '../types';
import { Language } from '../utils/translations';

interface AppContextType {
  orders: Order[];
  menuItems: MenuItem[];
  riders: Rider[];
  currentUser: User | null;
  currentRider: string | null;
  isAdmin: boolean;
  language: Language;
  addOrder: (order: Order) => void;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  cancelOrder: (id: string) => void;
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  addRider: (rider: Rider) => void;
  updateRider: (id: string, updates: Partial<Rider>) => void;
  deleteRider: (id: string) => void;
  setCurrentUser: (user: User | null) => void;
  createGuestUser: (name: string, phone: string) => User;
  loginRider: (riderId: string) => void;
  loginAdmin: () => void;
  logout: () => void;
  setLanguage: (lang: Language) => void;
  updateAdminCredentials: (username: string, password: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('menuItems');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'Burger', price: 150, category: 'Fast Food', available: true },
      { id: '2', name: 'Pizza', price: 300, category: 'Fast Food', available: true },
      { id: '3', name: 'Chicken Fry', price: 200, category: 'Fast Food', available: true },
      { id: '4', name: 'Biryani', price: 180, category: 'Rice', available: true },
      { id: '5', name: 'Fried Rice', price: 120, category: 'Rice', available: true },
    ];
  });

  const [riders, setRiders] = useState<Rider[]>(() => {
    const saved = localStorage.getItem('riders');
    return saved ? JSON.parse(saved) : [
      { id: 'R001', name: 'Rider 1', phone: '01700000001', password: 'rider123', available: true },
      { id: 'R002', name: 'Rider 2', phone: '01700000002', password: 'rider123', available: true },
    ];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentRider, setCurrentRider] = useState<string | null>(() => {
    return localStorage.getItem('currentRider');
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });

  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('riders', JSON.stringify(riders));
  }, [riders]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentRider) {
      localStorage.setItem('currentRider', currentRider);
    } else {
      localStorage.removeItem('currentRider');
    }
  }, [currentRider]);

  useEffect(() => {
    localStorage.setItem('isAdmin', isAdmin.toString());
  }, [isAdmin]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    // Play notification sound for new order
    playNotification();
  };

  const updateOrder = (id: string, updates: Partial<Order>) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, ...updates } : order
    ));
  };

  const cancelOrder = (id: string) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, status: 'cancelled' as const } : order
    ));
  };

  const addMenuItem = (item: MenuItem) => {
    setMenuItems(prev => [...prev, item]);
  };

  const updateMenuItem = (id: string, updates: Partial<MenuItem>) => {
    setMenuItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems(prev => prev.filter(item => item.id !== id));
  };

  const addRider = (rider: Rider) => {
    setRiders(prev => [...prev, rider]);
  };

  const updateRider = (id: string, updates: Partial<Rider>) => {
    setRiders(prev => prev.map(rider => 
      rider.id === id ? { ...rider, ...updates } : rider
    ));
  };

  const deleteRider = (id: string) => {
    setRiders(prev => prev.filter(rider => rider.id !== id));
  };

  const createGuestUser = (name: string, phone: string): User => {
    const guestId = 'GUEST-' + Date.now();
    const user: User = {
      id: guestId,
      name,
      phone,
      type: 'guest',
      createdAt: new Date().toISOString(),
    };
    setCurrentUser(user);
    return user;
  };

  const loginRider = (riderId: string) => {
    setCurrentRider(riderId);
    setIsAdmin(false);
  };

  const loginAdmin = () => {
    setIsAdmin(true);
    setCurrentRider(null);
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentRider(null);
    setIsAdmin(false);
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const updateAdminCredentials = (username: string, password: string) => {
    localStorage.setItem(
      'adminCredentials',
      JSON.stringify({ username, password })
    );
  };

  const playNotification = () => {
    // Simple beep using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  return (
    <AppContext.Provider value={{
      orders,
      menuItems,
      riders,
      currentUser,
      currentRider,
      isAdmin,
      language,
      addOrder,
      updateOrder,
      cancelOrder,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      addRider,
      updateRider,
      deleteRider,
      setCurrentUser,
      createGuestUser,
      loginRider,
      loginAdmin,
      logout,
      setLanguage,
      updateAdminCredentials,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
