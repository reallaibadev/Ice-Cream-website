import React, { useState, useEffect, useContext, createContext, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  IceCream, 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Search,
  Plus,
  Minus,
  Trash2,
  Heart,
  ArrowRight,
  Send,
  MessageCircle,
  HelpCircle,
  // Using standard available icons to avoid export errors
  Share2, 
  Globe,
  Award
} from 'lucide-react';

// --- CONFIG & DATA ---
const COLORS = {
  primary: '#FF6B6B', // Strawberry Red
  secondary: '#FFD93D', // Mango Yellow
  accent: '#6BCB77', // Mint Green
  background: '#FFF5E4', // Creamy Vanilla
  text: '#2D2D2D'
};

const FLAVORS = [
  { id: 1, name: 'Velvet Vanilla', price: 5.50, rating: 4.8, category: 'Classic', image: '🍦', color: '#F3E5AB', desc: 'Premium bourbon vanilla bean with a creamy finish.' },
  { id: 2, name: 'Midnight Choco', price: 6.50, rating: 4.9, category: 'Premium', image: '🍫', color: '#4B2C20', desc: '70% dark Belgian chocolate with fudge swirls.' },
  { id: 3, name: 'Wild Strawberry', price: 5.75, rating: 4.7, category: 'Fruit', image: '🍓', color: '#FFB7B2', desc: 'Hand-picked organic strawberries and fresh cream.' },
  { id: 4, name: 'Minty Magic', price: 6.25, rating: 4.6, category: 'Classic', image: '🌿', color: '#B2F7EF', desc: 'Cool peppermint with chunky chocolate chips.' },
  { id: 5, name: 'Mango Tango', price: 6.00, rating: 4.9, category: 'Fruit', image: '🥭', color: '#FFD93D', desc: 'Alphonso mango puree for a tropical escape.' },
  { id: 6, name: 'Pistachio Dream', price: 7.00, rating: 4.5, category: 'Premium', image: '🥜', color: '#D4EFDF', desc: 'Roasted Sicilian pistachios with a hint of sea salt.' },
];

const BLOG_POSTS = [
  { id: 1, title: 'The Art of the Perfect Scoop', date: 'Oct 12, 2023', excerpt: 'Learn the professional techniques for serving ice cream at home.', author: 'Chef Gelato' },
  { id: 2, title: '10 Toppings to Try This Summer', date: 'Oct 05, 2023', excerpt: 'From balsamic glaze to honeycomb, elevate your dessert game.', author: 'Sarah Scoop' },
];

// --- CONTEXT ---
const ShopContext = createContext();

const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState('home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));
  
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <ShopContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQty, cartTotal, cartCount,
      page, setPage, loading 
    }}>
      {children}
    </ShopContext.Provider>
  );
};

// --- REUSABLE COMPONENTS ---

const SectionHeading = ({ title, subtitle, centered = true }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold mb-4"
      style={{ color: COLORS.text }}
    >
      {title}
    </motion.h2>
    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-gray-600 text-lg max-w-2xl mx-auto"
    >
      {subtitle}
    </motion.p>
  </div>
);

