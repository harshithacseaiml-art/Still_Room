import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleCheck, Leaf, LockKeyhole, Menu, Minus, Plus, Search, ShoppingBag,
  SlidersHorizontal, Sparkles, Truck, X,
} from 'lucide-react';

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  gallery: string[];
  colors: string[];
  stock: number;
  badge?: string;
};
type CartLine = { productId: string; quantity: number; color: string };
type Order = {
  id: string;
  customer: string;
  email: string;
  address: string;
  items: CartLine[];
  total: number;
  status: 'Confirmed' | 'Preparing' | 'On its way' | 'Delivered';
  createdAt: string;
};
type ProductDraft = { name: string; category: string; price: string; stock: string; image: string };

const initialProducts: Product[] = [
  {
    id: 'morrow-vase', name: 'Morrow stoneware vase', category: 'Ceramics', price: 64,
    description: 'A quietly sculptural vessel, shaped by hand and finished in a soft, chalky glaze. Made to hold the one branch you found on your walk home.',
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1000&q=85',
    gallery: ['https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1000&q=85', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=85'],
    colors: ['Chalk', 'Oat', 'Moss'], stock: 8, badge: 'Bestseller',
  },
  {
    id: 'slow-morning-cup', name: 'Slow morning cup', category: 'Ceramics', price: 32,
    description: 'Your new everyday ritual, in a cup. Wheel-thrown stoneware with a generous handle and a warm, speckled finish.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=85',
    gallery: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=85', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85'],
    colors: ['Oat', 'Clay', 'Ink'], stock: 12,
  },
  {
    id: 'cloud-throw', name: 'Cloud cotton throw', category: 'Textiles', price: 118,
    description: 'The kind of soft you reach for without thinking. Woven from breathable, responsibly sourced cotton with a relaxed, lived-in texture.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
    gallery: ['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85'],
    colors: ['Natural', 'Olive', 'Terracotta'], stock: 5, badge: 'Small batch',
  },
  {
    id: 'still-life-bowl', name: 'Still life serving bowl', category: 'Ceramics', price: 48,
    description: 'An imperfectly perfect centrepiece for the table. Each bowl is hand-finished, so no two have exactly the same character.',
    image: 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1000&q=85',
    gallery: ['https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1000&q=85', 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1000&q=85'],
    colors: ['Limestone', 'Oat'], stock: 0, badge: 'Sold out',
  },
  {
    id: 'everywhere-tote', name: 'Everywhere market tote', category: 'Everyday', price: 42,
    description: 'Room for the market, the library and everything in between. Cut from sturdy organic cotton canvas and made to be used every day.',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85',
    gallery: ['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85', 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=85'],
    colors: ['Natural', 'Ink'], stock: 18,
  },
  {
    id: 'evening-candle', name: 'Evening, soy candle', category: 'Everyday', price: 38,
    description: 'A little cue to call the day done. Notes of cedar, soft fig and the first minute after rain, poured into a reusable ceramic vessel.',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85',
    gallery: ['https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85', 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1000&q=85'],
    colors: ['Cedar & fig', 'Hinoki'], stock: 7, badge: 'Just in',
  },
];

const categories = ['All objects', 'Ceramics', 'Textiles', 'Everyday'];
const money = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
const readStored = <T,>(key: string, fallback: T): T => {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) as T : fallback;
};

function App() {
  const [products, setProducts] = useState<Product[]>(() => readStored('stillroom-products', initialProducts));
  const [cart, setCart] = useState<CartLine[]>(() => readStored('stillroom-cart', []));
  const [orders, setOrders] = useState<Order[]>(() => readStored('stillroom-orders', []));
  const [view, setView] = useState<'shop' | 'admin'>('shop');
  const [category, setCategory] = useState('All objects');
  const [sort, setSort] = useState('Featured');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [confirmation, setConfirmation] = useState<Order | null>(null);
  const [paymentFailed, setPaymentFailed] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => { localStorage.setItem('stillroom-products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('stillroom-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('stillroom-orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) =>
      (category === 'All objects' || product.category === category)
      && `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase()),
    );
    if (sort === 'Price: low to high') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'Price: high to low') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'Name: A to Z') filtered.sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [products, category, query, sort]);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (products.find((p) => p.id === item.productId)?.price ?? 0) * item.quantity, 0);
  const cartProducts = cart.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{ product, line }] : [];
  });

  function showProduct(product: Product) {
    setSelected(product);
    setSelectedColor(product.colors[0] ?? '');
    setGalleryIndex(0);
  }
  function addToCart(product: Product, color: string) {
    if (product.stock < 1) return;
    setCart((items) => {
      const found = items.find((item) => item.productId === product.id && item.color === color);
      return found
        ? items.map((item) => item === found ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item)
        : [...items, { productId: product.id, quantity: 1, color }];
    });
    setSelected(null);
    setCartOpen(true);
    setToast(`${product.name} added to your bag`);
  }
  function updateQuantity(productId: string, color: string, delta: number) {
    const stock = products.find((item) => item.id === productId)?.stock ?? 0;
    setCart((items) => items.map((item) => item.productId === productId && item.color === color
      ? { ...item, quantity: Math.min(stock, item.quantity + delta) } : item).filter((item) => item.quantity > 0));
  }
  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (paymentFailed) return;
    const form = new FormData(event.currentTarget);
    const order: Order = {
      id: `SR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      customer: String(form.get('name')), email: String(form.get('email')), address: String(form.get('address')),
      items: cart, total: cartTotal, status: 'Confirmed', createdAt: new Date().toLocaleDateString(),
    };
    setOrders((items) => [order, ...items]);
    setProducts((items) => items.map((product) => {
      const ordered = cart.filter((line) => line.productId === product.id).reduce((sum, line) => sum + line.quantity, 0);
      return ordered ? { ...product, stock: Math.max(product.stock - ordered, 0) } : product;
    }));
    setCart([]);
    setConfirmation(order);
    setCheckoutOpen(false);
    setPaymentFailed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function addProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const draft: ProductDraft = {
      name: String(data.get('name')), category: String(data.get('category')),
      price: String(data.get('price')), stock: String(data.get('stock')), image: String(data.get('image')),
    };
    const image = draft.image || 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1000&q=85';
    const product: Product = {
      id: `object-${Date.now()}`, name: draft.name, category: draft.category, price: Number(draft.price),
      description: 'A thoughtful new addition to the Stillroom collection, made for everyday rituals.',
      image, gallery: [image], colors: ['Natural'], stock: Number(draft.stock),
    };
    setProducts((items) => [product, ...items]);
    event.currentTarget.reset();
    setToast('Your new object is now in the collection');
  }
  function updateOrder(id: string) {
    const progression: Order['status'][] = ['Confirmed', 'Preparing', 'On its way', 'Delivered'];
    setOrders((items) => items.map((order) => order.id === id
      ? { ...order, status: progression[Math.min(progression.indexOf(order.status) + 1, progression.length - 1)] }
      : order));
  }

  const closeModals = () => { setSelected(null); setCartOpen(false); setCheckoutOpen(false); setConfirmation(null); };
  useEffect(() => {
    if (!selected && !cartOpen && !checkoutOpen && !confirmation) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') closeModals(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected, cartOpen, checkoutOpen, confirmation]);

  return (
    <div className="app-shell">
      <div className="announcement"><span>Considered things for everyday living</span><span className="announcement-right">Free shipping on orders over $100 <ArrowUpRight size={13} /></span></div>
      <header className="site-header">
        <button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation"><Menu size={21} /></button>
        <nav className={`main-nav ${mobileMenu ? 'nav-open' : ''}`} aria-label="Main navigation">
          <button className={view === 'shop' ? 'nav-link active' : 'nav-link'} onClick={() => { setView('shop'); setMobileMenu(false); }}>Shop</button>
          <a className="nav-link" href="#story" onClick={() => setMobileMenu(false)}>Our story</a>
          <a className="nav-link" href="#journal" onClick={() => setMobileMenu(false)}>Journal</a>
        </nav>
        <button className="wordmark" onClick={() => { setView('shop'); setConfirmation(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label="Stillroom home">stillroom<span className="wordmark-period">.</span></button>
        <div className="header-actions">
          <button className="icon-button search-trigger" aria-label="Search products" onClick={() => { setSearchOpen(!searchOpen); setView('shop'); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }}><Search size={19} /></button>
          <button className="icon-button bag-trigger" aria-label={`Open shopping bag, ${cartCount} items`} onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span className="bag-count">{cartCount}</span></button>
        </div>
      </header>
      {searchOpen && view === 'shop' && <div className="search-bar"><Search size={17} /><input autoFocus aria-label="Search the collection" placeholder="Search something lovely…" value={query} onChange={(e) => setQuery(e.target.value)} /><button className="icon-button" aria-label="Close search" onClick={() => { setSearchOpen(false); setQuery(''); }}><X size={17} /></button></div>}

      {view === 'admin' ? (
        <main className="admin-page page-wrap">
          <button className="back-link" onClick={() => setView('shop')}><ArrowLeft size={16} /> Back to the store</button>
          <div className="admin-heading"><div><p className="eyebrow">THE MAKER'S DESK</p><h1>Good things,<br /><em>in good hands.</em></h1></div><div className="admin-stats"><span>{products.length}<small>Objects</small></span><span>{orders.length}<small>Orders</small></span></div></div>
          <div className="admin-layout">
            <section className="admin-panel">
              <div className="panel-title"><span className="section-index">01</span><h2>Add to the collection</h2></div>
              <form className="admin-form" onSubmit={addProduct}>
                <label>Object name<input name="name" required placeholder="e.g. Sunday morning mug" /></label>
                <div className="form-row">
                  <label>Category<select name="category"><option>Ceramics</option><option>Textiles</option><option>Everyday</option></select></label>
                  <label>Price (USD)<input name="price" type="number" min="1" required placeholder="48" /></label>
                </div>
                <div className="form-row">
                  <label>Stock on hand<input name="stock" type="number" min="0" required placeholder="12" /></label>
                  <label>Image URL <span className="label-optional">optional</span><input name="image" type="url" placeholder="https://…" /></label>
                </div>
                <button className="button button-dark full-button" type="submit">Add object <Plus size={16} /></button>
              </form>
            </section>
            <section className="admin-panel order-panel">
              <div className="panel-title"><span className="section-index">02</span><h2>Recent orders</h2></div>
              {orders.length === 0 ? <div className="admin-empty"><ShoppingBag size={22} /><p>No orders just yet.</p><span>When someone finds their new favourite, it’ll show up here.</span></div> : (
                <div className="order-list">{orders.map((order) => (
                  <article className="order-row" key={order.id}>
                    <div className="order-info"><strong>{order.customer}</strong><span>{order.id} · {order.createdAt}</span><small>{order.items.reduce((sum, item) => sum + item.quantity, 0)} pieces · {money(order.total)}</small></div>
                    <div className="order-action"><span className={`status-pill status-${order.status.toLowerCase().replaceAll(' ', '-')}`}>{order.status}</span><button className="text-button" onClick={() => updateOrder(order.id)} disabled={order.status === 'Delivered'}>{order.status === 'Delivered' ? 'Complete' : 'Move along'} <ArrowRight size={13} /></button></div>
                  </article>
                ))}</div>
              )}
            </section>
          </div>
        </main>
      ) : confirmation ? (
        <main className="confirmation-page page-wrap">
          <button className="back-link" onClick={() => setConfirmation(null)}><ArrowLeft size={16} /> Back to the store</button>
          <div className="confirmation-card">
            <div className="confirmation-icon"><Check size={26} /></div><p className="eyebrow">IT'S A GOOD DAY FOR THE POST</p>
            <h1>Thank you,<br /><em>{confirmation.customer.split(' ')[0]}.</em></h1>
            <p className="confirmation-copy">Your order is in good hands. We’ve sent the details to <strong>{confirmation.email}</strong>.</p>
            <div className="tracking-box"><div className="tracking-top"><span>ORDER {confirmation.id}</span><span>{money(confirmation.total)}</span></div>
              <div className="tracking-steps">{(['Confirmed', 'Preparing', 'On its way', 'Delivered'] as const).map((step, index) => {
                const current = ['Confirmed', 'Preparing', 'On its way', 'Delivered'].indexOf(confirmation.status);
                return <div className={`tracking-step ${index <= current ? 'step-done' : ''}`} key={step}><span className="step-dot">{index < current ? <Check size={12} /> : index + 1}</span><span>{step}</span></div>;
              })}</div>
              <p className="tracking-address"><Truck size={15} /> On its way to {confirmation.address}</p>
            </div>
            <button className="button button-dark" onClick={() => { setConfirmation(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Keep exploring <ArrowRight size={16} /></button>
          </div>
        </main>
      ) : (
        <main>
          <section className="hero page-wrap">
            <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> MADE FOR YOUR EVERYDAY</p>
              <h1>Make room<br />for <em>slower.</em></h1>
              <p className="hero-intro">Thoughtful objects, made in small batches, for the little rituals that make a day yours.</p>
              <a className="button button-dark hero-button" href="#collection">Find your everyday <ArrowRight size={16} /></a>
              <div className="hero-footnote"><span className="footnote-line" /> A softer kind of home, since 2024</div>
            </div>
            <div className="hero-visual">
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1500&q=90" alt="Sunlit, thoughtfully styled living room in warm neutral tones" />
              <div className="hero-image-note"><span>THE SLOW LIVING EDIT</span><span>01 — 06</span></div>
              <div className="hero-stamp"><span>LESS,</span><span>BUT</span><span>LOVELY.</span><Sparkles size={16} /></div>
            </div>
            <a className="scroll-cue" href="#collection"><span>SCROLL A LITTLE</span><ArrowDown size={14} /></a>
          </section>

          <section className="values-strip" id="story"><div className="values-inner page-wrap">
            <span className="values-intro">A little more intention.<br /><em>A lot more feeling.</em></span>
            <div className="value-item"><span className="value-icon"><Leaf size={17} /></span><span>Made in small batches<small>Fewer, better things</small></span></div>
            <div className="value-item"><span className="value-icon"><Sparkles size={17} /></span><span>Made to be kept<small>Materials with meaning</small></span></div>
            <div className="value-item"><span className="value-icon"><Truck size={17} /></span><span>Thoughtful delivery<small>Easy on your doorstep</small></span></div>
          </div></section>

          <section className="collection-section page-wrap" id="collection">
            <div className="section-heading"><div><p className="eyebrow">OBJECTS WITH A LITTLE SOUL</p><h2>The everyday <em>edit.</em></h2></div><p className="section-aside">Keep the things that make<br />ordinary days feel a bit more yours.</p></div>
            <div className="collection-toolbar">
              <div className="category-list" role="group" aria-label="Filter by category">{categories.map((item) => <button key={item} className={`category-button ${category === item ? 'category-active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
              <div className="toolbar-right">{searchOpen && <span className="result-count">{visibleProducts.length} objects</span>}<label className="sort-control"><SlidersHorizontal size={15} /><span className="sr-only">Sort products</span><select aria-label="Sort products" value={sort} onChange={(e) => setSort(e.target.value)}><option>Featured</option><option>Price: low to high</option><option>Price: high to low</option><option>Name: A to Z</option></select><ChevronDown size={14} /></label></div>
            </div>
            {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}>
              <button className="product-image-button" onClick={() => showProduct(product)} aria-label={`View ${product.name}`}>
                <img src={product.image} alt={product.name} loading="lazy" />
                {(product.badge || product.stock === 0) && <span className={`product-badge ${product.stock === 0 ? 'badge-muted' : ''}`}>{product.stock === 0 ? 'Sold out' : product.badge}</span>}
                <span className="quick-view">Take a closer look <ArrowUpRight size={14} /></span>
              </button>
              <div className="product-meta"><div><h3>{product.name}</h3><span>{product.category} · {product.colors.slice(0, 2).join(', ')}</span></div><strong>{money(product.price)}</strong></div>
            </article>)}</div> : <div className="no-results"><Search size={22} /><h3>Nothing found, just yet.</h3><p>Try a different search or browse all of our objects.</p><button className="text-button" onClick={() => { setQuery(''); setCategory('All objects'); }}>Show me everything <ArrowRight size={14} /></button></div>}
          </section>

          <section className="story-section page-wrap" id="journal">
            <div className="story-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85" alt="Warm living room with carefully collected natural materials" loading="lazy" /><span className="story-caption">AN EXERCISE IN NOTICING</span></div>
            <div className="story-copy"><p className="eyebrow">A NOTE FROM US</p><h2>Good things<br />take <em>their time.</em></h2><p>We think a home is less about having it all figured out, and more about finding a few things that feel like you. So we work with thoughtful makers to make just those things.</p><a className="text-link" href="#collection">A little more about us <ArrowUpRight size={15} /></a><span className="story-aside">Objects for the art<br />of being at home.</span></div>
          </section>
          <section className="newsletter page-wrap"><p className="eyebrow">A LETTER, NOW AND THEN</p><h2>A little note for <em>slower days.</em></h2><p>New things, small thoughts, and the occasional very good recipe.</p><form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); setToast('You’re on the list. We’ll be in touch.'); e.currentTarget.reset(); }}><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required /><button className="button button-dark" type="submit">Count me in <ArrowRight size={15} /></button></form></section>
        </main>
      )}

      <footer className="site-footer"><div className="footer-main page-wrap"><div><button className="wordmark footer-wordmark" onClick={() => { setView('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>stillroom<span className="wordmark-period">.</span></button><p>For the little rituals<br />that make a day yours.</p></div><div className="footer-links"><div><span className="footer-label">WANDER</span><a href="#collection">Shop everything</a><a href="#story">Our story</a><a href="#journal">The journal</a></div><div><span className="footer-label">THE DETAILS</span><a href="#footer">Shipping & returns</a><a href="#footer">Get in touch</a><button onClick={() => { setView('admin'); setConfirmation(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Maker's desk <ArrowUpRight size={12} /></button></div></div></div><div className="footer-bottom page-wrap" id="footer"><span>© 2026 Stillroom Studio</span><span>Made thoughtfully, wherever you are.</span><span>Instagram <ArrowUpRight size={12} /></span></div></footer>

      {cartOpen && <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setCartOpen(false); }}><aside className="side-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-heading"><div><p className="eyebrow">A FEW GOOD THINGS</p><h2 id="cart-title">Your bag <em>({cartCount})</em></h2></div><button className="icon-button" aria-label="Close bag" onClick={() => setCartOpen(false)}><X size={20} /></button></div>
        {cartProducts.length === 0 ? <div className="empty-cart"><div className="empty-cart-icon"><ShoppingBag size={24} /></div><h3>A little room for something lovely.</h3><p>Your bag is taking a well-deserved breather.</p><button className="button button-dark" onClick={() => setCartOpen(false)}>Explore the collection <ArrowRight size={15} /></button></div> : <>
          <div className="cart-items">{cartProducts.map(({ product, line }) => <article className="cart-item" key={`${line.productId}-${line.color}`}><img src={product.image} alt="" /><div className="cart-item-info"><h3>{product.name}</h3><span>{line.color}</span><strong>{money(product.price)}</strong><div className="quantity-control"><button aria-label={`Remove one ${product.name}`} onClick={() => updateQuantity(product.id, line.color, -1)}><Minus size={13} /></button><span>{line.quantity}</span><button aria-label={`Add one ${product.name}`} disabled={line.quantity >= product.stock} onClick={() => updateQuantity(product.id, line.color, 1)}><Plus size={13} /></button></div></div><button className="remove-item" aria-label={`Remove ${product.name}`} onClick={() => setCart((items) => items.filter((item) => item !== line))}><X size={15} /></button></article>)}</div>
          <div className="drawer-bottom"><div className="shipping-note"><Truck size={16} /><span>{cartTotal >= 100 ? 'Your shipping is on us.' : `You’re ${money(100 - cartTotal)} away from complimentary shipping.`}</span></div><div className="subtotal"><span>Subtotal</span><strong>{money(cartTotal)}</strong></div><p className="tax-note">Taxes and shipping are calculated at checkout.</p><button className="button button-dark full-button" onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>Continue to checkout <ArrowRight size={16} /></button><div className="secure-note"><LockKeyhole size={13} /> A safe, pretend payment for this little demo</div></div>
        </>}
      </aside></div>}

      {selected && <div className="overlay modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}><section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-title">
        <button className="modal-close icon-button" aria-label="Close product details" onClick={() => setSelected(null)}><X size={20} /></button>
        <div className="modal-gallery"><img src={selected.gallery[galleryIndex] ?? selected.image} alt={selected.name} /><div className="gallery-controls"><button aria-label="Previous image" onClick={() => setGalleryIndex((galleryIndex + selected.gallery.length - 1) % selected.gallery.length)}><ChevronLeft size={17} /></button><span>0{galleryIndex + 1} <i>/</i> 0{selected.gallery.length}</span><button aria-label="Next image" onClick={() => setGalleryIndex((galleryIndex + 1) % selected.gallery.length)}><ChevronRight size={17} /></button></div></div>
        <div className="modal-info"><p className="eyebrow">{selected.category.toUpperCase()} · MADE WITH INTENTION</p><h2 id="product-title">{selected.name}</h2><strong className="modal-price">{money(selected.price)}</strong><p className="modal-description">{selected.description}</p>
          <div className="option-label"><span>Choose your finish</span><span>{selectedColor}</span></div><div className="swatch-list">{selected.colors.map((color, index) => <button key={color} className={`swatch ${selectedColor === color ? 'swatch-selected' : ''} swatch-${index}`} onClick={() => setSelectedColor(color)} aria-label={color} title={color}><span /></button>)}</div>
          <div className={`stock-note ${selected.stock === 0 ? 'stock-out' : ''}`}><span className="stock-dot" />{selected.stock > 0 ? `${selected.stock} pieces, ready for a new home` : 'This one has found its home. Check back soon.'}</div>
          <button className="button button-dark full-button add-button" disabled={selected.stock === 0} onClick={() => addToCart(selected, selectedColor)}>{selected.stock === 0 ? 'Currently sold out' : 'Add to bag'}{selected.stock > 0 && <span>{money(selected.price)}</span>}</button>
          <div className="product-promises"><span><Truck size={15} /> Thoughtful delivery</span><span><Leaf size={15} /> Made to be kept</span></div>
        </div>
      </section></div>}

      {checkoutOpen && <div className="overlay modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setCheckoutOpen(false); }}><section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <div className="drawer-heading"><div><p className="eyebrow">JUST A FEW DETAILS</p><h2 id="checkout-title">Make it <em>yours.</em></h2></div><button className="icon-button" aria-label="Close checkout" onClick={() => setCheckoutOpen(false)}><X size={20} /></button></div>
        <form className="checkout-form" onSubmit={placeOrder}><div className="form-row"><label>Your name<input name="name" autoComplete="name" required placeholder="Alex Morgan" /></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="alex@example.com" /></label></div><label>Delivery address<input name="address" autoComplete="street-address" required placeholder="Street, city, postal code" /></label>
          <div className="payment-demo"><div className="payment-heading"><span className="payment-symbol"><LockKeyhole size={15} /></span><div><strong>Payment, pretend edition</strong><small>For this demo, no money changes hands.</small></div><span className="demo-tag">DEMO</span></div><button type="button" className="payment-fail-toggle" onClick={() => setPaymentFailed(!paymentFailed)}>{paymentFailed ? 'Turn off test payment failure' : 'Try the payment-failed state instead'}</button></div>
          {paymentFailed && <div className="payment-error" role="alert">That payment didn’t go through. Nothing was charged — try again or choose another payment method.</div>}
          <div className="checkout-total"><span>Your total</span><strong>{money(cartTotal)}</strong></div>
          <button className="button button-dark full-button" type="submit" disabled={paymentFailed}>Place pretend order <ArrowRight size={16} /></button>
          <p className="checkout-back"><button type="button" className="text-button" onClick={() => { setCheckoutOpen(false); setCartOpen(true); }}><ArrowLeft size={14} /> Back to your bag</button></p>
        </form>
      </section></div>}

      {toast && <div className="toast" role="status"><CircleCheck size={17} />{toast}</div>}
      <span className="sr-only" aria-live="polite">{cartCount ? `${cartCount} items in your shopping bag` : 'Your shopping bag is empty'}</span>
    </div>
  );
}

export default App;
