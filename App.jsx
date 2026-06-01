[10:26, 01/06/2026] Rodrigo Silva: import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
[10:27, 01/06/2026] Rodrigo Silva: import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// ─── CONFIGURAÇÃO DO BANCO DE DADOS NA NUVEM ──────────────────────────────────
// Substitua os valores abaixo pelas credenciais do seu projeto no Supabase
const SUPABASE_URL = "SUA_URL_DO_SUPABASE_AQUI";
const SUPABASE_ANON_KEY = "SUA_CHAVE_ANON_DO_SUPABASE_AQUI";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ─── DEFAULT DATA ───────────────────────────────────────────────────────────
const defaultData = {
  users: [
    { id: 1, username: "admin", password: "admin123", role: "adm", name: "ADM Principal" },
    { id: 2, username: "lider", password: "lider123", role: "lider", name: "Líder da Fac" },
    { id: 3, username: "vendedor1", password: "v123", role: "vendedor", name: "Vendedor 1" },
  ],
  catalog: [
    { id: 1, name: "AK-47", price: 5000, category: "Armas" },
    { id: 2, name: "Pistola .50", price: 2500, category: "Armas" },
    { id: 3, name: "Colete Pesado", price: 3000, category: "Equipamentos" },
    { id: 4, name: "Munição Básica (50x)", price: 800, category: "Munição" },
  ],
  sales: [],
};

// ─── CLOUD STORAGE HELPERS ──────────────────────────────────────────────────
async function loadDataFromCloud() {
  try {
    const { data, error } = await supabase
      .from("gta_fac_data")
      .select("dados")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return defaultData;
    
    const parsed = data.dados;
    return {
      users: parsed.users || defaultData.users,
      catalog: parsed.catalog || defaultData.catalog,
      sales: parsed.sales || [],
    };
  } catch {
    return defaultData;
  }
}

async function saveDataToCloud(data) {
  try {
    await supabase
      .from("gta_fac_data")
      .upsert({ id: 1, dados: data });
  } catch (err) {
    console.error("Erro ao salvar dados na nuvem:", err);
  }
}

// ─── ICONS ──────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18 }) => {
  const icons = {
    logout: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    trash: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>,
    cart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
    chart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    book: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
    shield: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    reset: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.88"/></svg>,
    dollar: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  };
  return icons[name] || null;
};

// ─── FORMAT ─────────────────────────────────────────────────────────────────
const fmt = (n) => "R$\u00a0" + Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 2 });

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [data, setData] = useState(defaultData);
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDataFromCloud().then((cloudData) => {
      setData(cloudData);
      setLoading(false);
    });
  }, []);

  const persist = (newData) => {
    setData(newData);
    saveDataToCloud(newData);
  };

  if (loading) {
    return (
      <div style={{ ...styles.loginWrap, color: C.accent, fontSize: 16 }}>
        Carregando dados da Facção...
      </div>
    );
  }

  if (!user) return <Login data={data} onLogin={(u) => { setUser(u); setPage(u.role === "vendedor" ? "catalogo" : "relatorios"); }} />;

  return (
    <div style={styles.app}>
      <Sidebar user={user} page={page} setPage={setPage} onLogout={() => { setUser(null); setPage("login"); }} />
      <main style={styles.main}>
        {page === "catalogo" && <Catalogo data={data} user={user} persist={persist} />}
        {page === "relatorios" && <Relatorios data={data} user={user} persist={persist} />}
        {page === "usuarios" && user.role === "adm" && <Usuarios data={data} persist={persist} />}
        {page === "admin_catalogo" && user.role === "adm" && <AdminCatalogo data={data} persist={persist} />}
      </main>
    </div>
  );
}

