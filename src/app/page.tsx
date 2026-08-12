"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-oraxBlack text-oraxWhite selection:bg-oraxTeal">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-8 border-b border-gray-800">
        <div className="flex items-center gap-2">
          {/* Minimalist Orca/O Logo concept placeholder */}
          <div className="w-8 h-8 rounded-full bg-oraxWhite flex items-center justify-center overflow-hidden">
            <div className="w-6 h-6 bg-oraxBlack rounded-b-full"></div>
          </div>
          <h1 className="text-2xl font-extrabold tracking-widest">ORAX</h1>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          <a href="#" className="hover:text-oraxTeal transition">CLOTHING</a>
          <a href="#" className="hover:text-oraxTeal transition">GADGETS</a>
          <a href="#" className="hover:text-oraxTeal transition">ABOUT</a>
        </div>
        <button className="px-6 py-2 border border-oraxWhite rounded-full hover:bg-oraxWhite hover:text-oraxBlack transition font-medium">
          Cart (0)
        </button>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center px-6 py-32">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6"
        >
          Apex Style.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-oraxTeal">
            Unleashed Tech.
          </span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-2xl text-gray-400 text-lg mb-10"
        >
          Curated premium dropshipping collections. From sleek streetwear to the latest electronic gadgets, upgrade your ecosystem with ORAX.
        </motion.p>
        
        <div className="flex gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-oraxWhite text-oraxBlack font-bold rounded-full shadow-lg shadow-white/10"
          >
            Shop Apparel
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-transparent border border-gray-600 font-bold rounded-full hover:border-oraxWhite transition"
          >
            Explore Gadgets
          </motion.button>
        </div>
      </main>

      {/* Featured Grid */}
      <section className="px-8 pb-32 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="h-96 bg-gray-900 rounded-3xl p-8 flex flex-col justify-end group cursor-pointer overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
          <div className="z-20 transform transition duration-500 group-hover:translate-y-[-10px]">
            <h3 className="text-3xl font-bold mb-2">The Dark Tide Collection</h3>
            <p className="text-gray-400">Premium heavy-blend hoodies and tees.</p>
          </div>
        </div>
        <div className="h-96 bg-gray-900 rounded-3xl p-8 flex flex-col justify-end group cursor-pointer overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-t from-oraxTeal/40 to-transparent z-10"></div>
          <div className="z-20 transform transition duration-500 group-hover:translate-y-[-10px]">
            <h3 className="text-3xl font-bold mb-2">Next-Gen Audio</h3>
            <p className="text-gray-400">Wireless earbuds and smart accessories.</p>
          </div>
        </div>
      </section>
    </div>
  );
}