const CustomButton = ({ children, onClick, variant = 'primary', className = '' }) => {
  const variants = {
    primary: { bg: COLORS.primary, text: 'white' },
    secondary: { bg: COLORS.secondary, text: COLORS.text },
    outline: { bg: 'transparent', text: COLORS.text, border: `2px solid ${COLORS.primary}` }
  };
  
  const current = variants[variant] || variants.primary;
  
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-8 py-4 rounded-full font-bold shadow-lg transition-all flex items-center justify-center gap-2 ${className}`}
      style={{ 
        backgroundColor: current.bg, 
        color: current.text,
        border: current.border || 'none'
      }}
    >
      {children}
    </motion.button>
  );
};

const DripDivider = () => (
  <div className="relative w-full overflow-hidden leading-[0] transform translate-y-[-1px]">
    <svg className="relative block w-full h-12" viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5,73.84-4.36,147.54,16.88,218.2,35.26,69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill={COLORS.background}></path>
    </svg>
  </div>
);

// --- PAGES ---

const Home = () => {
  const { setPage, addToCart } = useContext(ShopContext);
  return (
    <div className="pt-20">
      <section className="min-h-[90vh] flex flex-col md:flex-row items-center justify-between px-6 md:px-20 relative overflow-hidden">
        <div className="md:w-1/2 z-10 text-center md:text-left">
          <motion.h1 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-black mb-6 leading-tight"
          >
            Taste the <span style={{ color: COLORS.primary }}>Magic</span> <br/>
            of Real Cream.
          </motion.h1>
          <motion.p 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-700 mb-8 max-w-lg"
          >
            Handcrafted artisanal ice cream made with organic ingredients and a whole lot of love. Every scoop is a journey.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <CustomButton onClick={() => setPage('shop')}>Order Now</CustomButton>
            <CustomButton variant="outline" onClick={() => setPage('flavors')}>Explore Flavors</CustomButton>
          </div>
        </div>

        <div className="md:w-1/2 relative mt-12 md:mt-0">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-[200px] md:text-[350px] drop-shadow-2xl text-center select-none"
          >
            🍦
          </motion.div>
          {['🍓', '🍫', '🍒', '🍪'].map((emoji, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -30, 0], opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
              className="absolute text-4xl"
              style={{ 
                top: `${20 + (i * 20)}%`, 
                left: `${10 + (i * 25)}%`,
                zIndex: 0
              }}
            >
              {emoji}
            </motion.div>
          ))}
        </div>
      </section>

      <DripDivider />

      <section className="py-20 px-6 md:px-20 bg-white">
        <SectionHeading 
          title="Crowd Favorites" 
          subtitle="Our most-loved creations that keep people coming back for more." 
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FLAVORS.slice(0, 3).map((flavor) => (
            <motion.div
              key={flavor.id}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl text-center relative overflow-hidden group shadow-xl"
              style={{ backgroundColor: `${flavor.color}40` }}
            >
              <div className="text-8xl mb-6 group-hover:scale-110 transition-transform duration-300">{flavor.image}</div>
              <h3 className="text-2xl font-bold mb-2">{flavor.name}</h3>
              <p className="text-gray-600 mb-4">{flavor.desc}</p>
              <div className="flex items-center justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < 4 ? COLORS.secondary : 'none'} stroke={COLORS.secondary} />
                ))}
              </div>
              <CustomButton onClick={() => addToCart(flavor)} className="w-full">Add to Cart - ${flavor.price.toFixed(2)}</CustomButton>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

const About = () => (
  <div className="pt-32 px-6 md:px-20 min-h-screen">
    <SectionHeading title="Our Story" subtitle="A journey of cream, sugar, and passion." />
    <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
      <div className="md:w-1/2">
        <div className="bg-white p-4 rounded-[40px] shadow-2xl rotate-2">
          <div className="bg-gray-100 rounded-[30px] h-[400px] flex items-center justify-center text-9xl">🍨</div>
        </div>
      </div>
      <div className="md:w-1/2">
        <h3 className="text-3xl font-bold mb-6" style={{ color: COLORS.primary }}>Founded in a Kitchen, Built on Dreams</h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Scoop Bliss started in a small apartment kitchen back in 2015. Our founder, Elena, believed that ice cream shouldn't just be a dessert—it should be an experience.
        </p>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-2xl shadow-md border-b-4" style={{ borderColor: COLORS.accent }}>
            <h4 className="font-bold text-2xl mb-1">100%</h4>
            <p className="text-sm text-gray-500">Natural Ingredients</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md border-b-4" style={{ borderColor: COLORS.secondary }}>
            <h4 className="font-bold text-2xl mb-1">50+</h4>
            <p className="text-sm text-gray-500">Unique Flavors</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Flavors = () => {
  const { addToCart } = useContext(ShopContext);
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Classic', 'Premium', 'Fruit'];
  
  const filtered = filter === 'All' ? FLAVORS : FLAVORS.filter(f => f.category === filter);

  return (
    <div className="pt-32 px-6 md:px-20 min-h-screen pb-20">
      <SectionHeading title="Flavor Galaxy" subtitle="Explore our wide range of handcrafted flavors." />
      
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${filter === cat ? 'bg-[#FF6B6B] text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map(flavor => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={flavor.id}
              className="bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow flex flex-col"
            >
              <div className="h-48 flex items-center justify-center text-7xl rounded-2xl mb-4" style={{ backgroundColor: `${flavor.color}20` }}>
                {flavor.image}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{flavor.name}</h3>
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-500">{flavor.category}</span>
                </div>
                <p className="text-gray-500 text-sm mb-4">{flavor.desc}</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-2xl font-black text-[#FF6B6B]">${flavor.price.toFixed(2)}</span>
                <button 
                  onClick={() => addToCart(flavor)}
                  className="p-3 bg-[#6BCB77] text-white rounded-xl hover:scale-110 active:scale-95 transition-transform"
                >
                  <Plus size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Shop = () => {
  const { cart, updateQty, removeFromCart, cartTotal, setPage } = useContext(ShopContext);

  if (cart.length === 0) {
    return (
      <div className="pt-40 text-center px-6 min-h-screen">
        <div className="text-9xl mb-8">🛒</div>
        <h2 className="text-3xl font-bold mb-4">Your cart is empty!</h2>
        <p className="text-gray-600 mb-8">It looks like you haven't added any magic yet.</p>
        <CustomButton onClick={() => setPage('flavors')} className="mx-auto">Go to Flavors</CustomButton>
      </div>
    );
  }

  return (
    <div className="pt-32 px-6 md:px-20 min-h-screen pb-20">
      <SectionHeading title="Your Order" subtitle="Double check your sweets before checkout." />
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3 space-y-6">
          {cart.map(item => (
            <motion.div 
              layout
              key={item.id} 
              className="bg-white p-6 rounded-3xl shadow-lg flex items-center gap-6"
            >
              <div className="text-5xl w-24 h-24 flex items-center justify-center bg-gray-50 rounded-2xl">
                {item.image}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="text-gray-500">${item.price.toFixed(2)} / scoop</p>
              </div>
              <div className="flex items-center gap-4 bg-gray-100 p-2 rounded-2xl">
                <button onClick={() => updateQty(item.id, -1)} className="p-2 hover:text-[#FF6B6B]"><Minus size={18} /></button>
                <span className="font-bold w-4 text-center">{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} className="p-2 hover:text-[#FF6B6B]"><Plus size={18} /></button>
              </div>
              <div className="text-right min-w-[80px]">
                <p className="font-bold text-xl">${(item.price * item.qty).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 mt-1"><Trash2 size={16} /></button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="lg:w-1/3">
          <div className="bg-white p-8 rounded-3xl shadow-xl sticky top-32">
            <h3 className="text-2xl font-bold mb-6">Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-bold">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery</span>
                <span className="text-green-500 font-bold">FREE</span>
              </div>
              <div className="border-t pt-4 flex justify-between">
                <span className="text-xl font-bold">Total</span>
                <span className="text-xl font-black text-[#FF6B6B]">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            <CustomButton className="w-full py-5" onClick={() => {}}>
              Checkout Now <ChevronRight size={20} />
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};

const Blog = () => (
  <div className="pt-32 px-6 md:px-20 min-h-screen pb-20">
    <SectionHeading title="Scoop News" subtitle="The latest updates, recipes, and sweet tips." />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {BLOG_POSTS.map(post => (
        <motion.div key={post.id} whileHover={{ y: -5 }} className="group cursor-pointer">
          <div className="h-64 bg-gray-100 rounded-[40px] mb-6 flex items-center justify-center text-8xl transition-all group-hover:scale-105">
            {post.id === 1 ? '🥄' : '🍓'}
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <span className="flex items-center gap-1">By {post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
          <h3 className="text-3xl font-black mb-4 group-hover:text-[#FF6B6B] transition-colors">{post.title}</h3>
          <p className="text-gray-600 mb-6">{post.excerpt}</p>
          <button className="flex items-center gap-2 font-bold text-[#FF6B6B]">Read More <ArrowRight size={18} /></button>
        </motion.div>
      ))}
    </div>
  </div>
);

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="pt-32 px-6 md:px-20 min-h-screen pb-20">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/2">
          <SectionHeading centered={false} title="Get In Touch" subtitle="Questions about flavors? We're here to help." />
          <div className="space-y-6">
            {[
              { icon: MapPin, text: "123 Vanilla Lane, Creamy City" },
              { icon: Phone, text: "+1 (555) SCOOP-IT" },
              { icon: Mail, text: "hello@scoopbliss.com" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="p-4 rounded-2xl bg-[#FFD93D40] group-hover:bg-[#FFD93D] transition-colors">
                  <item.icon size={24} className="text-[#2D2D2D]" />
                </div>
                <span className="text-lg font-medium text-gray-700">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:w-1/2 w-full">
          <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[50px] shadow-2xl space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <input type="text" placeholder="Name" className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-[#FF6B6B]" required />
              <input type="email" placeholder="Email" className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-[#FF6B6B]" required />
            </div>
            <textarea placeholder="Message" rows={4} className="w-full p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-[#FF6B6B] resize-none" required />
            <CustomButton className="w-full py-5">
              {submitted ? "Message Sent! ✨" : "Send Message"} <Send size={20} />
            </CustomButton>
          </form>
        </div>
      </div>
    </div>
  );
};

const FAQ = () => (
  <div className="pt-32 px-6 md:px-20 min-h-screen pb-20">
    <SectionHeading title="Questions?" subtitle="Everything you need to know about Scoop Bliss." />
    <div className="max-w-3xl mx-auto space-y-4">
      {[
        { q: "Is your ice cream dairy-free?", a: "We offer coconut-milk based vegan flavors! Check the 'Fruit' tag." },
        { q: "Do you ship nationwide?", a: "Yes! We use dry ice to ensure your scoops arrive frozen within 2 days." },
        { q: "Can I host a party at your shop?", a: "Absolutely. We love parties! Use the contact form to inquire." }
      ].map((item, i) => (
        <details key={i} className="group bg-white rounded-3xl shadow-md p-6">
          <summary className="font-bold text-xl cursor-pointer list-none flex justify-between items-center">
            {item.q}
            <Plus size={20} className="group-open:rotate-45 transition-transform" />
          </summary>
          <p className="mt-4 text-gray-600 leading-relaxed">{item.a}</p>
        </details>
      ))}
    </div>
  </div>
);

// --- MAIN LAYOUT ---

const Navbar = () => {
  const { cartCount, page, setPage } = useContext(ShopContext);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'flavors', label: 'Flavors' },
    { id: 'about', label: 'Our Story' },
    { id: 'blog', label: 'News' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-lg py-3' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div onClick={() => setPage('home')} className="flex items-center gap-2 cursor-pointer group">
          <div className="bg-[#FF6B6B] p-2 rounded-xl text-white group-hover:rotate-12 transition-transform">
            <IceCream size={24} />
          </div>
          <span className="text-2xl font-black tracking-tight" style={{ color: COLORS.text }}>SCOOP BLISS</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`font-bold transition-colors relative group ${page === item.id ? 'text-[#FF6B6B]' : 'text-gray-600 hover:text-[#FF6B6B]'}`}
            >
              {item.label}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-[#FF6B6B] transition-all duration-300 ${page === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setPage('shop')} className="relative p-3 bg-white shadow-md rounded-full text-gray-700 hover:scale-110 transition-all">
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#FF6B6B] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white mt-4 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => { setPage(item.id); setMobileMenuOpen(false); }}
                  className={`text-left text-xl font-bold p-2 ${page === item.id ? 'text-[#FF6B6B]' : 'text-gray-600'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  const { setPage } = useContext(ShopContext);
  return (
    <footer className="bg-white pt-20 pb-10 px-6 md:px-20 border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-[#FF6B6B] p-2 rounded-xl text-white"><IceCream size={24} /></div>
            <span className="text-2xl font-black">SCOOP BLISS</span>
          </div>
          <p className="text-gray-500">Premium artisanal moments since 2015.</p>
        </div>
        
        <div>
          <h4 className="font-black text-lg mb-6">Explore</h4>
          <ul className="space-y-4 text-gray-500">
            <li><button onClick={() => setPage('home')}>Home</button></li>
            <li><button onClick={() => setPage('flavors')}>Flavors</button></li>
            <li><button onClick={() => setPage('shop')}>Shop</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-black text-lg mb-6">Support</h4>
          <ul className="space-y-4 text-gray-500">
            <li><button onClick={() => setPage('contact')}>Contact Us</button></li>
            <li><button>Privacy Policy</button></li>
          </ul>
        </div>
        
        <div className="flex gap-4">
          <div className="p-4 bg-gray-100 rounded-full hover:bg-[#FF6B6B] hover:text-white transition-colors cursor-pointer"><Share2 size={24} /></div>
          <div className="p-4 bg-gray-100 rounded-full hover:bg-[#FF6B6B] hover:text-white transition-colors cursor-pointer"><Globe size={24} /></div>
          <div className="p-4 bg-gray-100 rounded-full hover:bg-[#FF6B6B] hover:text-white transition-colors cursor-pointer"><Award size={24} /></div>
        </div>
      </div>
      <div className="text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Scoop Bliss Creamery.
      </div>
    </footer>
  );
};

const LoadingScreen = () => (
  <div className="fixed inset-0 z-[100] bg-[#FFF5E4] flex flex-col items-center justify-center">
    <motion.div
      animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="text-9xl mb-8"
    >
      🍦
    </motion.div>
    <div className="w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
      <motion.div initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 2 }} className="h-full bg-[#FF6B6B]" />
    </div>
  </div>
);

const AppContent = () => {
  const { page, loading } = useContext(ShopContext);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  const renderPage = () => {
    switch(page) {
      case 'home': return <Home />;
      case 'about': return <About />;
      case 'flavors': return <Flavors />;
      case 'shop': return <Shop />;
      case 'blog': return <Blog />;
      case 'contact': return <Contact />;
      case 'faq': return <FAQ />;
      default: return <Home />;
    }
  };

  return (
    <div style={{ backgroundColor: COLORS.background }}>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      <Navbar />
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}