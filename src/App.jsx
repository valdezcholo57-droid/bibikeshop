import React, { createContext, useState, useContext } from 'react';

// --- 1. ENTERPRISE DATA ARCHITECTURE LAYER (CONTEXT) ---
const AppContext = createContext();

function AppProvider({ children }) {
  const [products, setProducts] = useState([
    { id: 1, name: "Trek Marlin 7 Gen 3", price: 42000, category: "Mountain Bike", stock: 5, image: "https://images.unsplash.com/photo-1576435465679-6aa10b450907?w=600" },
    { id: 2, name: "Specialized Allez Sport", price: 68000, category: "Road Bike", stock: 3, image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600" },
    { id: 3, name: "Giant Talon 29 1", price: 31500, category: "Mountain Bike", stock: 6, image: "https://images.unsplash.com/photo-1544192240-4a34feb0104c?w=600" },
    { id: 4, name: "Cannondale Habit 4", price: 115000, category: "Trail Bike", stock: 2, image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600" },
    { id: 5, name: "Flybikes Neutron BMX", price: 28000, category: "BMX", stock: 4, image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600" }
  ]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([
    { email: "admin@bikeshop.com", password: "admin", role: "admin", name: "System Administrator" }
  ]);
  const [currentUser, setCurrentUser] = useState(null);

  const addToCart = (product) => {
    const exist = cart.find(item => item.id === product.id);
    if (exist) {
      setCart(cart.map(item => item.id === product.id ? { ...exist, qty: exist.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
  
  const updateCartQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setCart(cart.map(item => item.id === id ? { ...item, qty: parseInt(qty) } : item));
  };

  const checkout = () => {
    if (!currentUser) return alert("Please authentication your session. Login or Create an Account first.");
    if (cart.length === 0) return alert("Transaction failed. System detected an empty cart instance.");

    const newOrder = {
      id: 'GSX-' + Math.floor(Math.random() * 90000 + 10000),
      customer: currentUser.name,
      email: currentUser.email,
      items: [...cart],
      total: cart.reduce((acc, item) => acc + (item.price * item.qty), 0),
      status: "Processing Payment",
      date: new Date().toLocaleDateString()
    };

    setOrders([newOrder, ...orders]);
    cart.forEach(item => setProducts(p => p.map(b => b.id === item.id ? { ...b, stock: b.stock - item.qty } : b)));
    setCart([]);
    alert("Order successful! Dispatched transaction sequence to system architecture core database.");
  };

  const addProduct = (p) => setProducts([...products, { ...p, id: Date.now() }]);
  const updateProduct = (p) => setProducts(products.map(b => b.id === p.id ? p : b));
  const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));

  const registerUser = (name, email, password) => {
    if (users.find(u => u.email === email)) {
      alert("Email identity schema collision. This email is already registered.");
      return false;
    }
    const newUser = { name, email, password, role: "customer" };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    alert("Account node created successfully!");
    return true;
  };

  const loginUser = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      alert(`Welcome back, ${user.name}. System authorization granted.`);
      return true;
    } else {
      alert("Authorization Rejected. Invalid email or password credentials.");
      return false;
    }
  };

  return (
    <AppContext.Provider value={{
      products, cart, orders, currentUser,
      addToCart, removeFromCart, updateCartQty, checkout,
      addProduct, updateProduct, deleteProduct, registerUser, loginUser, setCurrentUser, setCart
    }}>
      {children}
    </AppContext.Provider>
  );
}

// --- 2. MODERN GLASSMORPHIC NAVBAR ---
function Navbar({ setPage }) {
  const { currentUser, cart, setCurrentUser, setCart } = useContext(AppContext);
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary sticky-top py-3 shadow">
      <div className="container">
        <span className="navbar-brand fw-black fs-4 tracking-wider text-gradient" style={{cursor:'pointer'}} onClick={() => setPage('home')}>
          GEAR<span className="text-orange">SHIFT</span> <span className="fs-6 fw-light text-muted">V2.0</span>
        </span>
        <div className="d-flex align-items-center gap-3">
          <button className="nav-btn-link text-white small me-2" onClick={() => setPage('home')}>Catalog</button>
          <button className="btn btn-sm btn-dark border-secondary text-white position-relative px-3 rounded-pill" onClick={() => setPage('cart')}>
            🛒 Cart <span className="badge bg-orange ms-1">{cart.length}</span>
          </button>
          {currentUser ? (
            <div className="d-flex align-items-center gap-2 border-start border-secondary ps-3">
              <span className="text-light small fw-semibold user-badge d-none d-md-inline">{currentUser.name}</span>
              {currentUser.role === 'admin' && <button className="btn btn-xs btn-outline-warning" onClick={() => setPage('admin')}>Admin Console</button>}
              <button className="btn btn-sm btn-danger rounded-pill px-3" onClick={() => { setCurrentUser(null); setCart([]); setPage('home'); }}>Logout</button>
            </div>
          ) : (
            <button className="btn btn-sm btn-orange rounded-pill px-4 fw-bold" onClick={() => setPage('auth')}>Login / Register</button>
          )}
        </div>
      </div>
    </nav>
  );
}

// --- 3. HIGH-END GRAPHIC HOME PAGE ---
function Home() {
  const { products, addToCart } = useContext(AppContext);
  return (
    <div>
      <div className="hero-section text-white d-flex align-items-center justify-content-center flex-column text-center px-3">
        <div className="hero-overlay"></div>
        <div className="position-relative z-1">
          <span className="badge bg-orange text-black px-3 py-1 mb-2 text-uppercase fw-bold tracking-widest">Enterprise Architecture Sample Platform</span>
          <h1 className="display-4 fw-black uppercase text-shadow">PERFORMANCE MACHINES</h1>
          <p className="lead mx-auto text-muted-custom" style={{maxWidth: "600px"}}>Explore top-tier dynamic enterprise data integrated smoothly into a scalable modern interface architecture output.</p>
        </div>
      </div>

      <div className="container my-5">
        <div className="d-flex justify-content-between align-items-end mb-4 border-bottom border-dark pb-3">
          <h3 className="fw-black m-0 tracking-tight text-uppercase text-dark">Available Fleet Asset Management</h3>
          <span className="text-muted small">Showing {products.length} active database rows</span>
        </div>
        
        <div className="row g-4">
          {products.map(p => (
            <div className="col-lg-4 col-md-6" key={p.id}>
              <div className="card h-100 shadow-sm border-0 product-card-modern bg-white">
                <div className="position-relative overflow-hidden card-img-wrapper">
                  <img src={p.image} className="card-img-top img-zoom" alt={p.name} style={{ height: "220px", objectFit: "cover" }} />
                  <span className="position-absolute top-0 end-0 bg-dark text-white text-xs px-3 py-1 m-2 uppercase rounded-pill fw-bold">{p.category}</span>
                </div>
                <div className="card-body p-4 d-flex flex-column">
                  <h5 className="fw-bold tracking-tight text-dark text-truncate mb-2">{p.name}</h5>
                  <div className="d-flex justify-content-between align-items-center mt-2 mb-3">
                    <span className="fs-4 fw-black text-orange">₱{p.price.toLocaleString()}</span>
                    <span className={`small fw-bold px-2 py-1 rounded ${p.stock > 0 ? 'bg-success-light text-success' : 'bg-danger-light text-danger'}`}>
                     {p.stock > 0 ? `${p.stock} Units Available` : 'Depleted Stock'}
                    </span>
                  </div>
                  <button className={`btn btn-sm mt-auto py-2 fw-bold rounded-pill uppercase transition ${p.stock <= 0 ? 'btn-secondary' : 'btn-dark-modern'}`} disabled={p.stock <= 0} onClick={() => addToCart(p)}>
                    {p.stock > 0 ? "Dispatch to Cart 🛒" : "Out of Stock"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- 4. STREAMLINED ECOMMERCE CART VIEW ---
function Cart({ setPage }) {
  const { cart, updateCartQty, removeFromCart, checkout } = useContext(AppContext);
  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  return (
    <div className="container my-5">
      <h3 className="fw-black tracking-tight uppercase text-dark mb-4">Cart System Framework</h3>
      {cart.length === 0 ? (
        <div className="card p-5 text-center border-0 shadow-sm bg-white">
          <div className="fs-1 text-muted mb-2">🚲</div>
          <h4 className="fw-bold">Cart Node Empty</h4>
          <p className="text-muted small">No active transaction objects found in cache.</p>
          <button className="btn btn-sm btn-dark-modern px-4 py-2 mt-2 rounded-pill mx-auto" onClick={() => setPage('home')}>Return to Catalog</button>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            {cart.map(item => (
              <div className="card p-3 mb-3 border-0 shadow-sm bg-white d-flex flex-row align-items-center gap-4 position-relative" key={item.id}>
                <img src={item.image} alt="" style={{width: "80px", height: "80px", objectFit: "cover"}} className="rounded border"/>
                <div className="flex-grow-1">
                  <h6 className="fw-bold text-dark m-0">{item.name}</h6>
                  <span className="text-orange fw-black">₱{item.price.toLocaleString()}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <label className="small text-muted d-none d-md-block">Qty:</label>
                  <input type="number" className="form-control form-control-sm text-center fw-bold" style={{width:"70px", borderRadius: "8px"}} value={item.qty} min="1" onChange={(e) => updateCartQty(item.id, e.target.value)}/>
                </div>
                <button className="btn btn-sm btn-outline-danger border-0 rounded-circle fw-bold" onClick={() => removeFromCart(item.id)}>✕</button>
              </div>
            ))}
          </div>
          <div className="col-lg-4">
            <div className="card p-4 border-0 shadow-sm bg-dark text-white rounded-3">
              <h5 className="fw-bold mb-3 text-uppercase border-bottom border-secondary pb-2">Invoice Logic</h5>
              <div className="d-flex justify-content-between my-3">
                <span className="text-muted">Total Gross Bill:</span>
                <span className="fs-4 fw-black text-orange">₱{total.toLocaleString()}</span>
              </div>
              <button className="btn btn-orange w-100 py-2 fw-bold text-uppercase rounded-pill shadow-sm" onClick={checkout}>Execute Checkout Sequence</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- 5. ENTERPRISE LOGIN & ACCOUNT CREATION COMPONENT ---
function Auth({ setPage }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loginUser, registerUser } = useContext(AppContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      const logs = loginUser(email, password);
      if (logs) setPage('home');
    } else {
      if (!name || !email || !password) return alert("Validation Failed. Empty architecture payload registry.");
      const success = registerUser(name, email, password);
      if (success) setPage('home');
    }
  };

  return (
    <div className="container my-5 d-flex justify-content-center">
      <div className="card border-0 shadow-lg bg-white overflow-hidden rounded-3" style={{ maxWidth: "440px", width: "100%" }}>
        <div className="bg-dark text-white p-4 text-center position-relative">
          <h4 className="fw-black m-0 tracking-wider">GEAR<span className="text-orange">SHIFT</span> CORE</h4>
          <small className="text-muted uppercase tracking-widest text-xs">Security Authorization Portal</small>
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="mb-3">
                <label className="form-label small fw-bold uppercase text-muted">Full Name / Node Identity</label>
                <input type="text" className="form-control custom-input" placeholder="Juan Dela Cruz" value={name} onChange={e=>setName(e.target.value)} required />
              </div>
            )}
            <div className="mb-3">
              <label className="form-label small fw-bold uppercase text-muted">Email Schema Identity</label>
              <input type="email" className="form-control custom-input" placeholder="name@example.com" value={email} onChange={e=>setEmail(e.target.value)} required />
            </div>
            <div className="mb-4">
              <label className="form-label small fw-bold uppercase text-muted">Cipher Access Token (Password)</label>
              <input type="password" className="form-control custom-input" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-dark-modern w-100 py-2 fw-bold text-uppercase rounded-pill mb-3 shadow-sm">
              {isLogin ? 'Authorize Access' : 'Register Identity Cluster'}
            </button>
          </form>
          <div className="text-center">
            <span className="small text-muted text-decoration-none fw-semibold" style={{cursor:'pointer'}} onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "No identity index registered? Create an Account" : "Access node active? Back to System Login"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 6. ADVANCED CONTROL CENTER (ADMIN PANEL FOR PRODUCTS/ORDERS) ---
function AdminDashboard() {
  const { products, orders, addProduct, updateProduct, deleteProduct } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);
  const [id, setId] = useState(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Mountain Bike');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');

  const submitForm = (e) => {
    e.preventDefault();
    const payload = { id, name, price: parseFloat(price), category, stock: parseInt(stock), image };
    if (isEdit) { updateProduct(payload); setIsEdit(false); } else { addProduct(payload); }
    clearForm();
  };

  const clearForm = () => { setId(null); setName(''); setPrice(''); setCategory('Mountain Bike'); setStock(''); setImage(''); setIsEdit(false); };

  return (
    <div className="container my-5">
      <div className="p-4 bg-dark text-white rounded mb-4 shadow d-flex justify-content-between align-items-center">
        <div>
          <h4 className="fw-black tracking-tight text-orange m-0">EA CONTROL PANEL CONSOLE</h4>
          <small className="text-muted">Master asset catalog manipulation entity arrays</small>
        </div>
        <span className="badge bg-danger px-3 py-2 fw-bold uppercase">Root Operations Active</span>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <form className="card p-4 border-0 shadow-sm bg-white" onSubmit={submitForm}>
            <h5 className="fw-black text-dark mb-3 border-bottom pb-2 uppercase">{isEdit ? "Mutate Asset Array" : "Insert Asset Array"}</h5>
            <div className="mb-2"><label className="text-xs fw-bold text-muted">Asset Descriptor</label><input type="text" className="form-control form-control-sm" value={name} onChange={e=>setName(e.target.value)} required/></div>
            <div className="mb-2"><label className="text-xs fw-bold text-muted">PHP Numeric Float Valuation</label><input type="number" className="form-control form-control-sm" value={price} onChange={e=>setPrice(e.target.value)} required/></div>
            <div className="mb-2"><label className="text-xs fw-bold text-muted">Integer Stock Allocation</label><input type="number" className="form-control form-control-sm" value={stock} onChange={e=>setStock(e.target.value)} required/></div>
            <div className="mb-2"><label className="text-xs fw-bold text-muted">Graphic Blob URL Pointer</label><input type="text" className="form-control form-control-sm" value={image} onChange={e=>setImage(e.target.value)} required/></div>
            <div className="mb-3">
              <label className="text-xs fw-bold text-muted">Classification Domain</label>
              <select className="form-select form-select-sm" value={category} onChange={e=>setCategory(e.target.value)}>
                <option value="Mountain Bike">Mountain Bike</option><option value="Road Bike">Road Bike</option><option value="Trail Bike">Trail Bike</option><option value="BMX">BMX</option>
              </select>
            </div>
            <button type="submit" className="btn btn-sm btn-orange w-100 py-2 rounded-pill fw-bold text-dark text-uppercase">{isEdit ? "Execute Mutation" : "Commit Insert"}</button>
            {isEdit && <button type="button" className="btn btn-sm btn-secondary w-100 rounded-pill py-2 mt-1" onClick={clearForm}>Cancel Mutation</button>}
          </form>
        </div>
        
        <div className="col-lg-8">
          <div className="card p-4 border-0 shadow-sm bg-white mb-4">
            <h5 className="fw-black text-dark mb-3 uppercase">Dynamic Identity Matrix (Product Database)</h5>
            <div className="table-responsive">
              <table className="table table-hover align-middle m-0 small border-top">
                <thead><tr className="table-light text-muted uppercase text-xs"><th>Asset Entity</th><th>Value</th><th>Quant</th><th>Execution Block</th></tr></thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id}>
                      <td className="fw-bold text-dark">{p.name}</td><td className="text-orange fw-bold">₱{p.price.toLocaleString()}</td><td>{p.stock}</td>
                      <td>
                        <button className="btn btn-xs btn-outline-primary me-1 py-1 px-2 rounded" onClick={() => { setIsEdit(true); setId(p.id); setName(p.name); setPrice(p.price); setStock(p.stock); setImage(p.image); setCategory(p.category); }}>Edit</button>
                        <button className="btn btn-xs btn-outline-danger py-1 px-2 rounded" onClick={() => deleteProduct(p.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card p-4 border-0 shadow-sm bg-white">
            <h5 className="fw-black text-dark mb-3 uppercase">Enterprise Queue Log Arrays (Orders)</h5>
            <div className="table-responsive">
              <table className="table table-striped align-middle m-0 small border-top">
                <thead><tr className="table-light text-muted uppercase text-xs"><th>Log ID</th><th>Customer Cluster</th><th>Total Outflow</th><th>Runtime Status</th></tr></thead>
                <tbody>
                  {orders.length === 0 ? <tr><td colSpan="4" className="text-center text-muted py-3">No log indices detected in system.</td></tr> : orders.map(o => (
                    <tr key={o.id}>
                      <td className="fw-bold">{o.id}</td><td>{o.customer}</td><td className="text-danger fw-bold">₱{o.total.toLocaleString()}</td>
                      <td><span className="badge bg-success-light text-success uppercase text-xs rounded-pill px-3 py-1">{o.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 7. CORE RUNTIME APPLICATION CONTROLLER ---
function MainLayout() {
  const [page, setPage] = useState('home');
  return (
    <div className="min-vh-100 d-flex flex-column bg-light-custom">
      <Navbar setPage={setPage} />
      <main className="flex-grow-1">
        {page === 'home' && <Home />}
        {page === 'cart' && <Cart setPage={setPage} />}
        {page === 'auth' && <Auth setPage={setPage} />}
        {page === 'admin' && <AdminDashboard />}
      </main>
      <footer className="bg-dark text-muted text-center py-3 border-top border-secondary small">
        <div className="container">
          <span className="text-light fw-bold">GEARSHIFT BIKES INC.</span> &copy; 2026 | Enterprise Application System Layer Framework
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}