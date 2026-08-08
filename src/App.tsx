import { useState, useEffect } from 'react';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import WhatsAppChat from './components/WhatsAppChat';
import { Search, User, ShoppingBag, X, ChevronLeft, ChevronRight, SlidersHorizontal, Grid, List, Trash2 } from 'lucide-react';
import { Product, CartItem } from './types';
import { products } from './data';

export default function App() {
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showOrderCheckoutModal, setShowOrderCheckoutModal] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const announcements = [
    "⚠️ Delivery Rs. 250 due to fuel prices — Will reduce soon. ⚠️",
    "CASH ON DELIVERY ALL PK",
    "3 DAYS REPLACEMENT WARRANTY"
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentProduct, selectedCategory]);

  const handleAddToCart = (item: CartItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.product.id === item.product.id && i.selectedColor === item.selectedColor);
      if (existing) {
        return prev.map(i => i.product.id === item.product.id && i.selectedColor === item.selectedColor
          ? { ...i, quantity: i.quantity + item.quantity }
          : i
        );
      }
      return [...prev, item];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty < 1) return;
    setCartItems(prev => prev.map((item, i) => i === index ? { ...item, quantity: newQty } : item));
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = selectedCategory
    ? products.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase()))
    : products;

  const searchedProducts = searchQuery.trim()
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    : products;

  return (
    <div className="min-h-screen bg-white font-sans text-black overflow-x-hidden">
      {/* Announcement Bar */}
      <div className="flex items-center justify-between bg-white px-2 py-3 text-[12px] font-medium border-b border-gray-200">
        <button onClick={() => setAnnouncementIndex((prev) => (prev - 1 + announcements.length) % announcements.length)} className="p-1 hover:text-gray-500 transition-colors">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="text-center flex-1 font-medium text-gray-800">
          {announcements[announcementIndex]}
        </div>
        <button onClick={() => setAnnouncementIndex((prev) => (prev + 1) % announcements.length)} className="p-1 hover:text-gray-500 transition-colors">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#1e2327] text-white flex items-center justify-between px-4 py-3 shadow-sm">
        <div className="flex items-center gap-4 w-1/3">
          <button onClick={() => setIsSidebarOpen(true)} className="flex flex-col justify-center items-center gap-[4px] w-6 h-6 hover:opacity-80 transition-opacity">
            <span className="block w-5 h-[2px] bg-white rounded-full"></span>
            <span className="block w-5 h-[2px] bg-white rounded-full"></span>
          </button>
          <button onClick={() => setIsSearchOpen(true)} className="hover:opacity-80 transition-opacity">
            <Search className="h-5 w-5" />
          </button>
        </div>

        <div className="w-1/3 flex justify-center cursor-pointer" onClick={() => { setCurrentProduct(null); setSelectedCategory(null); }}>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-oswald text-[#d5a04e] leading-none mb-0.5 tracking-wider">AURAZ</span>
            <span className="text-[6px] tracking-[0.2em] text-white uppercase font-bold text-center w-max">AURAZ Store</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 w-1/3">
          <button onClick={() => setIsAccountOpen(true)} className="hover:opacity-80 transition-opacity">
            <User className="h-5 w-5" />
          </button>
          <button onClick={() => setIsCartOpen(true)} className="relative hover:opacity-80 transition-opacity">
            <ShoppingBag className="h-5 w-5" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#d5a04e] text-black font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="pb-0">
        {currentProduct ? (
          <ProductPage
            product={currentProduct}
            onBack={() => setCurrentProduct(null)}
            onAddToCart={handleAddToCart}
            onProductSelect={setCurrentProduct}
          />
        ) : selectedCategory ? (
          /* Category Filter Page */
          <div className="max-w-3xl mx-auto px-4 py-6 animate-in fade-in duration-300">
            <button onClick={() => setSelectedCategory(null)} className="flex items-center text-xs uppercase mb-4 text-gray-500 hover:text-black">
              <ChevronLeft className="h-4 w-4 mr-1" /> Home
            </button>
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <h2 className="text-2xl font-oswald uppercase text-black">{selectedCategory}</h2>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1 text-xs border border-gray-200 px-3 py-1.5 rounded">
                  <SlidersHorizontal className="h-3.5 w-3.5" /> Filter
                </button>
                <div className="flex border border-gray-200 rounded overflow-hidden">
                  <button onClick={() => setViewMode('grid')} className={`p-1.5 ${viewMode === 'grid' ? 'bg-black text-white' : 'bg-white text-gray-500'}`}>
                    <Grid className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => setViewMode('list')} className={`p-1.5 ${viewMode === 'list' ? 'bg-black text-white' : 'bg-white text-gray-500'}`}>
                    <List className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Listing */}
            <div className={viewMode === 'grid' ? "grid grid-cols-2 gap-x-3 gap-y-6" : "space-y-4"}>
              {filteredProducts.map(item => (
                <div
                  key={item.id}
                  className={`group cursor-pointer ${viewMode === 'grid' ? 'flex flex-col' : 'flex gap-4 border border-gray-100 p-2 rounded'}`}
                  onClick={() => setCurrentProduct(item)}
                >
                  <div className={`relative bg-gray-50 ${viewMode === 'grid' ? 'aspect-square mb-2' : 'w-28 h-28 shrink-0'}`}>
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {item.sale && (
                      <span className="absolute top-0 left-0 bg-white text-black text-[11px] px-2 py-0.5 border border-gray-100 shadow-sm">
                        Sale
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[14px] leading-tight mb-1 text-gray-800 font-medium">{item.name}</h4>
                    <div className="flex gap-1 items-center flex-wrap">
                      <span className="text-[14px] text-black font-bold">Rs.{item.price.toLocaleString()}.00</span>
                      <span className="text-gray-400 line-through text-[12px]">Rs.{item.originalPrice.toLocaleString()}.00</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Home
            onProductSelect={setCurrentProduct}
            onSelectCategory={setSelectedCategory}
            onAddToCart={(product) => handleAddToCart({ product, quantity: 1, selectedColor: 'black' })}
          />
        )}
      </main>

      <WhatsAppChat />

      {/* Menu Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setIsSidebarOpen(false)} />
          <div className="w-[85vw] max-w-sm bg-white h-full relative z-10 flex flex-col shadow-2xl animate-in slide-in-from-left duration-300">
            <div className="flex justify-end p-4 border-b border-gray-100">
              <button onClick={() => setIsSidebarOpen(false)} className="hover:text-gray-500 transition-colors"><X className="h-6 w-6" /></button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <ul className="text-[14px] font-medium">
                <li className="uppercase px-6 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => { setSelectedCategory("EARBUDS & AIRPODS"); setCurrentProduct(null); setIsSidebarOpen(false); }}>Earbuds & Airpods</li>
                <li className="uppercase px-6 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => { setSelectedCategory("POWER BANKS"); setCurrentProduct(null); setIsSidebarOpen(false); }}>Power Banks</li>
                <li className="uppercase px-6 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => { setSelectedCategory("WATCHES"); setCurrentProduct(null); setIsSidebarOpen(false); }}>Watches</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />
          <div className="w-[85vw] max-w-sm bg-white h-full relative z-10 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              <span className="font-oswald text-xl uppercase">Cart ({totalCartCount})</span>
              <button onClick={() => setIsCartOpen(false)} className="hover:text-gray-500 transition-colors"><X className="h-6 w-6" /></button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center p-8 bg-white">
                 <h3 className="text-lg font-oswald uppercase mb-3">Your cart is empty</h3>
                 <p className="text-[14px] text-gray-600 mb-6 text-center">Have an account? <a href="#" onClick={(e) => { e.preventDefault(); setIsCartOpen(false); setIsAccountOpen(true); }} className="underline text-black">Log in</a> to check out faster.</p>
                 <button onClick={() => setIsCartOpen(false)} className="w-full bg-[#9c6a32] text-white py-3.5 rounded text-[14px] uppercase hover:bg-[#825626] transition-colors">
                   Continue shopping
                 </button>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="flex gap-3 pb-3 border-b border-gray-100">
                      <img src={item.product.image} alt="" className="w-16 h-16 object-cover rounded bg-gray-50 shrink-0" />
                      <div className="flex-1">
                        <h4 className="text-[13px] font-medium leading-tight text-gray-900 mb-1">{item.product.name}</h4>
                        {item.selectedColor && <p className="text-[11px] text-gray-500 mb-1">Color: {item.selectedColor}</p>}
                        <div className="flex justify-between items-center">
                          <div className="flex items-center border border-gray-200 rounded">
                            <button onClick={() => handleUpdateQuantity(idx, item.quantity - 1)} className="px-2 py-0.5 text-xs">-</button>
                            <span className="px-2 text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => handleUpdateQuantity(idx, item.quantity + 1)} className="px-2 py-0.5 text-xs">+</button>
                          </div>
                          <span className="text-[13px] font-bold text-black">Rs.{(item.product.price * item.quantity).toLocaleString()}</span>
                          <button onClick={() => handleRemoveFromCart(idx)} className="text-gray-400 hover:text-red-500 p-1">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-gray-200 bg-gray-50">
                  <div className="flex justify-between text-sm font-bold mb-4">
                    <span>Subtotal</span>
                    <span>Rs.{cartTotal.toLocaleString()}.00</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">Taxes and shipping calculated at checkout</p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setShowOrderCheckoutModal(true);
                    }}
                    className="w-full bg-[#c28e46] text-white py-3.5 rounded text-[14px] uppercase font-bold hover:bg-[#a67c3b] transition-colors"
                  >
                    Check Out (Cash On Delivery)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Search Drawer Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col animate-in fade-in duration-200">
          <div className="flex items-center gap-3 p-4 border-b border-gray-200">
            <Search className="h-5 w-5 text-gray-400 shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder="Search products..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 text-base focus:outline-none"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-xs text-gray-400 uppercase font-bold mr-2">Clear</button>
            )}
            <button onClick={() => setIsSearchOpen(false)} className="p-1 text-gray-600 hover:text-black">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 max-w-3xl mx-auto w-full">
            {!searchQuery ? (
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold uppercase text-gray-500">RECENTLY VIEWED</span>
                  <button onClick={() => setSearchQuery('')} className="text-xs text-gray-400 hover:underline">Clear</button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {products.slice(0, 4).map(p => (
                    <div
                      key={p.id}
                      onClick={() => { setCurrentProduct(p); setIsSearchOpen(false); }}
                      className="flex gap-2 items-center p-2 border border-gray-100 rounded cursor-pointer hover:bg-gray-50"
                    >
                      <img src={p.image} alt="" className="w-12 h-12 object-cover rounded" />
                      <div className="truncate">
                        <div className="text-xs font-medium truncate text-gray-800">{p.name}</div>
                        <div className="text-xs font-bold text-black">Rs.{p.price.toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <span className="text-xs font-bold uppercase text-gray-500 mb-4 block">SEARCH RESULTS ({searchedProducts.length})</span>
                <div className="grid grid-cols-2 gap-3">
                  {searchedProducts.map(p => (
                    <div
                      key={p.id}
                      onClick={() => { setCurrentProduct(p); setIsSearchOpen(false); }}
                      className="cursor-pointer border border-gray-100 p-2 rounded hover:border-black transition-colors"
                    >
                      <img src={p.image} alt="" className="w-full aspect-square object-cover mb-2 rounded" />
                      <h4 className="text-xs font-medium line-clamp-2 uppercase text-gray-800 mb-1">{p.name}</h4>
                      <div className="text-xs font-bold text-black">Rs.{p.price.toLocaleString()}.00</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* User Account Drawer / Modal */}
      {isAccountOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-6 relative animate-in zoom-in-95 duration-200">
            <button onClick={() => setIsAccountOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black">
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-xl font-oswald uppercase mb-4 text-center">ACCOUNT</h3>
            <button className="w-full bg-[#5a31f4] text-white py-3 rounded font-bold mb-3 hover:bg-[#4824d6] transition-colors flex items-center justify-center gap-2">
              <span>Sign in with Shop</span>
            </button>
            <button onClick={() => setIsAccountOpen(false)} className="w-full border border-gray-300 py-2.5 rounded text-xs uppercase font-medium hover:bg-gray-50 transition-colors mb-4">
              Other sign in options
            </button>
            <div className="border-t border-gray-100 pt-4 text-center text-xs text-gray-500 space-y-2">
              <p>Sign in to view past orders, track deliveries, and manage saved addresses.</p>
            </div>
          </div>
        </div>
      )}

      {/* Cart Checkout Modal */}
      {showOrderCheckoutModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button onClick={() => setShowOrderCheckoutModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black">
              <X className="h-6 w-6" />
            </button>

            {orderSuccess ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  ✓
                </div>
                <h3 className="text-xl font-oswald uppercase mb-2">Order Confirmed!</h3>
                <p className="text-gray-600 text-sm mb-6">Thank you for your order. We will process and ship your package via Cash On Delivery within 3-4 working days.</p>
                <button
                  onClick={() => {
                    setOrderSuccess(false);
                    setShowOrderCheckoutModal(false);
                    setCartItems([]);
                  }}
                  className="bg-black text-white px-6 py-2.5 rounded text-sm uppercase w-full"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-oswald uppercase mb-1">CASH ON DELIVERY CHECKOUT</h3>
                <p className="text-xs text-gray-500 mb-4">Total Amount: <strong className="text-black text-sm">Rs.{cartTotal.toLocaleString()}.00</strong></p>

                <form onSubmit={(e) => { e.preventDefault(); setOrderSuccess(true); }} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-gray-700 mb-1 font-medium">Full Name</label>
                    <input required type="text" placeholder="e.g. Ali Khan" className="w-full border border-gray-300 rounded p-2.5 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1 font-medium">Mobile Number (WhatsApp)</label>
                    <input required type="tel" placeholder="0300 1234567" className="w-full border border-gray-300 rounded p-2.5 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1 font-medium">Full Shipping Address</label>
                    <input required type="text" placeholder="House/Flat #, Street, Sector" className="w-full border border-gray-300 rounded p-2.5 text-sm focus:outline-none focus:border-black" />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1 font-medium">City</label>
                    <input required type="text" placeholder="e.g. Lahore, Karachi, Islamabad" className="w-full border border-gray-300 rounded p-2.5 text-sm focus:outline-none focus:border-black" />
                  </div>

                  <button type="submit" className="w-full bg-[#c28e46] text-white py-3 rounded text-sm uppercase font-bold hover:bg-[#a67c3b] transition-colors mt-2">
                    Place Cash On Delivery Order
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
