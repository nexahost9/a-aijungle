import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { BuilderSection } from './components/BuilderSection';
import { ReputationSection } from './components/ReputationSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { CustomizerModal } from './components/CustomizerModal';
import { CartDrawer } from './components/CartDrawer';
import { STORE_CONFIG } from './config/store';
import { CartItem, MenuItem } from './types';
import {
  calculateCartCount,
  calculateCartSubtotal,
  formatBRL,
  getPrimaryOrderChannel,
} from './utils/order';

const STORAGE_KEY = 'jungle_acai_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [activeProduct, setActiveProduct] = useState<MenuItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const cartCount = useMemo(() => calculateCartCount(cartItems), [cartItems]);
  const cartSubtotal = useMemo(
    () => calculateCartSubtotal(cartItems),
    [cartItems]
  );

  const primaryChannel = useMemo(
    () => getPrimaryOrderChannel(STORE_CONFIG),
    []
  );

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartKey === newItem.cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === newItem.cartKey
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...prev, newItem];
    });
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleStartOrder = () => {
    // Se houver um canal externo de delivery além do WhatsApp, prioriza ele.
    if (primaryChannel && primaryChannel.id !== 'whatsapp') {
      window.open(primaryChannel.url, '_blank', 'noopener,noreferrer');
      return;
    }
    const target = document.getElementById('cardapio');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCartOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#07050C] text-[#F6F4FA]">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="pb-16 md:pb-0">
        <Hero onStartOrder={handleStartOrder} />
        <MenuSection onSelectProduct={setActiveProduct} />
        <BuilderSection onAddToCart={handleAddToCart} />
        <ReputationSection />
        <LocationSection />
      </main>

      <Footer />

      {/* Compact mobile sticky cart bar (<= 15% mobile height) */}
      {cartCount > 0 && !cartOpen && !activeProduct && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#A855F7]/25 bg-[#0C0816]/95 px-4 py-2.5 backdrop-blur-xl md:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="electric-cta flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Ver pedido ({cartCount})</span>
            </span>
            <span className="tabular-nums">{formatBRL(cartSubtotal)}</span>
          </button>
        </div>
      )}

      <CustomizerModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={(item) => {
          handleAddToCart(item);
          setCartOpen(true);
        }}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
