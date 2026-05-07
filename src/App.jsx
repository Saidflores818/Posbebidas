import { useState, useEffect } from 'react';
import {
  Coffee, Plus, Trash2, ShoppingCart, Clock, Check,
  BarChart2, Package, X, DollarSign, TrendingUp,
  Minus, Printer, ChevronRight, AlertCircle,
} from 'lucide-react';

// ─── Constantes ──────────────────────────────────────────────────────────────

const CATEGORIES = ['Frappés', 'Smoothies', 'Coctelería','Limonadas', 'Limonadas 1lt'];

const CAT = {
  'Frappés':        { badge: 'bg-amber-100 text-amber-700 border-amber-200',  accent: 'text-amber-600'  },
  'Sodas Italianas':{ badge: 'bg-sky-100 text-sky-700 border-sky-200',        accent: 'text-sky-600'    },
  'Smoothies':      { badge: 'bg-emerald-100 text-emerald-700 border-emerald-200', accent: 'text-emerald-600' },
  'Coctelería':     { badge: 'bg-violet-100 text-violet-700 border-violet-200', accent: 'text-violet-600' },
  'Limonadas':      { badge: 'bg-lime-100 text-lime-700 border-lime-200', accent: 'text-lime-600' },
  'Limonadas 1lt':  { badge: 'bg-lime-100 text-lime-700 border-lime-200', accent: 'text-red-600' },
};

const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Frappé Moka',         category: 'Frappés',         price: 65  },
  { id: 2, name: 'Frappé Chocolate Suizo',     category: 'Frappés',         price: 65  },
  { id: 3, name: 'Frappé Cookies and Cream',     category: 'Frappés',         price: 65  },
  { id: 4, name: 'Frappé de Strawberry Cream',         category: 'Frappés',       price: 65  },
  { id: 5, name: 'Frappé de Taro',         category: 'Frappés',         price: 65  },
  { id: 7, name: 'Smoothie Strawberry',      category: 'Smoothies',       price: 65  },
  { id: 8, name: 'Smoothie Mango',           category: 'Smoothies',       price: 65  },
  { id: 9, name: 'Smoothie Fresa',            category: 'Smoothies',       price: 65  },
  { id: 10, name: 'Limonada de Blue curacao',     category: 'Limonadas',       price: 65  },
  { id: 11, name: 'Limonada de Strawberry and Roses',     category: 'Limonadas',       price: 65  },
  { id: 12, name: 'Limonada de Passion fruit',     category: 'Limonadas',       price: 65  },
  { id: 13, name: 'Limonada de Mango',     category: 'Limonadas',       price: 65  },
  { id: 14, name: 'Limonada de Cherry',     category: 'Limonadas',       price: 65  },
  { id: 15, name: 'Limonada de Electric Mango',     category: 'Limonadas',       price: 65  },
  { id: 16, name: 'Limonada de Pink Garden',     category: 'Limonadas',       price: 65  },
  { id: 17, name: 'Limonada de Tropical Sunset',     category: 'Limonadas',       price: 65  },
  { id: 18, name: 'Limonada de Blue curacao',     category: 'Limonadas 1lt',       price: 65  },
  { id: 19, name: 'Limonada de Strawberry and Roses',     category: 'Limonadas 1lt',       price: 65  },
  { id: 20, name: 'Limonada de Passion fruit',     category: 'Limonadas 1lt',       price: 65  },
  { id: 21, name: 'Limonada de Mango',     category: 'Limonadas 1lt',       price: 65  },
  { id: 22, name: 'Limonada de Cherry',     category: 'Limonadas 1lt',       price: 65  },
  { id: 23, name: 'Limonada de Electric Mango',     category: 'Limonadas 1lt',       price: 65  },
  { id: 24, name: 'Limonada de Pink Garden',     category: 'Limonadas 1lt',       price: 65  },
  { id: 25, name: 'Limonada de Tropical Sunset',     category: 'Limonadas 1lt',       price: 65  },


];

