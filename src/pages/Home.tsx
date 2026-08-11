import { collections, products, getHeroSettings, getStoreName } from '../data';
import { Product } from '../types';
import { useState } from 'react';

interface HomeProps {
  onProductSelect: (p: Product) => void;
  onSelectCategory: (cat: string) => void;
  onAddToCart: (p: Product) => void;
}

export default function Home({ onProductSelect, onSelectCategory, onAddToCart }: HomeProps) {
  const [selectedColor, setSelectedColor] = useState('black');
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="w-full">
      {/* Hero Banner */}
      <div className="bg-[#61361c] relative w-full aspect-[16/10] overflow-hidden flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
        <div className="relative z-20 px-6 py-8 text-white w-[75%]">
          <h2 className="text-5xl font-oswald tracking-tight mb-2">{getHeroSettings().title}</h2>
          <div className="inline-block border border-white rounded-full px-4 py-1 text-[11px] mb-3 uppercase tracking-wide">
            {getHeroSettings().subtitle}
          </div>
          <p className="text-[9px] tracking-[0.2em] mb-6 uppercase text-white/90 font-medium">{getHeroSettings().description}</p>
          <div className="bg-white text-[#8c4b18] rounded-full w-20 h-20 flex flex-col items-center justify-center font-oswald text-center shadow-lg">
            <span className="text-3xl leading-none">{getHeroSettings().discountText}</span>
            <span className="text-[12px] leading-none mt-0.5">{getHeroSettings().discountSubtext}</span>
          </div>
        </div>
        <div
          className="absolute right-0 top-0 h-full w-2/3 bg-cover bg-center mix-blend-overlay opacity-80"
          style={{ backgroundImage: `url('${getHeroSettings().bgImage}')` }}
        />
      </div>

      {/* Shop By Collection */}
      <div className="pt-8 pb-8 px-4 bg-white">
        <h3 className="text-center text-3xl font-oswald uppercase mb-6 tracking-wide text-black">Shop by Collection</h3>
        <div className="flex justify-center gap-6">
          {collections.map(c => (
            <div
              key={c.id}
              className="flex flex-col items-center gap-3 cursor-pointer group"
              onClick={() => onSelectCategory(c.name)}
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gray-50 border border-gray-200 overflow-hidden shadow-sm p-1 group-hover:border-black transition-colors">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover rounded-full" />
              </div>
              <span className="text-[11px] font-bold text-center max-w-[90px] leading-tight uppercase tracking-wide text-gray-800 group-hover:text-black">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Product */}
      <div className="px-4 py-8 mx-auto border-t border-gray-100">
        <div className="mb-4 max-w-lg mx-auto">
           <img
             src={products[0].image}
             className="w-full aspect-square object-cover cursor-pointer bg-gray-50 rounded"
             alt={products[0].name}
             onClick={() => onProductSelect(products[0])}
           />
           <h2
             onClick={() => onProductSelect(products[0])}
             className="text-[22px] font-oswald uppercase mt-4 mb-2 tracking-wide leading-tight cursor-pointer hover:text-gray-600 transition-colors"
           >
             {products[0].name}
           </h2>
           <div className="flex gap-2 items-center mb-6">
             <span className="text-gray-900 font-bold text-lg">Rs.{products[0].price.toLocaleString()}.00</span>
             <span className="text-gray-400 line-through text-sm">Rs.{products[0].originalPrice.toLocaleString()}.00</span>
           </div>

           <div className="mb-6">
             <p className="text-[13px] mb-3 text-gray-800 font-medium">Color: <span className="capitalize font-bold">{selectedColor}</span></p>
             <div className="flex flex-wrap gap-2">
               {['black', 'white', 'blue', 'green', 'pink'].map((color) => (
                 <button
                   key={color}
                   onClick={() => setSelectedColor(color)}
                   className={`border px-5 py-2 rounded-full text-[13px] capitalize transition-all ${selectedColor === color ? 'bg-black text-white border-black font-medium' : 'bg-white text-black border-gray-300 hover:border-black'}`}
                 >
                   {color}
                 </button>
               ))}
             </div>
           </div>

           <div className="flex gap-3 h-12">
             <div className="flex items-center border border-gray-300 rounded w-28 shrink-0 bg-white">
               <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-full flex items-center justify-center text-gray-600 font-medium text-lg">-</button>
               <span className="flex-1 text-center text-[15px] font-medium">{quantity}</span>
               <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-full flex items-center justify-center text-gray-600 font-medium text-lg">+</button>
             </div>
             <button
               onClick={() => onAddToCart(products[0])}
               className="flex-1 bg-black text-white rounded flex items-center justify-center gap-2 text-[14px] hover:bg-gray-900 transition-colors font-medium"
             >
               <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
               Add to cart
             </button>
           </div>
        </div>
      </div>

      {/* Categories Grid */}
      <CategorySection title="EARBUDS & AIRPODS" items={products.filter(p => p.category === "EARBUDS & AIRPODS").slice(1)} onProductSelect={onProductSelect} />
      <CategorySection title="POWER BANKS" items={products.filter(p => p.category === "POWER BANKS")} onProductSelect={onProductSelect} />
      <CategorySection title="WATCHES" items={products.filter(p => p.category === "WATCHES")} onProductSelect={onProductSelect} />

      {/* Footer */}
      <footer className="py-8 text-center text-[12px] text-gray-500 mt-4 px-4 bg-white border-t border-gray-100">
        <p className="mb-2 text-gray-600 font-medium">© {new Date().getFullYear()} {getStoreName()}, Powered by Ecommetrix</p>
        <p className="space-x-4"><a href="#" className="hover:text-black transition-colors">Terms and Policies</a></p>
      </footer>
    </div>
  );
}

function CategorySection({ title, items, onProductSelect }: { title: string, items: Product[], onProductSelect: (p: Product) => void }) {
  if (items.length === 0) return null;
  return (
    <div className="px-4 py-6 border-t border-gray-100">
      <h3 className="text-[22px] font-oswald uppercase mb-6 tracking-wide text-black">{title}</h3>
      <div className="grid grid-cols-2 gap-x-3 gap-y-6">
        {items.map(item => (
          <div key={item.id} className="group cursor-pointer flex flex-col" onClick={() => onProductSelect(item)}>
            <div className="relative bg-gray-50 aspect-square mb-2 overflow-hidden rounded">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              {item.sale && (
                <span className="absolute top-0 left-0 bg-white text-black text-[11px] px-2 py-0.5 shadow-sm border border-gray-100 font-medium">
                  Sale
                </span>
              )}
            </div>
            <div>
              <h4 className="text-[14px] leading-tight mb-1 text-gray-800 font-medium group-hover:text-black transition-colors">{item.name}</h4>
              <div className="flex gap-1 items-center flex-wrap">
                <span className="text-[14px] text-black font-bold">Rs.{item.price.toLocaleString()}.00</span>
                <span className="text-gray-400 line-through text-[12px]">Rs.{item.originalPrice.toLocaleString()}.00</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
