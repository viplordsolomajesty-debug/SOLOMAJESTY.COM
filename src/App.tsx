import { Check, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AppointmentModal } from './components/AppointmentModal';
import { AtelierSection } from './components/AtelierSection';
import { BagDrawer } from './components/BagDrawer';
import {
  CollectionSection,
  type CategoryFilter,
  type SortOption,
} from './components/CollectionSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PRODUCTS } from './data/catalog';
import type { CartItem, CurrencyCode, Product, ProductCategory } from './types/store';

const STORAGE_CART_KEY = 'solomajesty_cart_v1';
const STORAGE_SAVED_KEY = 'solomajesty_saved_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [activeHouse, setActiveHouse] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('curated');

  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (activeCategory === 'Saved') {
        if (!savedIds.includes(product.id)) return false;
      } else if (activeCategory !== 'All' && product.category !== activeCategory) {
        return false;
      }

      if (activeHouse !== 'All' && product.brand !== activeHouse) {
        return false;
      }

      if (query) {
        const haystack = [
          product.brand,
          product.name,
          product.category,
          product.origin,
          product.shortMaterial,
          product.description,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    return list;
  }, [activeCategory, activeHouse, searchQuery, sortBy, savedIds]);

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToBag = (product: Product, size: string, tailoringNote = '') => {
    const cartKey = `${product.id}__${size}__${tailoringNote}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { cartKey, product, size, quantity: 1, tailoringNote }];
    });
    setToastMessage(`Added ${product.brand} ${product.name} (${size}) to Bag`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes[Math.min(2, product.sizes.length - 1)] || product.sizes[0];
    handleAddToBag(product, defaultSize, '');
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleToggleSave = (productId: string) => {
    setSavedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleResetFilters = () => {
    setActiveCategory('All');
    setActiveHouse('All');
    setSearchQuery('');
    setSortBy('curated');
  };

  const handleNavCategory = (category: ProductCategory | 'All') => {
    setActiveCategory(category);
    setActiveHouse('All');
  };

  const handleSelectHouseFromAtelier = (houseName: string) => {
    setActiveCategory('All');
    setActiveHouse(houseName);
  };

  const scrollToCollection = () => {
    const section = document.getElementById('collection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#141414]">
      <Header
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onSelectNavCategory={handleNavCategory}
      />

      <main className="flex-1">
        <Hero
          onExploreCollection={scrollToCollection}
          onOpenAppointment={() => setIsAppointmentOpen(true)}
        />

        <CollectionSection
          products={filteredProducts}
          activeCategory={activeCategory}
          activeHouse={activeHouse}
          searchQuery={searchQuery}
          sortBy={sortBy}
          currency={currency}
          savedIds={savedIds}
          onCategoryChange={setActiveCategory}
          onHouseChange={setActiveHouse}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onCurrencyChange={setCurrency}
          onResetFilters={handleResetFilters}
          onInspectProduct={setInspectedProduct}
          onQuickAddProduct={handleQuickAdd}
          onToggleSave={handleToggleSave}
        />

        <AtelierSection
          activeHouse={activeHouse}
          onSelectHouse={handleSelectHouseFromAtelier}
          onOpenAppointment={() => setIsAppointmentOpen(true)}
        />
      </main>

      <Footer
        currency={currency}
        onCurrencyChange={setCurrency}
        onSelectCategory={handleNavCategory}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
      />

      {/* Contiguous Product Detail Modal */}
      <ProductDetailModal
        product={inspectedProduct}
        currency={currency}
        isSaved={inspectedProduct ? savedIds.includes(inspectedProduct.id) : false}
        onClose={() => setInspectedProduct(null)}
        onAddToBag={handleAddToBag}
        onToggleSave={handleToggleSave}
        onOpenBag={() => setIsBagOpen(true)}
      />

      {/* Slide-Over Shopping Bag & Checkout Drawer */}
      <BagDrawer
        isOpen={isBagOpen}
        items={cart}
        currency={currency}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setCart([])}
      />

      {/* Private Salon Appointment Modal */}
      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
      />

      {/* Subtle Add-to-Bag Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-md bg-[#141414] text-[#F8F7F4] border border-[#2A2825] px-4 py-3 shadow-lg flex items-center gap-3 text-xs"
        >
          <Check className="w-4 h-4 text-[#E3DFD7] shrink-0" aria-hidden="true" />
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="ml-2 underline underline-offset-4 text-[#F8F7F4] hover:text-[#E3DFD7] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Bag
          </button>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="text-[#E3DFD7] hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