//limonadas: Blue curacao, Strawberry and Roses, Passion fruit, Mango, Cherry, Electric Mango, Pink Garden, Tropical Sunset
// Contenido de funcionamiento.txt embebido en el código
const DOCS = `PUNTO DE VENTA — BEBIDAS
========================

INSTALACIÓN DE DEPENDENCIAS
----------------------------
1. Asegúrate de tener Node.js 18 o superior instalado.
   Descarga: https://nodejs.org

2. Clona o descomprime el proyecto en una carpeta local.

3. Abre una terminal en la carpeta del proyecto y ejecuta:
      npm install

4. Para iniciar el servidor de desarrollo:
      npm run dev

5. Abre http://localhost:5173 en tu navegador.

6. Para generar una versión optimizada de producción:
      npm run build
      npm run preview


GESTIÓN DEL MENÚ (Pestaña "Productos")
----------------------------------------
• Para AGREGAR un producto:
  - Ve a la pestaña "Productos".
  - Completa el formulario: Nombre, Categoría y Precio.
  - Presiona "Agregar Producto".
  - El producto aparecerá inmediatamente en el menú de ventas.

• Para ELIMINAR un producto:
  - En la lista de productos, presiona el ícono de basura (🗑)
    que aparece a la derecha de cada producto.
  - La eliminación es inmediata.

• Categorías disponibles:
  - Frappés
  - Sodas Italianas
  - Smoothies
  - Coctelería

• PERSISTENCIA: Todos los productos se guardan automáticamente
  en el LocalStorage del navegador. No se pierden al recargar.


FLUJO DE VENTA (Pestaña "Ventas")
-----------------------------------
1. Usa los filtros de categoría para navegar el menú.
2. Presiona una tarjeta de producto para agregarlo al carrito.
3. En el carrito lateral ajusta cantidades con los botones + / −.
4. Presiona "Enviar a Cocina" para confirmar la orden.
   → La orden aparece en "Órdenes Pendientes" con temporizador.
5. Cuando el pedido esté listo, presiona "Entregar".
   → La orden se registra como venta y desaparece de la cola.


CIERRE DE CAJA (Pestaña "Reportes")
--------------------------------------
1. Ve a la pestaña "Reportes" para ver el resumen del día:
   - Total recaudado ($)
   - Cantidad de órdenes entregadas
   - Desglose de ventas por categoría

2. Presiona "Cierre de Caja" (botón superior derecho).

3. Revisa el resumen detallado en la ventana modal.

4. Presiona "Confirmar Cierre":
   - Las ventas del día se resetean a cero.
   - El menú de productos NO se ve afectado.
   - Las órdenes pendientes continúan en cola.

5. ¡Listo para una nueva jornada!


NOTAS TÉCNICAS
---------------
• Todos los datos se almacenan en LocalStorage del navegador.
• No se requiere conexión a internet ni servidor externo.
• Llaves de LocalStorage usadas:
    pos_products     → Lista de productos del menú
    pos_pending      → Órdenes pendientes de entrega
    pos_sales        → Historial de ventas completadas
    pos_order_count  → Contador incremental de órdenes
`;

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// ─── Componentes auxiliares ───────────────────────────────────────────────────

