
import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { Product, CartItem, User, Order, Address, ScreenName, Banner } from '../types';
import { MOCK_PRODUCTS } from '../constants';
import { db } from '../services/firebase';
import { ref, onValue, push, set, remove, update, off } from 'firebase/database';

interface AnimationItem {
  id: number;
  image: string;
  startX: number;
  startY: number;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isLoading: boolean;
  products: Product[];
  addProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  banners: Banner[];
  addBanner: (banner: Banner) => Promise<void>;
  deleteBanner: (id: string) => Promise<void>;
  cart: CartItem[];
  addToCart: (product: Product, event?: React.MouseEvent | any) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  currentScreen: ScreenName;
  navigate: (screen: ScreenName) => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status'], deliveryInfo?: {name: string, phone: string}) => void;
  deliveryAddress: Address | null;
  setDeliveryAddress: (addr: Address) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  trackingOrderId: string | null;
  setTrackingOrderId: (id: string | null) => void;
  animationQueue: AnimationItem[];
  triggerCartShake: boolean;
  seedDatabase: () => Promise<void>;
  logout: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Static Guest User
const GUEST_USER: User = {
  id: 'guest_user',
  name: 'Guest User',
  email: 'guest@veghaat.com',
  isAdmin: true, // Keeping admin true so you can still manage products easily in this demo mode
  address: undefined
};

export const AppProvider = ({ children }: { children?: ReactNode }) => {
  const [user, setUser] = useState<User | null>(GUEST_USER);
  const [products, setProducts] = useState<Product[]>([]); 
  const [banners, setBanners] = useState<Banner[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('Splash');
  const [orders, setOrders] = useState<Order[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState<Address | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(null);
  const [animationQueue, setAnimationQueue] = useState<AnimationItem[]>([]);
  const [triggerCartShake, setTriggerCartShake] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Authentication removed. App starts as Guest.
    setIsLoading(true);
    const productsRef = ref(db, 'products');
    const bannersRef = ref(db, 'banners');
    const ordersRef = ref(db, 'orders');

    const unsubProducts = onValue(productsRef, (snapshot) => {
      const data = snapshot.val();
      const productsData: Product[] = [];
      if (data) {
        Object.keys(data).forEach((key) => {
          const item = data[key];
          productsData.push({
            id: key, 
            name: item.name || 'Unnamed Product',
            price: Number(item.price) || 0,
            image: item.image || item.img || 'https://i.ibb.co/kVNk5j9J/blob.png',
            unit: item.unit || '1 unit',
            category: item.category || 'Other',
            subCategory: item.subCategory || 'General', 
            description: item.description || '',
            oldPrice: Number(item.oldPrice) || Number(item.mrpPrice) || undefined,
            discount: item.discount || '',
            specialTag: item.specialTag || 'None',
            stockStatus: item.stockStatus || 'In Stock'
          });
        });
      }
      setProducts(productsData);
      setIsLoading(false);
    });

    const unsubBanners = onValue(bannersRef, (snapshot) => {
      const data = snapshot.val();
      const bannerData: Banner[] = [];
      if (data) {
        Object.keys(data).forEach((key) => {
          const item = data[key];
          bannerData.push({ id: key, imageUrl: item.imageUrl || '', title: item.title, active: item.active });
        });
      }
      setBanners(bannerData);
    });

    const unsubOrders = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();
      const ordersData: Order[] = [];
      if (data) {
        Object.keys(data).forEach((key) => {
          ordersData.push(data[key]);
        });
      }
      ordersData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setOrders(ordersData);
    });

    return () => {
      off(productsRef);
      off(bannersRef);
      off(ordersRef);
    };
  }, []);

  const navigate = useCallback((screen: ScreenName) => {
    window.scrollTo(0, 0);
    setCurrentScreen(screen);
  }, []);

  const logout = async () => {
    // Logout functionality removed.
    console.log("Logout triggered, but authentication is disabled.");
  };

  const addProduct = async (product: Product) => {
    const newRef = push(ref(db, 'products'));
    const productToSave = {
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice || Math.floor(product.price * 1.25),
        image: product.image,
        unit: product.unit,
        category: product.category,
        subCategory: product.subCategory || 'General',
        description: product.description,
        discount: product.discount || '',
        specialTag: product.specialTag || 'None',
        stockStatus: product.stockStatus || 'In Stock'
    };
    await set(newRef, productToSave);
  };

  const deleteProduct = async (id: string) => {
    await remove(ref(db, `products/${id}`));
  };

  const addBanner = async (banner: Banner) => {
    const newRef = push(ref(db, 'banners'));
    await set(newRef, { ...banner, id: null });
  };

  const deleteBanner = async (id: string) => {
    await remove(ref(db, `banners/${id}`));
  };

  const addOrder = async (order: Order) => {
    const sanitizedOrder = JSON.parse(JSON.stringify(order));
    await set(ref(db, `orders/${order.id}`), sanitizedOrder);
  };

  const updateOrderStatus = async (orderId: string, status: Order['status'], deliveryInfo?: {name: string, phone: string}) => {
     const updates: any = { status };
     if (deliveryInfo) {
       updates.deliveryBoyName = deliveryInfo.name;
       updates.deliveryBoyPhone = deliveryInfo.phone;
     }
     await update(ref(db, `orders/${orderId}`), updates);
  };

  const seedDatabase = async () => {
    const promises = MOCK_PRODUCTS.map((prod) => addProduct(prod));
    await Promise.all(promises);
    alert("Database seeded with clean data!");
  };

  const addToCart = useCallback((product: Product, event?: any) => {
    if (product.stockStatus === 'Out of Stock') return;

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    if (event && event.target) {
        const rect = event.target.getBoundingClientRect();
        const animId = Date.now();
        setAnimationQueue(prev => [...prev, { id: animId, image: product.image, startX: rect.left, startY: rect.top }]);
        setTimeout(() => {
          setAnimationQueue(prev => prev.filter(i => i.id !== animId));
          setTriggerCartShake(true);
          setTimeout(() => setTriggerCartShake(false), 300);
        }, 600);
    }
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item);
      }
      return prev.filter(item => item.id !== productId);
    });
  }, []);

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{
      user, setUser, isLoading,
      products, addProduct, deleteProduct,
      banners, addBanner, deleteBanner,
      cart, addToCart, removeFromCart, clearCart,
      currentScreen, navigate,
      orders, addOrder, updateOrderStatus,
      deliveryAddress, setDeliveryAddress,
      selectedProduct, setSelectedProduct,
      selectedCategory, setSelectedCategory,
      trackingOrderId, setTrackingOrderId,
      animationQueue, triggerCartShake,
      seedDatabase, logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
