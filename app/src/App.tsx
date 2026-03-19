import { useEffect, useRef, useState } from 'react';
import { 
  Search, ShoppingCart, User, Menu, X,
  Zap, FileText, Headphones,
  Check, ArrowRight, Mail, Phone, Clock, MapPin,
  Package, CreditCard, RotateCcw, Star
} from 'lucide-react';
import './App.css';

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-ct-bg/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="w-full px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-ct-accent flex items-center justify-center">
              <span className="text-ct-bg font-bold text-sm">CT</span>
            </div>
            <span className="font-display font-bold text-ct-text tracking-wide">CellTech</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('catalog')} className="nav-link">Catalog</button>
            <button onClick={() => scrollToSection('quote')} className="nav-link">Quote</button>
            <button onClick={() => scrollToSection('support')} className="nav-link">Support</button>
            <button onClick={() => scrollToSection('dashboard')} className="nav-link">Account</button>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm text-ct-text-secondary hover:text-ct-text transition-colors">
              <ShoppingCart className="w-4 h-4" />
              <span className="font-mono text-xs">(0)</span>
            </button>
            <button className="flex items-center gap-2 text-sm text-ct-text-secondary hover:text-ct-text transition-colors">
              <User className="w-4 h-4" />
              <span>Login</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-ct-text"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-ct-bg/95 backdrop-blur-md border-t border-white/5">
          <div className="px-6 py-4 space-y-4">
            <button onClick={() => scrollToSection('catalog')} className="block w-full text-left nav-link py-2">Catalog</button>
            <button onClick={() => scrollToSection('quote')} className="block w-full text-left nav-link py-2">Quote</button>
            <button onClick={() => scrollToSection('support')} className="block w-full text-left nav-link py-2">Support</button>
            <button onClick={() => scrollToSection('dashboard')} className="block w-full text-left nav-link py-2">Account</button>
            <div className="pt-4 border-t border-white/10 flex items-center gap-6">
              <button className="flex items-center gap-2 text-sm text-ct-text-secondary">
                <ShoppingCart className="w-4 h-4" />
                <span>Cart (0)</span>
              </button>
              <button className="flex items-center gap-2 text-sm text-ct-text-secondary">
                <User className="w-4 h-4" />
                <span>Login</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="section-pinned flex items-center" style={{ zIndex: 10 }}>
      <div className="w-full px-6 lg:px-12 pt-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-4rem)]">
          {/* Left: Image */}
          <div 
            className={`relative transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-24'
            }`}
          >
            <div className="relative aspect-[3/4] max-w-lg mx-auto lg:mx-0">
              <img 
                src="/images/hero_phone_internals.jpg" 
                alt="Phone internals"
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-ct-bg/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right: Content */}
          <div className="flex flex-col justify-center">
            <h1 
              className={`heading-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-ct-text mb-6 transition-all duration-1000 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              PRECISION PARTS.<br />
              <span className="text-ct-accent">BUILT FOR VOLUME.</span>
            </h1>
            
            <p 
              className={`text-ct-text-secondary text-base lg:text-lg max-w-md mb-8 transition-all duration-1000 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Wholesale components for repair shops—OEM-grade, tested, and ready to ship.
            </p>

            {/* Search Bar */}
            <div 
              className={`relative max-w-md mb-8 transition-all duration-1000 delay-400 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ct-text-secondary" />
                <input 
                  type="text"
                  placeholder="Search by model, part number, or symptom..."
                  className="input-dark pl-12 pr-4 py-4 w-full"
                />
              </div>
            </div>

            {/* CTAs */}
            <div 
              className={`flex flex-wrap gap-4 mb-8 transition-all duration-1000 delay-500 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <button onClick={() => scrollToSection('catalog')} className="btn-primary">
                Browse Catalog
              </button>
              <button onClick={() => scrollToSection('quote')} className="btn-secondary">
                Request a Quote
              </button>
            </div>

            {/* Micro Stats */}
            <div 
              className={`flex flex-wrap gap-4 text-micro text-ct-text-secondary transition-all duration-1000 delay-600 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-ct-accent" />
                Same-day dispatch
              </span>
              <span className="flex items-center gap-2">
                <Package className="w-4 h-4 text-ct-accent" />
                MOQ-friendly
              </span>
              <span className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-ct-accent" />
                14-day returns
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Categories Section
function CategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    { name: 'DISPLAY ASSEMBLIES', image: '/images/category_display.jpg' },
    { name: 'BATTERY & POWER', image: '/images/category_battery.jpg' },
    { name: 'LOGIC & BOARDS', image: '/images/category_board.jpg' },
    { name: 'CAMERA MODULES', image: '/images/category_camera.jpg' },
  ];

  return (
    <section ref={sectionRef} id="categories" className="section-pinned flex items-center" style={{ zIndex: 20 }}>
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-screen">
          {/* Left: Heading */}
          <div 
            className={`lg:col-span-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-ct-text mb-4">
              BROWSE BY<br />
              <span className="text-ct-accent">MODULE</span>
            </h2>
            <p className="text-ct-text-secondary text-sm lg:text-base max-w-sm">
              Filter by device family, then drill into assemblies, cables, and shields.
            </p>
          </div>

          {/* Right: Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-4">
              {categories.map((category, index) => (
                <div 
                  key={category.name}
                  className={`category-tile aspect-square flex flex-col items-center justify-center p-6 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                >
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-24 h-24 lg:w-32 lg:h-32 object-contain mb-4 animate-drift"
                  />
                  <span className="text-micro text-ct-accent text-center">{category.name}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 text-right">
              <button className="link-arrow">
                View all categories <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Featured Products Section
function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filters = ['All', 'Screens', 'Batteries', 'Boards', 'Cameras'];
  
  const products = [
    { name: 'OLED Display Assembly', sku: 'DSP-001', price: '$89.00', moq: 5, stock: 'In Stock', image: '/images/product_screen.jpg', category: 'Screens' },
    { name: 'Li-Polymer Battery', sku: 'BAT-002', price: '$24.00', moq: 10, stock: 'In Stock', image: '/images/product_battery.jpg', category: 'Batteries' },
    { name: 'Charging Port Flex', sku: 'CHG-003', price: '$12.00', moq: 20, stock: 'Low Stock', image: '/images/product_charging.jpg', category: 'Boards' },
    { name: 'Rear Camera Module', sku: 'CAM-004', price: '$45.00', moq: 8, stock: 'In Stock', image: '/images/product_camera.jpg', category: 'Cameras' },
    { name: 'Power Button Flex', sku: 'PWR-005', price: '$8.00', moq: 25, stock: 'In Stock', image: '/images/product_power.jpg', category: 'Boards' },
    { name: 'Earpiece Speaker', sku: 'SPK-006', price: '$6.00', moq: 30, stock: 'In Stock', image: '/images/product_speaker.jpg', category: 'Boards' },
    { name: 'Logic Board', sku: 'BRD-007', price: '$199.00', moq: 3, stock: 'In Stock', image: '/images/category_board.jpg', category: 'Boards' },
    { name: 'Front Camera', sku: 'CAM-008', price: '$18.00', moq: 15, stock: 'Low Stock', image: '/images/category_camera.jpg', category: 'Cameras' },
  ];

  const filteredProducts = activeFilter === 'All' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <section ref={sectionRef} id="catalog" className="section-flowing py-20 lg:py-32" style={{ zIndex: 30 }}>
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div 
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-ct-text mb-2">
              IN-DEMAND <span className="text-ct-accent">PARTS</span>
            </h2>
            <p className="text-ct-text-secondary text-sm lg:text-base">
              High-rotation components with clear MOQ and stock status.
            </p>
          </div>
          
          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2 mt-6 lg:mt-0">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.sku}
              className={`product-card transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="aspect-square bg-ct-bg-secondary/50 p-4 flex items-center justify-center">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-micro text-ct-text-secondary">{product.sku}</span>
                  <span className={`badge ${product.stock === 'Low Stock' ? 'text-amber-400 bg-amber-400/10' : ''}`}>
                    {product.stock}
                  </span>
                </div>
                <h3 className="text-ct-text font-medium text-sm mb-1">{product.name}</h3>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-ct-accent font-semibold">{product.price}</span>
                  <span className="text-micro text-ct-text-secondary">MOQ: {product.moq}</span>
                </div>
                <button className="w-full py-2 rounded-lg text-sm font-medium transition-all duration-200 border border-ct-accent/30 text-ct-accent hover:bg-ct-accent/10">
                  Add to Quote
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="link-arrow">
            View full catalog <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// Checkout Section
function CheckoutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: User, text: 'Guest checkout available' },
    { icon: CreditCard, text: 'Net-30 for approved accounts' },
    { icon: FileText, text: 'Instant invoice + tracking' },
  ];

  return (
    <section ref={sectionRef} className="section-pinned flex items-center" style={{ zIndex: 40 }}>
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">
          {/* Left: Image */}
          <div 
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <img 
                src="/images/checkout_ui.jpg" 
                alt="Checkout UI"
                className="w-full h-full object-cover animate-drift"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ct-bg/40 to-transparent" />
            </div>
          </div>

          {/* Right: Content */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-ct-text mb-4">
              FAST<br />
              <span className="text-ct-accent">CHECKOUT</span>
            </h2>
            <p className="text-ct-text-secondary text-sm lg:text-base max-w-md mb-8">
              No surprises. MOQ, shipping, and tax calculated upfront—then pay securely.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-ct-accent/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-ct-accent" />
                  </div>
                  <span className="text-ct-text text-sm">{feature.text}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary">
              Start an Order
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Quote Section
function QuoteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="quote" className="section-pinned flex items-center bg-ct-bg-secondary" style={{ zIndex: 50 }}>
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">
          {/* Left: Form */}
          <div 
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-ct-text mb-4">
              BUILD A<br />
              <span className="text-ct-accent">QUOTE</span>
            </h2>
            <p className="text-ct-text-secondary text-sm lg:text-base max-w-md mb-8">
              Add items, set quantities, and send a request. We'll confirm stock and pricing within hours.
            </p>

            <div className="space-y-4 max-w-md">
              <div>
                <label className="text-micro text-ct-text-secondary mb-2 block">Email</label>
                <input type="email" placeholder="your@email.com" className="input-dark" />
              </div>
              <div>
                <label className="text-micro text-ct-text-secondary mb-2 block">Company</label>
                <input type="text" placeholder="Your company name" className="input-dark" />
              </div>
              <div>
                <label className="text-micro text-ct-text-secondary mb-2 block">Part numbers / notes</label>
                <textarea 
                  placeholder="Enter SKU codes or describe what you need..."
                  rows={4}
                  className="input-dark resize-none"
                />
              </div>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="btn-primary">Send Quote Request</button>
                <button className="btn-secondary">Download SKU list (CSV)</button>
              </div>
            </div>
          </div>

          {/* Right: Summary Card */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="dashboard-card p-6 animate-float">
              <h3 className="text-ct-text font-display font-semibold text-lg mb-6">Quote Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <img src="/images/product_screen.jpg" alt="" className="w-10 h-10 rounded object-cover" />
                    <div>
                      <p className="text-ct-text text-sm">Display Assembly</p>
                      <p className="text-micro text-ct-text-secondary">DSP-001</p>
                    </div>
                  </div>
                  <span className="text-ct-accent font-mono">× 12</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <img src="/images/product_battery.jpg" alt="" className="w-10 h-10 rounded object-cover" />
                    <div>
                      <p className="text-ct-text text-sm">Battery</p>
                      <p className="text-micro text-ct-text-secondary">BAT-002</p>
                    </div>
                  </div>
                  <span className="text-ct-accent font-mono">× 24</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-micro text-ct-text-secondary">
                  <Clock className="w-4 h-4" />
                  <span>Typical response: 2–4 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Quality Section
function QualitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    'Functional test on key assemblies',
    'Visual + fit check',
    'Anti-static packaging',
  ];

  const badges = ['ISO 9001', 'QC Check', 'Traceable Batches'];

  return (
    <section ref={sectionRef} className="section-pinned flex items-center" style={{ zIndex: 60 }}>
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">
          {/* Left: Image */}
          <div 
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <img 
                src="/images/testing_lab.jpg" 
                alt="Testing lab"
                className="w-full h-full object-cover animate-drift"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ct-bg/40 to-transparent" />
            </div>
          </div>

          {/* Right: Content */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-ct-text mb-4">
              LAB-VERIFIED<br />
              <span className="text-ct-accent">QUALITY</span>
            </h2>
            <p className="text-ct-text-secondary text-sm lg:text-base max-w-md mb-8">
              Every batch is function-tested, inspected, and packed to minimize DOA.
            </p>

            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-ct-accent flex-shrink-0" />
                  <span className="text-ct-text text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {badges.map((badge, index) => (
                <span key={index} className="text-micro px-3 py-2 rounded-lg bg-ct-accent/10 text-ct-accent border border-ct-accent/20">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Shipping Section
function ShippingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const metrics = [
    { value: '2–5', unit: 'days', label: 'Delivery' },
    { value: 'DDP', unit: '', label: 'Available' },
    { value: 'Batch', unit: '', label: 'Tracking' },
  ];

  return (
    <section ref={sectionRef} className="section-pinned flex items-center" style={{ zIndex: 70 }}>
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">
          {/* Left: Content */}
          <div 
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-ct-text mb-4">
              GLOBAL<br />
              <span className="text-ct-accent">DISPATCH</span>
            </h2>
            <p className="text-ct-text-secondary text-sm lg:text-base max-w-md mb-8">
              Consolidated packing, customs docs included, and tracked from warehouse to door.
            </p>

            <div className="grid grid-cols-3 gap-4">
              {metrics.map((metric, index) => (
                <div key={index} className="stat-card text-center">
                  <div className="text-ct-accent font-display font-bold text-2xl lg:text-3xl">
                    {metric.value}
                    <span className="text-lg">{metric.unit}</span>
                  </div>
                  <div className="text-micro text-ct-text-secondary mt-1">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Map */}
          <div 
            className={`relative transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden dashboard-card">
              <img 
                src="/images/shipping_map.jpg" 
                alt="Global shipping map"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Support Section
function SupportSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const links = [
    { text: 'Screen replacement guide', icon: FileText },
    { text: 'Battery calibration steps', icon: Zap },
    { text: 'Connector diagram PDF', icon: FileText },
    { text: 'Open a support ticket', icon: Headphones },
  ];

  return (
    <section ref={sectionRef} id="support" className="section-pinned flex items-center" style={{ zIndex: 80 }}>
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">
          {/* Left: Image */}
          <div 
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              <img 
                src="/images/teardown_guide.jpg" 
                alt="Teardown guide"
                className="w-full h-full object-cover animate-drift"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ct-bg/40 to-transparent" />
            </div>
          </div>

          {/* Right: Content */}
          <div 
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-ct-text mb-4">
              READY TO<br />
              <span className="text-ct-accent">INSTALL</span>
            </h2>
            <p className="text-ct-text-secondary text-sm lg:text-base max-w-md mb-8">
              Step-by-step guides, connector maps, and symptom checklists—so your team moves fast.
            </p>

            <div className="space-y-3">
              {links.map((link, index) => (
                <a 
                  key={index}
                  href="#"
                  className="flex items-center gap-3 p-3 rounded-lg bg-ct-bg-secondary/50 border border-white/5 hover:border-ct-accent/30 transition-all duration-200 group"
                >
                  <link.icon className="w-5 h-5 text-ct-accent" />
                  <span className="text-ct-text text-sm flex-1">{link.text}</span>
                  <ArrowRight className="w-4 h-4 text-ct-text-secondary group-hover:text-ct-accent transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Dashboard Section
function DashboardSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    'Reorder in two clicks',
    'Saved SKU lists',
    'Team permissions',
    'Spend summaries',
  ];

  return (
    <section ref={sectionRef} id="dashboard" className="section-pinned flex items-center" style={{ zIndex: 90 }}>
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen">
          {/* Left: Content */}
          <div 
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-ct-text mb-4">
              YOUR<br />
              <span className="text-ct-accent">OPERATION</span>
            </h2>
            <p className="text-ct-text-secondary text-sm lg:text-base max-w-md mb-8">
              Order history, saved lists, and team access—built for scale.
            </p>

            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-ct-accent flex-shrink-0" />
                  <span className="text-ct-text text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary">
              View Dashboard Demo
            </button>
          </div>

          {/* Right: Dashboard Image */}
          <div 
            className={`relative transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden dashboard-card animate-float">
              <img 
                src="/images/dashboard_ui.jpg" 
                alt="Dashboard UI"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      quote: "Parts arrive consistent and well-packed. That reduces comebacks.",
      author: "Repair Lead",
      location: "Midwest",
      metric: "Monthly reorder"
    },
    {
      quote: "Quote response is fast. We plan inventory around it.",
      author: "Ops Manager",
      location: "West Coast",
      metric: "500+ units/month"
    },
    {
      quote: "The guides cut training time for new techs.",
      author: "Shop Owner",
      location: "Southeast",
      metric: "12 technicians"
    },
    {
      quote: "MOQ flexibility lets us test new parts without big commitment.",
      author: "Procurement Lead",
      location: "Northeast",
      metric: "3 locations"
    },
    {
      quote: "Same-day dispatch keeps our turnaround tight.",
      author: "Service Manager",
      location: "Southwest",
      metric: "24hr repair"
    },
    {
      quote: "Quality control is consistent. Rarely see DOA issues.",
      author: "Technical Director",
      location: "Pacific Northwest",
      metric: "99.2% success"
    },
  ];

  return (
    <section ref={sectionRef} className="section-flowing py-20 lg:py-32" style={{ zIndex: 100 }}>
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div 
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl text-ct-text mb-2">
            TRUSTED BY <span className="text-ct-accent">SHOPS</span>
          </h2>
          <p className="text-ct-text-secondary text-sm lg:text-base">
            Teams that prioritize turnaround and consistency.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className={`testimonial-card transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-ct-accent text-ct-accent" />
                ))}
              </div>
              <p className="text-ct-text text-sm mb-4 leading-relaxed">"{testimonial.quote}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-ct-text text-sm font-medium">{testimonial.author}</p>
                  <p className="text-micro text-ct-text-secondary">{testimonial.location}</p>
                </div>
                <span className="badge">{testimonial.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Partners Section
function PartnersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const partners = [
    'Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Motorola'
  ];

  return (
    <section ref={sectionRef} className="section-flowing py-16 lg:py-24" style={{ zIndex: 110 }}>
      <div className="w-full px-6 lg:px-12">
        <div 
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-ct-text-secondary text-sm">
            Compatible with major device families
          </p>
        </div>

        <div className="border-y border-white/10 py-8">
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {partners.map((partner, index) => (
              <div 
                key={partner}
                className={`text-ct-text-secondary font-display font-semibold text-lg lg:text-xl opacity-50 hover:opacity-100 transition-all duration-500 ${
                  isVisible ? 'opacity-50 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {partner}
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-micro text-ct-text-secondary mt-6">
          OEM brands are trademarks of their respective owners.
        </p>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned flex items-center" style={{ zIndex: 120 }}>
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col items-center justify-center min-h-screen text-center">
          <h2 
            className={`heading-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-ct-text mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            STOCK YOUR<br />
            <span className="text-ct-accent">BENCH TODAY</span>
          </h2>
          
          <p 
            className={`text-ct-text-secondary text-base lg:text-lg max-w-md mb-10 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Get access to wholesale pricing, bulk quotes, and same-day dispatch.
          </p>

          <div 
            className={`flex flex-col sm:flex-row gap-4 max-w-md w-full mb-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="input-dark flex-1"
            />
            <button className="btn-primary whitespace-nowrap">
              Get Access
            </button>
          </div>

          <p 
            className={`text-micro text-ct-text-secondary transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            No minimum first order • Unsubscribe anytime
          </p>
        </div>
      </div>
    </section>
  );
}

// Footer Section
function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const links = {
    Catalog: ['All Parts', 'Screens', 'Batteries', 'Boards', 'Cameras'],
    Support: ['Guides', 'Diagrams', 'Tickets', 'FAQ'],
    Account: ['Dashboard', 'Orders', 'Quotes', 'Settings'],
    Legal: ['Terms', 'Privacy', 'Returns', 'Warranty'],
  };

  return (
    <footer ref={sectionRef} className="section-flowing py-16 lg:py-24 border-t border-white/5" style={{ zIndex: 130 }}>
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 mb-12">
          {/* Contact Info */}
          <div 
            className={`lg:col-span-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
            }`}
          >
            <h3 className="heading-display text-2xl text-ct-text mb-6">CONTACT</h3>
            <div className="space-y-4">
              <a href="mailto:sales@celltechdistributor.com" className="flex items-center gap-3 text-ct-text-secondary hover:text-ct-accent transition-colors">
                <Mail className="w-5 h-5" />
                <span className="text-sm">sales@celltechdistributor.com</span>
              </a>
              <a href="tel:+15550142200" className="flex items-center gap-3 text-ct-text-secondary hover:text-ct-accent transition-colors">
                <Phone className="w-5 h-5" />
                <span className="text-sm">+1 (555) 014-2200</span>
              </a>
              <div className="flex items-center gap-3 text-ct-text-secondary">
                <Clock className="w-5 h-5" />
                <span className="text-sm">Mon–Fri, 08:00–18:00 CST</span>
              </div>
              <div className="flex items-center gap-3 text-ct-text-secondary">
                <MapPin className="w-5 h-5" />
                <span className="text-sm">Austin, Texas</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {Object.entries(links).map(([category, items], catIndex) => (
                <div 
                  key={category}
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${catIndex * 100}ms` }}
                >
                  <h4 className="text-micro text-ct-text mb-4">{category}</h4>
                  <ul className="space-y-2">
                    {items.map((item) => (
                      <li key={item}>
                        <button 
                          onClick={() => {
                            if (category === 'Catalog') scrollToSection('catalog');
                            if (category === 'Support') scrollToSection('support');
                            if (category === 'Account') scrollToSection('dashboard');
                          }}
                          className="text-sm text-ct-text-secondary hover:text-ct-text transition-colors"
                        >
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-ct-accent flex items-center justify-center">
              <span className="text-ct-bg font-bold text-xs">CT</span>
            </div>
            <span className="text-ct-text-secondary text-sm">CellTech Distributor</span>
          </div>
          <p className="text-micro text-ct-text-secondary">
            © 2026 CellTech Distributor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="relative min-h-screen bg-ct-bg">
      {/* Global Overlays */}
      <div className="grid-overlay" />
      <div className="vignette-overlay" />
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <CategoriesSection />
        <ProductsSection />
        <CheckoutSection />
        <QuoteSection />
        <QualitySection />
        <ShippingSection />
        <SupportSection />
        <DashboardSection />
        <TestimonialsSection />
        <PartnersSection />
        <CTASection />
        <FooterSection />
      </main>
    </div>
  );
}

export default App;