function Timer({ ts }) {
  const [elapsed, setElapsed] = useState('');

  useEffect(() => {
    const tick = () => {
      const diff = Date.now() - ts;
      const m = Math.floor(diff / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setElapsed(m > 0 ? `${m}m ${s}s` : `${s}s`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [ts]);

  return <span className="tabular-nums font-medium">{elapsed}</span>;
}

function Badge({ category }) {
  const style = CAT[category] ?? { badge: 'bg-gray-100 text-gray-600 border-gray-200' };
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${style.badge}`}>
      {category}
    </span>
  );
}

// ─── Aplicación principal ─────────────────────────────────────────────────────

export default function App() {
  // Persistencia
  const [products, setProducts]           = useLocalStorage('pos_products', DEFAULT_PRODUCTS);
  const [pendingOrders, setPendingOrders] = useLocalStorage('pos_pending', []);
  const [sales, setSales]                 = useLocalStorage('pos_sales', []);
  const [orderCount, setOrderCount]       = useLocalStorage('pos_order_count', 1);

  // UI state
  const [cart, setCart]               = useState([]);
  const [tab, setTab]                 = useState('sales');
  const [catFilter, setCatFilter]     = useState('Todas');
  const [showCashClose, setShowCashClose]   = useState(false);
  const [showDocs, setShowDocs]             = useState(false);
  const [copyDone, setCopyDone]             = useState(false);
  const [newProduct, setNewProduct]   = useState({ name: '', category: CATEGORIES[0], price: '' });

  // ── Carrito ────────────────────────────────────────────────────────────────

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev =>
      prev.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0)
    );
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const clearCart      = () => setCart([]);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  // ── Órdenes ────────────────────────────────────────────────────────────────

  const sendToKitchen = () => {
    if (cart.length === 0) return;
    const order = {
      id:        `ORD-${String(orderCount).padStart(3, '0')}`,
      items:     cart.map(i => ({ ...i })),
      total:     cartTotal,
      timestamp: Date.now(),
    };
    setPendingOrders(prev => [...prev, order]);
    setOrderCount(n => n + 1);
    clearCart();
  };

  const deliverOrder = (orderId) => {
    const order = pendingOrders.find(o => o.id === orderId);
    if (!order) return;
    setSales(prev => [...prev, { ...order, deliveredAt: Date.now() }]);
    setPendingOrders(prev => prev.filter(o => o.id !== orderId));
  };

  // ── Productos CRUD ─────────────────────────────────────────────────────────

  const addProduct = () => {
    const name  = newProduct.name.trim();
    const price = parseFloat(newProduct.price);
    if (!name || !price || price <= 0) return;
    setProducts(prev => [
      ...prev,
      { id: Date.now(), name, category: newProduct.category, price },
    ]);
    setNewProduct({ name: '', category: CATEGORIES[0], price: '' });
  };

  const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  // ── Finanzas ───────────────────────────────────────────────────────────────

  const todayStr   = new Date().toDateString();
  const todaySales = sales.filter(s => new Date(s.deliveredAt).toDateString() === todayStr);
  const totalRevenue = todaySales.reduce((sum, o) => sum + o.total, 0);
  const totalOrders  = todaySales.length;

  const salesByCategory = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = { units: 0, revenue: 0 };
    todaySales.forEach(order => {
      order.items.forEach(item => {
        if (item.category === cat) {
          acc[cat].units   += item.qty;
          acc[cat].revenue += item.price * item.qty;
        }
      });
    });
    return acc;
  }, {});

  const closeCash = () => {
    setSales([]);
    setShowCashClose(false);
  };

  const copyDocs = () => {
    navigator.clipboard.writeText(DOCS).then(() => {
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 2000);
    });
  };

  // ── Filtros ────────────────────────────────────────────────────────────────

  const filteredProducts = catFilter === 'Todas'
    ? products
    : products.filter(p => p.category === catFilter);

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gray-50 font-sans">

      {/* ── Header ── */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-900 rounded-xl flex items-center justify-center shrink-0">
              <Coffee className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-gray-900 tracking-tight">BeveragePOS</span>
          </div>

          {/* Nav */}
          <nav className="flex items-center gap-1">
            {[
              { id: 'sales',    label: 'Ventas',    icon: ShoppingCart },
              { id: 'products', label: 'Productos', icon: Package       },
              { id: 'reports',  label: 'Reportes',  icon: BarChart2     },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                  tab === id
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {id === 'sales' && pendingOrders.length > 0 && (
                  <span className={`text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold ${
                    tab === 'sales' ? 'bg-white text-gray-900' : 'bg-amber-500 text-white'
                  }`}>
                    {pendingOrders.length}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Docs link */}
          <button
            onClick={() => setShowDocs(true)}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors px-2 py-1 rounded-lg hover:bg-gray-100"
          >
            Ayuda
          </button>
        </div>
      </header>

      {/* ── Contenido principal ── */}
      <main className="max-w-screen-xl mx-auto px-6 py-8">

        {/* ════════════════════════════════════════════
            PESTAÑA: VENTAS
        ════════════════════════════════════════════ */}
        {tab === 'sales' && (
          <div className="flex gap-6 items-start">

            {/* Izquierda: cuadrícula + cola */}
            <div className="flex-1 min-w-0">

              {/* Filtros de categoría */}
              <div className="flex flex-wrap gap-2 mb-6">
                {['Todas', ...CATEGORIES].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCatFilter(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                      catFilter === cat
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Cuadrícula de productos */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-10">
                {filteredProducts.map(product => {
                  const inCart  = cart.find(i => i.id === product.id);
                  const accent  = CAT[product.category]?.accent ?? 'text-gray-700';
                  return (
                    <button
                      key={product.id}
                      onClick={() => addToCart(product)}
                      className={`bg-white rounded-2xl p-4 text-left border-2 transition-all shadow-sm hover:shadow-md active:scale-95 ${
                        inCart ? 'border-gray-900' : 'border-transparent hover:border-gray-200'
                      }`}
                    >
                      <Badge category={product.category} />
                      <p className="mt-3 text-sm font-semibold text-gray-900 leading-tight">
                        {product.name}
                      </p>
                      <p className={`mt-1 text-base font-bold ${accent}`}>
                        ${product.price}
                      </p>
                      {inCart && (
                        <p className="mt-1 text-xs text-gray-400">
                          {inCart.qty} en carrito
                        </p>
                      )}
                    </button>
                  );
                })}

                {filteredProducts.length === 0 && (
                  <div className="col-span-4 py-16 text-center text-gray-300">
                    <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="text-sm">Sin productos en esta categoría</p>
                  </div>
                )}
              </div>

              {/* Cola de órdenes pendientes */}
              {pendingOrders.length > 0 && (
                <section>
                  <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
                    Órdenes Pendientes
                  </h2>
                  <div className="space-y-3">
                    {pendingOrders.map(order => (
                      <div
                        key={order.id}
                        className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="font-bold text-gray-900 text-sm">{order.id}</p>
                            <div className="flex items-center gap-1 mt-0.5 text-amber-500 text-xs">
                              <Clock className="w-3 h-3" />
                              <Timer ts={order.timestamp} />
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">${order.total}</p>
                            <p className="text-xs text-gray-400">
                              {order.items.reduce((s, i) => s + i.qty, 0)} artículos
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {order.items.map((item, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-gray-50 text-gray-600 px-2.5 py-1 rounded-lg border border-gray-100"
                            >
                              {item.qty}× {item.name}
                            </span>
                          ))}
                        </div>

                        <button
                          onClick={() => deliverOrder(order.id)}
                          className="w-full py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 flex items-center justify-center gap-2 transition-colors"
                        >
                          <Check className="w-4 h-4" />
                          Entregar
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Derecha: Carrito */}
            <div className="w-80 shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm sticky top-24">

                {/* Encabezado carrito */}
                <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
                  <h2 className="font-semibold text-gray-900 flex items-center gap-2 text-sm">
                    <ShoppingCart className="w-4 h-4" />
                    Orden actual
                  </h2>
                  {cartCount > 0 && (
                    <span className="text-xs bg-gray-900 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold">
                      {cartCount}
                    </span>
                  )}
                </div>

                {/* Vacío */}
                {cart.length === 0 && (
                  <div className="px-6 py-12 text-center text-gray-300">
                    <ShoppingCart className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Selecciona productos del menú</p>
                  </div>
                )}

                {/* Items del carrito */}
                {cart.length > 0 && (
                  <>
                    <div className="px-4 py-3 space-y-1 max-h-72 overflow-y-auto">
                      {cart.map(item => (
                        <div
                          key={item.id}
                          className="flex items-center gap-2 py-2 border-b border-gray-50 last:border-0"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-gray-400">${item.price} c/u</p>
                          </div>

                          {/* Controles de cantidad */}
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-6 h-6 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                            >
                              <Minus className="w-3 h-3 text-gray-600" />
                            </button>
                            <span className="w-5 text-center text-sm font-bold text-gray-900">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-6 h-6 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                            >
                              <Plus className="w-3 h-3 text-gray-600" />
                            </button>
                          </div>

                          <div className="w-14 text-right shrink-0">
                            <span className="text-sm font-semibold text-gray-900">
                              ${item.price * item.qty}
                            </span>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-300 hover:text-red-400 transition-colors shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Total y acciones */}
                    <div className="px-5 py-4 border-t border-gray-50">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-gray-500">Total</span>
                        <span className="text-2xl font-bold text-gray-900">${cartTotal}</span>
                      </div>
                      <button
                        onClick={sendToKitchen}
                        className="w-full py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 active:scale-95 transition-all flex items-center justify-center gap-2 text-sm"
                      >
                        Enviar a Cocina
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={clearCart}
                        className="w-full py-2 mt-2 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        Limpiar carrito
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════
            PESTAÑA: PRODUCTOS
        ════════════════════════════════════════════ */}
        {tab === 'products' && (
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Gestión de Productos</h1>
            <p className="text-sm text-gray-400 mb-8">Administra el menú de bebidas disponibles en el POS.</p>

            {/* Formulario nuevo producto */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
                Nuevo Producto
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Nombre</label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))}
                    onKeyDown={e => e.key === 'Enter' && addProduct()}
                    placeholder="Ej: Frappé Moka"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Categoría</label>
                  <select
                    value={newProduct.category}
                    onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white transition-shadow"
                  >
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">Precio ($)</label>
                  <input
                    type="number"
                    value={newProduct.price}
                    onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))}
                    onKeyDown={e => e.key === 'Enter' && addProduct()}
                    placeholder="0.00"
                    min="0"
                    step="0.5"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow"
                  />
                </div>
              </div>
              <button
                onClick={addProduct}
                disabled={!newProduct.name.trim() || !newProduct.price || parseFloat(newProduct.price) <= 0}
                className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition-all"
              >
                <Plus className="w-4 h-4" />
                Agregar Producto
              </button>
            </div>

            {/* Lista de productos agrupados por categoría */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                  Menú — {products.length} productos
                </p>
              </div>

              {CATEGORIES.filter(cat => products.some(p => p.category === cat)).map(cat => {
                const catProducts = products.filter(p => p.category === cat);
                return (
                  <div key={cat} className="border-b border-gray-50 last:border-0">
                    <div className="px-5 py-2.5 bg-gray-50 flex items-center gap-2">
                      <Badge category={cat} />
                      <span className="text-xs text-gray-400">{catProducts.length} productos</span>
                    </div>
                    {catProducts.map(p => (
                      <div
                        key={p.id}
                        className="px-5 py-3.5 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 group"
                      >
                        <span className="text-sm font-medium text-gray-800">{p.name}</span>
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-gray-900">${p.price}</span>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="text-gray-200 group-hover:text-gray-400 hover:!text-red-400 transition-colors p-1 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}

              {products.length === 0 && (
                <div className="py-16 text-center text-gray-300">
                  <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">Sin productos. Agrega el primero.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════
            PESTAÑA: REPORTES
        ════════════════════════════════════════════ */}
        {tab === 'reports' && (
          <div className="max-w-2xl">
            <div className="flex items-center justify-between mb-1">
              <h1 className="text-2xl font-bold text-gray-900">Reporte del Día</h1>
              <button
                onClick={() => setShowCashClose(true)}
                className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 active:scale-95 transition-all shadow-sm"
              >
                <Printer className="w-4 h-4" />
                Cierre de Caja
              </button>
            </div>
            <p className="text-sm text-gray-400 mb-8">
              {new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            {/* KPIs */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-gray-600" />
                  </div>
                  <p className="text-sm text-gray-500 font-medium">Total del día</p>
                </div>
                <p className="text-3xl font-bold text-gray-900 tabular-nums">
                  ${totalRevenue.toFixed(2)}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-gray-600" />
                  </div>
                  <p className="text-sm text-gray-500 font-medium">Órdenes entregadas</p>
                </div>
                <p className="text-3xl font-bold text-gray-900 tabular-nums">{totalOrders}</p>
              </div>
            </div>

            {/* Desglose por categoría */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                  Ventas por Categoría
                </p>
              </div>

              {CATEGORIES.map(cat => {
                const data = salesByCategory[cat];
                const pct  = totalRevenue > 0 ? (data.revenue / totalRevenue) * 100 : 0;
                return (
                  <div key={cat} className="px-5 py-4 border-b border-gray-50 last:border-0">
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-3">
                        <Badge category={cat} />
                        <span className="text-sm text-gray-400">
                          {data.units} {data.units === 1 ? 'unidad' : 'unidades'}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-gray-900">${data.revenue.toFixed(2)}</span>
                        <span className="text-xs text-gray-400 ml-1.5">{pct.toFixed(0)}%</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1">
                      <div
                        className="bg-gray-800 h-1 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}

              {totalOrders === 0 && (
                <div className="py-12 text-center text-gray-300">
                  <BarChart2 className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">Sin ventas registradas hoy</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ════════════════════════════════════════════
          MODAL: Cierre de Caja
      ════════════════════════════════════════════ */}
      {showCashClose && (
        <div
          className="fixed inset-0 bg-black/25 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={e => e.target === e.currentTarget && setShowCashClose(false)}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">

            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Cierre de Caja</h2>
              <button
                onClick={() => setShowCashClose(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-5">
              {/* Resumen */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  Resumen del día
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total recaudado</span>
                    <span className="text-lg font-bold text-gray-900">${totalRevenue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Órdenes entregadas</span>
                    <span className="font-semibold text-gray-900">{totalOrders}</span>
                  </div>
                  {CATEGORIES.filter(cat => salesByCategory[cat].units > 0).length > 0 && (
                    <div className="border-t border-gray-200 mt-3 pt-3 space-y-1.5">
                      {CATEGORIES.filter(cat => salesByCategory[cat].units > 0).map(cat => (
                        <div key={cat} className="flex justify-between items-center">
                          <span className="text-xs text-gray-500 flex items-center gap-2">
                            <Badge category={cat} />
                          </span>
                          <span className="text-xs text-gray-600 tabular-nums">
                            {salesByCategory[cat].units} uds · ${salesByCategory[cat].revenue.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Advertencia */}
              <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl p-3.5 mb-5">
                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 leading-relaxed">
                  Esta acción reseteará el contador de ventas del día a cero.
                  El menú de productos no se verá afectado.
                </p>
              </div>

              <button
                onClick={closeCash}
                className="w-full py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 active:scale-95 transition-all"
              >
                Confirmar Cierre
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════
          MODAL: Documentación / funcionamiento.txt
      ════════════════════════════════════════════ */}
      {showDocs && (
        <div
          className="fixed inset-0 bg-black/25 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={e => e.target === e.currentTarget && setShowDocs(false)}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[82vh] flex flex-col">

            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div>
                <h2 className="font-bold text-gray-900">Documentación</h2>
                <p className="text-xs text-gray-400 mt-0.5">funcionamiento.txt</p>
              </div>
              <button
                onClick={() => setShowDocs(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <pre className="text-xs text-gray-600 whitespace-pre-wrap font-mono bg-gray-50 rounded-xl p-4 leading-relaxed border border-gray-100">
                {DOCS}
              </pre>
            </div>

            <div className="px-5 py-4 border-t border-gray-100 shrink-0">
              <button
                onClick={copyDocs}
                className={`text-sm font-medium transition-colors px-4 py-2 rounded-xl ${
                  copyDone
                    ? 'bg-emerald-50 text-emerald-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                }`}
              >
                {copyDone ? '✓ Copiado al portapapeles' : 'Copiar como texto (funcionamiento.txt)'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