// ─── LOGIN ───────────────────────────────────────────────────────────────────
function Login({ data, onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const found = data.users.find(u => u.username === username && u.password === password);
    if (found) onLogin(found);
    else setError("Usuário ou senha incorretos.");
  };

  return (
    <div style={styles.loginWrap}>
      <div style={styles.loginBox}>
        <div style={styles.loginLogo}>
          <Icon name="shield" size={40} />
        </div>
        <h1 style={styles.loginTitle}>FACÇÃO</h1>
        <p style={styles.loginSub}>Sistema de Vendas Interno</p>
        <div style={styles.field}>
          <label style={styles.label}>USUÁRIO</label>
          <input style={styles.input} value={username} onChange={e => setUsername(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} placeholder="seu usuário" autoComplete="off" />
        </div>
        <div style={styles.field}>
          <label style={styles.label}>SENHA</label>
          <input style={styles.input} type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} placeholder="••••••••" />
        </div>
        {error && <p style={styles.error}>{error}</p>}
        <button style={styles.btnPrimary} onClick={handleLogin}>ENTRAR</button>
      </div>
    </div>
  );
}

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
function Sidebar({ user, page, setPage, onLogout }) {
  const navItems = [];
  if (user.role === "vendedor") {
    navItems.push({ id: "catalogo", label: "Registrar Venda", icon: "cart" });
    navItems.push({ id: "relatorios", label: "Minhas Vendas", icon: "chart" });
  }
  if (user.role === "lider") {
    navItems.push({ id: "relatorios", label: "Relatórios", icon: "chart" });
  }
  if (user.role === "adm") {
    navItems.push({ id: "relatorios", label: "Relatórios", icon: "chart" });
    navItems.push({ id: "admin_catalogo", label: "Catálogo", icon: "book" });
    navItems.push({ id: "usuarios", label: "Usuários", icon: "user" });
  }

  const roleLabel = { adm: "ADM", lider: "Líder", vendedor: "Vendedor" };
  const roleColor = { adm: "#ff4444", lider: "#ffaa00", vendedor: "#00cc77" };

  return (
    <aside style={styles.sidebar}>
      <div style={styles.sidebarTop}>
        <div style={styles.sidebarBrand}>
          <span style={styles.brandIcon}><Icon name="shield" size={22} /></span>
          <span style={styles.brandName}>FAC SYSTEM</span>
        </div>
        <div style={styles.sidebarUser}>
          <div style={styles.sidebarUserName}>{user.name}</div>
          <div style={{ ...styles.sidebarRole, color: roleColor[user.role] }}>{roleLabel[user.role]}</div>
        </div>
        <nav style={styles.nav}>
          {navItems.map(item => (
            <button key={item.id} style={{ ...styles.navBtn, ...(page === item.id ? styles.navBtnActive : {}) }} onClick={() => setPage(item.id)}>
              <span style={styles.navIcon}><Icon name={item.icon} size={16} /></span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <button style={styles.logoutBtn} onClick={onLogout}>
        <Icon name="logout" size={16} /> Sair
      </button>
    </aside>
  );
}

// ─── CATALOGO (VENDEDOR) ──────────────────────────────────────────────────────
function Catalogo({ data, user, persist }) {
  const [cart, setCart] = useState([]);
  const [qtys, setQtys] = useState({});
  const [saved, setSaved] = useState(false);
  const [note, setNote] = useState("");

  const categories = [...new Set(data.catalog.map(i => i.category))];

  const addToCart = (item) => {
    const qty = parseInt(qtys[item.id] || 1);
    setCart(prev => {
      const exists = prev.find(c => c.id === item.id);
      if (exists) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + qty } : c);
      return [...prev, { ...item, qty }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(c => c.id !== id));
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const finalizeSale = () => {
    if (cart.length === 0) return;
    const sale = {
      id: Date.now(),
      vendedor_id: user.id,
      vendedor_name: user.name,
      items: cart,
      total,
      note,
      date: new Date().toLocaleString("pt-BR"),
    };
    persist({ ...data, sales: [...data.sales, sale] });
    setCart([]);
    setNote("");
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={styles.pageWrap}>
      <h2 style={styles.pageTitle}>Registrar Venda</h2>
      <div style={styles.catalogLayout}>
        <div style={styles.catalogLeft}>
          {categories.map(cat => (
            <div key={cat} style={styles.catSection}>
              <div style={styles.catLabel}>{cat}</div>
              <div style={styles.itemsGrid}>
                {data.catalog.filter(i => i.category === cat).map(item => (
                  <div key={item.id} style={styles.itemCard}>
                    <div style={styles.itemName}>{item.name}</div>
                    <div style={styles.itemPrice}>{fmt(item.price)}</div>
                    <div style={styles.itemActions}>
                      <input
                        type="number"
                        min="1"
                        value={qtys[item.id] || 1}
                        onChange={e => setQtys(p => ({ ...p, [item.id]: e.target.value }))}
                        style={styles.qtyInput}
                      />
                      <button style={styles.btnAdd} onClick={() => addToCart(item)}>
                        <Icon name="plus" size={14} /> Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {data.catalog.length === 0 && <p style={styles.empty}>Catálogo vazio. Peça ao ADM para adicionar itens.</p>}
        </div>

        <div style={styles.cartBox}>
          <div style={styles.cartTitle}><Icon name="cart" size={16} /> Carrinho</div>
          {cart.length === 0 && <p style={styles.empty}>Nenhum item adicionado.</p>}
          {cart.map(c => (
            <div key={c.id} style={styles.cartItem}>
              <div>
                <div style={styles.cartItemName}>{c.name}</div>
                <div style={styles.cartItemSub}>{c.qty}x · {fmt(c.price)}</div>
              </div>
              <div style={styles.cartItemRight}>
                <span style={styles.cartItemTotal}>{fmt(c.price * c.qty)}</span>
                <button style={styles.btnTrash} onClick={() => removeFromCart(c.id)}><Icon name="trash" size={14} /></button>
              </div>
            </div>
          ))}
          {cart.length > 0 && (
            <>
              <div style={styles.cartTotal}>Total: <strong>{fmt(total)}</strong></div>
              <textarea
                placeholder="Observação (opcional)..."
                value={note}
                onChange={e => setNote(e.target.value)}
                style={styles.noteInput}
              />
              <button style={styles.btnConfirm} onClick={finalizeSale}>
                <Icon name="check" size={16} /> Confirmar Venda
              </button>
            </>
          )}
          {saved && <div style={styles.savedBadge}><Icon name="check" size={14} /> Venda registrada!</div>}
        </div>
      </div>
    </div>
  );
}

// ─── RELATÓRIOS ───────────────────────────────────────────────────────────────
function Relatorios({ data, user, persist }) {
  const [confirmClear, setConfirmClear] = useState(false);

  const isLiderOrAdm = user.role === "lider" || user.role === "adm";
  const sales = isLiderOrAdm ? data.sales : data.sales.filter(s => s.vendedor_id === user.id);

  const vendedores = data.users.filter(u => u.role === "vendedor");

  const totalGeral = sales.reduce((s, v) => s + v.total, 0);

  const perVendedor = vendedores.map(v => {
    const vs = sales.filter(s => s.vendedor_id === v.id);
    return { ...v, count: vs.length, total: vs.reduce((s, x) => s + x.total, 0) };
  }).filter(v => isLiderOrAdm || v.id === user.id);

  const clearSales = () => {
    persist({ ...data, sales: [] });
    setConfirmClear(false);
  };

  const exportReport = () => {
    const lines = [
      "=== RELATÓRIO DE VENDAS ===",
      Gerado em: ${new Date().toLocaleString("pt-BR")},
      "",
      "--- RESUMO POR VENDEDOR ---",
      ...perVendedor.map(v => ${v.name}: ${v.count} venda(s) · ${fmt(v.total)}),
      "",
      TOTAL GERAL: ${fmt(totalGeral)},
      "",
      "--- VENDAS DETALHADAS ---",
      ...sales.map(s => [${s.date}] ${s.vendedor_name} → ${fmt(s.total)}${s.note ? " | Obs: " + s.note : ""}),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = relatorio_${Date.now()}.txt; a.click();
  };

  return (
    <div style={styles.pageWrap}>
      <div style={styles.pageHeader}>
        <h2 style={styles.pageTitle}>{isLiderOrAdm ? "Relatório Geral" : "Minhas Vendas"}</h2>
        {isLiderOrAdm && (
          <div style={styles.headerActions}>
            <button style={styles.btnSecondary} onClick={exportReport}><Icon name="dollar" size={14} /> Exportar</button>
            {!confirmClear
              ? <button style={styles.btnDanger} onClick={() => setConfirmClear(true)}><Icon name="reset" size={14} /> Limpar</button>
              : <div style={styles.confirmRow}>
                  <span style={{ color: "#ffaa00", fontSize: 13 }}>Confirmar?</span>
                  <button style={styles.btnDanger} onClick={clearSales}><Icon name="check" size={14} /> Sim</button>
                  <button style={styles.btnSecondary} onClick={() => setConfirmClear(false)}><Icon name="x" size={14} /> Não</button>
                </div>
            }
          </div>
        )}
      </div>

      {isLiderOrAdm && (
        <div style={styles.statsRow}>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Total da Fac</div>
            <div style={styles.statValue}>{fmt(totalGeral)}</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Vendas Registradas</div>
            <div style={styles.statValue}>{sales.length}</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statLabel}>Vendedores Ativos</div>
            <div style={styles.statValue}>{perVendedor.filter(v => v.count > 0).length}</div>
          </div>
        </div>
      )}

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Por Vendedor</div>
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Vendedor</th>
                <th style={styles.th}>Vendas</th>
                <th style={styles.th}>Total</th>
              </tr>
            </thead>
            <tbody>
              {perVendedor.map(v => (
                <tr key={v.id} style={styles.tr}>
                  <td style={styles.td}>{v.name}</td>
                  <td style={styles.td}>{v.count}</td>
                  <td style={{ ...styles.td, color: "#00cc77", fontWeight: 600 }}>{fmt(v.total)}</td>
                </tr>
              ))}
              {perVendedor.length === 0 && <tr><td colSpan={3} style={{ ...styles.td, opacity: 0.5, textAlign: "center" }}>Nenhuma venda.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Histórico Detalhado</div>
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Data</th>
                {isLiderOrAdm && <th style={styles.th}>Vendedor</th>}
                <th style={styles.th}>Itens</th>
                <th style={styles.th}>Total</th>
                <th style={styles.th}>Obs</th>
              </tr>
            </thead>
            <tbody>
              {[...sales].reverse().map(s => (
                <tr key={s.id} style={styles.tr}>
                  <td style={styles.td}>{s.date}</td>
                  {isLiderOrAdm && <td style={styles.td}>{s.vendedor_name}</td>}
                  <td style={styles.td}>{s.items.map(i => ${i.name} x${i.qty}).join(", ")}</td>
                  <td style={{ ...styles.td, color: "#00cc77", fontWeight: 600 }}>{fmt(s.total)}</td>
                  <td style={{ ...styles.td, opacity: 0.6 }}>{s.note || "—"}</td>
                </tr>
              ))}
              {sales.length === 0 && <tr><td colSpan={5} style={{ ...styles.td, opacity: 0.5, textAlign: "center" }}>Sem vendas registradas.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN CATÁLOGO ───────────────────────────────────────────────────────────
function AdminCatalogo({ data, persist }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [cat, setCat] = useState("");

  const addItem = () => {
    if (!name || !price) return;
    const item = { id: Date.now(), name, price: parseFloat(price), category: cat || "Geral" };
    persist({ ...data, catalog: [...data.catalog, item] });
    setName(""); setPrice(""); setCat("");
  };

  const removeItem = (id) => persist({ ...data, catalog: data.catalog.filter(i => i.id !== id) });