import React from 'react';

export default function App() {
  return (
    <div className="flex flex-col h-screen w-full bg-[#FAFAFA] font-sans text-[#1A1A1A] overflow-hidden">
      <nav className="h-16 bg-[#1A1A1A] text-white flex items-center justify-between px-4 md:px-8 border-b-4 border-[#E31837] shrink-0 z-50">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="bg-white p-1 rounded-sm shadow-lg hidden md:block">
            <div className="w-10 h-10 bg-[#005596] flex flex-col relative rotate-[-15deg]">
              <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full"></div>
              <div className="mt-auto mb-1 ml-auto mr-1 w-4 h-4 bg-[#E31837] flex gap-1 items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full"></div>
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm opacity-90">
            <span className="text-[#F4C94F]">📍</span>
            <span className="truncate max-w-[150px] md:max-w-none">Deliver to: <strong>Cyber City, Sector 24, Gurgaon...</strong></span>
          </div>
        </div>
        <div className="flex items-center gap-4 md:gap-8">
          <a href="#" className="hidden md:inline-block text-xs font-bold tracking-widest uppercase hover:text-[#E31837]">Menu</a>
          <a href="#" className="hidden md:inline-block text-xs font-bold tracking-widest uppercase hover:text-[#E31837]">Deals</a>
          <a href="#" className="hidden md:inline-block text-xs font-bold tracking-widest uppercase hover:text-[#E31837]">Track Order</a>
          <button className="bg-[#E31837] text-white px-4 md:px-6 py-2 rounded font-black text-sm uppercase shadow-lg transform active:scale-95">Order Now</button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col md:flex-row overflow-auto md:overflow-hidden">
        <section className="w-full md:w-[60%] lg:w-[65%] min-h-[50vh] md:min-h-0 relative overflow-hidden flex flex-col justify-end p-6 md:p-12 bg-black shrink-0">
          <div className="absolute inset-0 opacity-80">
            <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1200" alt="Hot Pizza" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
          <div className="relative z-10">
            <div className="bg-[#F4C94F] text-black inline-block px-3 py-1 font-black text-xs uppercase mb-4 tracking-tighter italic">⚡ 30 Minute Delivery Guarantee</div>
            <h1 className="text-white font-heading font-black italic leading-[0.85] text-6xl md:text-8xl mb-6 tracking-tighter uppercase mb-4 mt-2">
              Hot.<br/>Fast.<br/><span className="text-[#E31837]">Yours.</span>
            </h1>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#E31837] hover:bg-red-700 transition-all text-white px-10 md:px-12 py-4 md:py-5 font-black uppercase text-2xl shadow-2xl animate-pulse-subtle">Start Order</button>
              <button className="border-[3px] border-white/80 hover:border-white hover:bg-white hover:text-black transition-all text-white px-8 md:px-10 py-3 md:py-4 font-black uppercase text-xl backdrop-blur-sm shadow-lg">View Menu</button>
            </div>
          </div>
        </section>

        <aside className="w-full md:w-[40%] lg:w-[35%] bg-white border-l border-gray-200 flex flex-col shrink-0">
          <div className="p-4 md:p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-xl md:text-2xl font-heading font-black uppercase italic tracking-tight">Current Deals</h2>
            <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">3 Available</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-4">
            <div className="bg-[#F4C94F] bg-opacity-10 border-2 border-dashed border-[#F4C94F] p-4 md:p-5 rounded-xl relative">
              <div className="absolute -top-3 left-4 bg-[#F4C94F] text-black text-[10px] font-black px-2 py-0.5 uppercase rounded">Limited Time</div>
              <div className="flex justify-between items-start mt-1">
                <div>
                  <h3 className="font-heading font-black text-lg md:text-xl leading-tight">EVERYDAY VALUE</h3>
                  <p className="text-sm text-gray-600">2 Regular Pizzas starting @ ₹99 each</p>
                </div>
                <div className="text-right">
                  <span className="text-xl md:text-2xl font-black text-[#E31837]">₹198</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 p-4 md:p-5 rounded-xl flex gap-4 hover:border-gray-300 transition-colors cursor-pointer group">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded-lg overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=300" alt="Paneer Pizza" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-3 h-3 border border-green-600 p-0.5 flex items-center justify-center">
                    <div className="w-full h-full bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">Vegetarian</span>
                </div>
                <h3 className="font-black text-base md:text-lg leading-none mt-1">Peppy Paneer</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">Paneer, Capsicum, Red Paprika...</p>
                <div className="mt-auto pt-2 flex items-center justify-between">
                  <span className="font-bold text-lg">₹459</span>
                  <button className="bg-white border-2 border-[#E31837] text-[#E31837] px-3 md:px-4 py-1 rounded font-black text-xs uppercase hover:bg-[#E31837] hover:text-white transition-colors">Add +</button>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 p-4 md:p-5 rounded-xl flex gap-4 hover:border-gray-300 transition-colors cursor-pointer group">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded-lg overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=300" alt="Chicken Pizza" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-3 h-3 border border-red-600 p-0.5 flex items-center justify-center">
                    <div className="w-full h-full bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase">Non-Veg</span>
                </div>
                <h3 className="font-black text-base md:text-lg leading-none mt-1">Chicken Dominator</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">Loaded with 4 types of chicken.</p>
                <div className="mt-auto pt-2 flex items-center justify-between">
                  <span className="font-bold text-lg">₹599</span>
                  <button className="bg-white border-2 border-[#E31837] text-[#E31837] px-3 md:px-4 py-1 rounded font-black text-xs uppercase hover:bg-[#E31837] hover:text-white transition-colors">Add +</button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 md:p-6 bg-gray-100 border-t border-gray-200 mt-auto">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Your Basket</p>
                <p className="text-sm font-bold">0 Items | ₹0.00</p>
              </div>
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-white bg-[#005596] flex items-center justify-center text-[10px] text-white font-bold z-10">UPI</div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-black flex items-center justify-center text-[10px] text-white font-bold">Pay</div>
              </div>
            </div>
            <button className="w-full bg-[#1A1A1A] text-white py-4 font-black uppercase tracking-widest text-sm opacity-50 cursor-not-allowed">View Cart</button>
          </div>
        </aside>
      </main>

      <footer className="h-auto md:h-12 py-2 md:py-0 bg-[#F4C94F] flex items-center px-4 md:px-8 shrink-0">
        <div className="flex flex-wrap gap-2 md:gap-8 items-center justify-center md:justify-start w-full overflow-hidden text-center md:text-left">
          <span className="text-[10px] font-black uppercase whitespace-nowrap">🌟 4.8 Rating on Google</span>
          <span className="text-[#B3933A] hidden md:inline">|</span>
          <span className="text-[10px] font-black uppercase whitespace-nowrap">🍕 50k+ Orders this month</span>
          <span className="text-[#B3933A] hidden md:inline">|</span>
          <span className="text-[10px] font-black uppercase whitespace-nowrap">📍 45 Outlets in your city</span>
          <span className="text-[#B3933A] hidden md:inline">|</span>
          <span className="text-[10px] font-black uppercase whitespace-nowrap">🛡️ Secure Payments</span>
          <div className="hidden md:flex ml-auto gap-4">
            <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">f</div>
            <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">X</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
