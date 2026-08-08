import { ChevronLeft, Check, X, Star, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Product, CartItem } from '../types';
import { customerReviews, products, instagramStories } from '../data';

interface ProductPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (item: CartItem) => void;
  onProductSelect: (p: Product) => void;
}

export default function ProductPage({ product, onBack, onAddToCart, onProductSelect }: ProductPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeBundle, setActiveBundle] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || 'black');
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddToCart = () => {
    const bundleTitles = [
      "1000Rs ( Buy 1 Earbuds 33% Off )",
      "1800Rs ( Buy 2 Earbuds 40% Off )",
      "2550Rs ( Buy 3 Earbuds 44% Off )"
    ];
    onAddToCart({
      product,
      quantity,
      selectedColor,
      selectedBundle: bundleTitles[activeBundle]
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setShowCheckoutModal(true);
  };

  return (
    <div className="bg-white max-w-3xl mx-auto pb-20 animate-in fade-in duration-300 relative">
      {/* Top Navigation */}
      <button onClick={onBack} className="p-3 flex items-center text-[12px] font-medium tracking-wide uppercase hover:text-gray-600 transition-colors w-full border-b border-gray-100 bg-white">
        <ChevronLeft className="h-4 w-4 mr-1" /> CASH ON DELIVERY ALL PK
      </button>

      {/* Image Gallery */}
      <div className="w-full bg-gray-50 aspect-square relative overflow-hidden group">
        <img
          src={images[currentImgIndex]}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-300"
        />
        {product.sale && (
          <span className="absolute top-3 left-3 bg-white text-black text-[11px] font-medium px-2.5 py-0.5 border border-gray-200 shadow-sm">
            Sale
          </span>
        )}

        {/* Carousel Dots */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImgIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${currentImgIndex === idx ? 'bg-black w-5' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-4">
        <h1 className="text-[20px] font-oswald uppercase mb-2 leading-tight tracking-wide text-black">{product.name}</h1>

        {/* Pricing */}
        <div className="flex gap-2 items-center mb-6">
          <span className="text-[20px] font-bold text-black">Rs.{product.price.toLocaleString()}.00</span>
          <span className="text-gray-400 line-through text-[14px]">Rs.{product.originalPrice.toLocaleString()}.00</span>
        </div>

        {/* Color Options */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-6">
            <p className="text-[13px] mb-2.5 text-gray-800 font-medium">Color: <span className="capitalize font-bold">{selectedColor}</span></p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`border px-5 py-1.5 rounded-full text-[13px] capitalize transition-all ${selectedColor === color ? 'bg-black text-white border-black font-medium' : 'bg-white text-black border-gray-300 hover:border-black'}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bundle & Save */}
        <div className="mb-6">
          <h3 className="text-center text-[15px] mb-3 text-gray-800 font-medium">Bundle & Save</h3>
          <div className="space-y-2">
            <BundleOption title="1000Rs ( Buy 1 Earbuds 33% Off )" selected={activeBundle === 0} onClick={() => setActiveBundle(0)} />
            <BundleOption title="1800Rs ( Buy 2 Earbuds 40% Off )" selected={activeBundle === 1} onClick={() => setActiveBundle(1)} />
            <BundleOption title="2550Rs ( Buy 3 Earbuds 44% Off )" selected={activeBundle === 2} onClick={() => setActiveBundle(2)} />
          </div>
        </div>

        {/* Add to Cart & Quantity */}
        <div className="flex gap-3 mb-3 h-12">
          <div className="flex items-center border border-gray-300 rounded w-28 shrink-0 bg-white">
            <button className="w-10 h-full text-gray-600 font-medium text-lg" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
            <span className="flex-1 text-center text-[15px] font-medium">{quantity}</span>
            <button className="w-10 h-full text-gray-600 font-medium text-lg" onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
          <button onClick={handleAddToCart} className="flex-1 bg-black text-white rounded flex items-center justify-center gap-2 text-[14px] hover:bg-gray-900 transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
             Add to cart
          </button>
        </div>

        {/* Buy It Now */}
        <button onClick={handleBuyNow} className="w-full bg-[#c28e46] text-white py-3.5 rounded mb-8 text-[15px] font-medium hover:bg-[#a67c3b] transition-colors shadow-sm">
          Buy it now
        </button>

        {/* Instagram Followers Badge */}
        <button className="w-full border border-gray-200 flex items-center justify-center gap-2 py-3 rounded-full mb-8 text-black bg-white hover:bg-gray-50 transition-colors">
          <Instagram className="h-5 w-5 text-[#c28e46]" />
          <span className="text-[14px] font-medium">Over 20K+ Followers on Instagram</span>
        </button>

        {/* Features Checklist */}
        <div className="grid grid-cols-2 gap-y-3 mb-10 text-[13px] px-1 text-gray-800">
          <div className="flex items-center gap-2"><div className="bg-black text-white rounded-full p-0.5"><Check className="h-3 w-3" /></div> 3-4 Days Delivery Time</div>
          <div className="flex items-center gap-2"><div className="bg-black text-white rounded-full p-0.5"><Check className="h-3 w-3" /></div> Fast Customer Support</div>
          <div className="flex items-center gap-2"><div className="bg-black text-white rounded-full p-0.5"><Check className="h-3 w-3" /></div> Since 2020</div>
          <div className="flex items-center gap-2"><div className="bg-black text-white rounded-full p-0.5"><Check className="h-3 w-3" /></div> Cash On Delivery</div>
        </div>

        {/* Instagram Reviews Section */}
        <div className="text-center mb-10 pt-4 border-t border-gray-100">
          <Instagram className="h-12 w-12 text-[#c28e46] mx-auto mb-3" />
          <p className="text-[15px] mb-4 text-gray-800 max-w-[280px] mx-auto">Follow us on Instagram for latest updates and real customer reviews</p>
          <button className="border border-gray-300 text-black px-6 py-2 rounded-full text-[14px] inline-flex items-center gap-2 hover:bg-gray-50 transition-colors mb-6">
            <Instagram className="h-4 w-4" /> Follow Us
          </button>

          {/* Instagram Customer Story Proof Cards */}
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none">
            {instagramStories.map(story => (
              <div key={story.id} className="w-36 shrink-0 bg-gray-50 rounded-lg overflow-hidden border border-gray-200 shadow-sm text-left">
                <img src={story.imageUrl} alt="Customer Proof" className="w-full h-36 object-cover" />
                <div className="p-2">
                  <span className="text-[11px] font-bold block text-gray-900 truncate">{story.username}</span>
                  <span className="text-[10px] text-gray-500">Liked by {story.likes}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Trust Reviews */}
        <div className="text-center mb-8 pt-4 border-t border-gray-100">
          <h2 className="text-[20px] font-oswald uppercase mb-2 tracking-wide">DISCOVER WHY THOUSANDS TRUST US</h2>
          <div className="flex justify-center text-[#d5a04e] mb-1 gap-1">
            <Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" />
          </div>
          <div className="text-lg font-bold mb-6">4.8 / 5</div>

          {/* Testimonial Cards */}
          <div className="space-y-3 text-left">
            {customerReviews.map(review => (
              <div key={review.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-[14px] text-black">{review.name}</span>
                  <div className="flex text-[#d5a04e] gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-[13px] text-gray-700 mb-2 italic">"{review.comment}"</p>
                <div className="flex justify-between items-center text-[11px] text-gray-400">
                  <span>{review.location}</span>
                  <span>{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mb-10 pt-4 border-t border-gray-100">
          <table className="w-full text-[13px] border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-[#111] text-white">
              <tr>
                <th className="py-3 px-3 text-left font-medium">ASPECT</th>
                <th className="py-3 px-3 text-center font-medium">AURAZ</th>
                <th className="py-3 px-3 text-center font-medium">OTHER BRANDS</th>
              </tr>
            </thead>
            <tbody>
              <ComparisonRow aspect="Price" our="Affordable" other="Over Priced" bg="bg-white" />
              <ComparisonRow aspect="Features" our={<Check className="h-5 w-5 text-green-500 mx-auto" />} other={<X className="h-5 w-5 text-red-500 mx-auto" />} bg="bg-gray-50" />
              <ComparisonRow aspect="Durability" our={<Check className="h-5 w-5 text-green-500 mx-auto" />} other={<X className="h-5 w-5 text-red-500 mx-auto" />} bg="bg-white" />
              <ComparisonRow aspect="Warranty" our={<Check className="h-5 w-5 text-green-500 mx-auto" />} other={<X className="h-5 w-5 text-red-500 mx-auto" />} bg="bg-gray-50" />
              <ComparisonRow aspect="Customer Service" our={<Check className="h-5 w-5 text-green-500 mx-auto" />} other={<X className="h-5 w-5 text-red-500 mx-auto" />} bg="bg-white" />
              <ComparisonRow aspect="Ease of use" our={<Check className="h-5 w-5 text-green-500 mx-auto" />} other={<X className="h-5 w-5 text-red-500 mx-auto" />} bg="bg-gray-50" />
            </tbody>
          </table>
        </div>

        {/* Detailed Product Specs & Bullet Points */}
        <div className="text-[14px] text-gray-700 space-y-4 pt-4 border-t border-gray-100">
          <p className="font-bold text-black uppercase">{product.name} - Crystal Clear Sound & All-Day Comfort</p>
          <p>Upgrade your audio experience with our sleek and powerful wireless earbuds. Designed for everyday use, these earbuds deliver deep bass, clear vocals, and stable connectivity - perfect for calls, music, and gaming.</p>
          <p className="mt-4 mb-2 font-semibold text-black">✨ Why Customers Love It:</p>
          <ul className="list-none space-y-3">
            <li className="flex gap-2 items-start"><span>🎧</span> <span><strong className="text-black font-medium">Hi-Quality Sound</strong> - Rich bass with clear treble for immersive listening</span></li>
            <li className="flex gap-2 items-start"><span>🔋</span> <span><strong className="text-black font-medium">Long Battery Life</strong> - Enjoy hours of uninterrupted use with fast charging case</span></li>
            <li className="flex gap-2 items-start"><span>📡</span> <span><strong className="text-black font-medium">Stable Bluetooth Connection</strong> - Smooth, lag-free performance</span></li>
            <li className="flex gap-2 items-start"><span>👆</span> <span><strong className="text-black font-medium">Smart Touch Control</strong> - Control music & calls with a single tap</span></li>
          </ul>
        </div>

        {/* YOU MAY ALSO LIKE Recommendations */}
        <div className="mt-12 pt-8 border-t border-gray-100">
          <h3 className="text-[20px] font-oswald uppercase mb-6 tracking-wide">YOU MAY ALSO LIKE</h3>
          <div className="grid grid-cols-2 gap-3">
            {products.filter(p => p.id !== product.id).slice(0, 4).map(rec => (
              <div
                key={rec.id}
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  onProductSelect(rec);
                }}
                className="group cursor-pointer bg-white border border-gray-100 rounded p-2"
              >
                <img src={rec.image} alt={rec.name} className="w-full aspect-square object-cover mb-2 rounded" />
                <h4 className="text-[13px] font-medium leading-tight line-clamp-2 uppercase text-gray-800 mb-1">{rec.name}</h4>
                <div className="text-[13px] font-bold text-black">Rs.{rec.price.toLocaleString()}.00</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Quick Buy Bar */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 p-3 shadow-lg flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-3 overflow-hidden">
            <img src={product.image} alt="" className="w-10 h-10 object-cover rounded bg-gray-100 shrink-0" />
            <div className="truncate">
              <div className="text-[12px] font-bold truncate uppercase">{product.name}</div>
              <div className="text-[12px] font-semibold text-black">Rs.{product.price.toLocaleString()}.00</div>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button onClick={handleAddToCart} className="bg-black text-white px-4 py-2 rounded text-[12px] uppercase">
              Add
            </button>
            <button onClick={handleBuyNow} className="bg-[#c28e46] text-white px-4 py-2 rounded text-[12px] uppercase">
              Buy Now
            </button>
          </div>
        </div>
      )}

      {/* Cash On Delivery Checkout Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button onClick={() => setShowCheckoutModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-black">
              <X className="h-6 w-6" />
            </button>

            {orderPlaced ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-oswald uppercase mb-2">Order Confirmed!</h3>
                <p className="text-gray-600 text-sm mb-6">Thank you for your order. We will process and ship your package via Cash On Delivery within 3-4 working days.</p>
                <button
                  onClick={() => {
                    setOrderPlaced(false);
                    setShowCheckoutModal(false);
                  }}
                  className="bg-black text-white px-6 py-2.5 rounded text-sm uppercase w-full"
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-oswald uppercase mb-1">CASH ON DELIVERY CHECKOUT</h3>
                <p className="text-xs text-gray-500 mb-4">Complete your details to confirm your order.</p>

                <div className="bg-gray-50 p-3 rounded mb-4 text-xs flex justify-between items-center">
                  <div>
                    <span className="font-bold text-black block">{product.name}</span>
                    <span className="text-gray-500">Color: {selectedColor} | Qty: {quantity}</span>
                  </div>
                  <span className="font-bold text-sm text-black">Rs.{(product.price * quantity).toLocaleString()}</span>
                </div>

                <form onSubmit={(e) => { e.preventDefault(); setOrderPlaced(true); }} className="space-y-3 text-xs">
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

function BundleOption({ title, selected = false, onClick }: { title: string, selected?: boolean, onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className={`border ${selected ? 'border-black bg-[#e6e6e6] font-medium' : 'border-black bg-white'} rounded-full py-3 px-4 text-center text-[14px] cursor-pointer transition-all`}
    >
      {title}
    </div>
  );
}

function ComparisonRow({ aspect, our, other, bg }: { aspect: string, our: React.ReactNode, other: React.ReactNode, bg: string }) {
  return (
    <tr className={`${bg} border-b border-gray-200`}>
      <td className="py-3 px-3 text-gray-700">{aspect}</td>
      <td className="py-3 px-3 text-center font-medium">{our}</td>
      <td className="py-3 px-3 text-center text-gray-500">{other}</td>
    </tr>
  );
}
