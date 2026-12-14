import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  dashboardActivity,
  initialConsultations,
  initialProducts,
  initialTickets,
  initialUsers,
  productCategories,
} from './data/mockData';
import { dateTimestamp, formatDateLong, formatJalali, formatNumber, statusTone, toPersianDigits } from './utils/formatters';


import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/500.css';
import '@fontsource/vazirmatn/600.css';
import '@fontsource/vazirmatn/700.css';
import '@fontsource/vazirmatn/800.css';
import "./Admin.css"

const iconPaths = {
  dashboard: ['M4 13h6V4H4v9Zm0 7h6v-5H4v5Zm10 0h6v-9h-6v9Zm0-16v5h6V4h-6Z'],
  package: ['m16.5 9.4-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z', 'M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12'],
  plus: ['M12 5v14M5 12h14'],
  ticket: ['M20 12a2 2 0 0 0 0-4V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3Z', 'M13 5h.01M13 9h.01M13 13h.01M13 17h.01'],
  message: ['M21 11.5a8.38 8.38 0 0 1-9 8.5 8.7 8.7 0 0 1-3.7-.8L3 21l1.8-4.4A8.38 8.38 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z'],
  users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75'],
  logOut: ['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', 'm16 17 5-5-5-5M21 12H9'],
  menu: ['M4 6h16M4 12h16M4 18h16'],
  search: ['m21 21-4.35-4.35', 'M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z'],
  bell: ['M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4'],
  chevronDown: ['m6 9 6 6 6-6'],
  chevronLeft: ['m15 18-6-6 6-6'],
  chevronRight: ['m9 18 6-6-6-6'],
  arrowUp: ['M12 19V5M5 12l7-7 7 7'],
  arrowDown: ['M12 5v14m7-7-7 7-7-7'],
  eye: ['M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'],
  edit: ['M12 20h9', 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z'],
  trash: ['M3 6h18M8 6V4h8v2m-9 0 1 15h8l1-15M10 11v6M14 11v6'],
  filter: ['M4 5h16M7 12h10m-7 7h4'],
  calendar: ['M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z'],
  more: ['M5 12h.01M12 12h.01M19 12h.01'],
  x: ['M6 6l12 12M18 6 6 18'],
  check: ['m5 12 4 4L19 6'],
  checkCircle: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'm9 11 3 3L22 4'],
  alert: ['M10.3 3.2 2.2 17a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.2a2 2 0 0 0-3.4 0Z', 'M12 9v4M12 17h.01'],
  copy: ['M8 8h11v12H8z', 'M5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1'],
  lock: ['M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4'],
  user: ['M20 21a8 8 0 0 0-16 0', 'M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z'],
  help: ['M9.1 9a3 3 0 1 1 5.8 1c0 2-3 2-3 4', 'M12 18h.01', 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z'],
  image: ['M4 4h16v16H4z', 'm4 16 4-4 3 3 3-4 6 5', 'M15.5 8.5h.01'],
  upload: ['M12 16V4m0 0L7 9m5-5 5 5M5 20h14'],
  star: ['m12 3 2.78 5.63 6.22.9-4.5 4.38 1.06 6.2L12 17.18 6.44 20.1l1.06-6.2L3 9.53l6.22-.9L12 3Z'],
  trending: ['M3 17l6-6 4 4 8-8', 'M15 7h6v6'],
  clock: ['M12 6v6l4 2', 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z'],
  file: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z', 'M14 2v6h6M8 13h8M8 17h6'],
  refresh: ['M21 12a9 9 0 0 0-15.2-6.5L3 8', 'M3 3v5h5', 'M3 12a9 9 0 0 0 15.2 6.5L21 16', 'M21 21v-5h-5'],
  arrowLeft: ['M19 12H5m7 7-7-7 7-7'],
  arrowRight: ['M5 12h14m-7-7 7 7-7 7'],
  download: ['M12 3v12m0 0 5-5m-5 5-5-5M4 21h16'],
  grid: ['M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],
  list: ['M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'],
};

function Icon({ name, size = 20, strokeWidth = 1.8 }) {
  const paths = iconPaths[name] || iconPaths.help;
  return <svg className="icon-admin" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths.map((d, i) => <path key={i} d={d} />)}</svg>;
}

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch { return fallback; }
};

const routeTitles = {
  dashboard: ['داشبورد', 'خانه / داشبورد'],
  products: ['محصولات', 'مدیریت کاتالوگ / محصولات'],
  create: ['ثبت محصول جدید', 'مدیریت کاتالوگ / ثبت محصول جدید'],
  tickets: ['تیکت‌ها', 'ارتباط با مشتری / تیکت‌ها'],
  consultations: ['درخواست‌های مشاوره', 'ارتباط با مشتری / درخواست‌های مشاوره'],
  users: ['کاربران', 'مدیریت سیستم / کاربران'],
};

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash.replace('#/', '') || 'dashboard');
  useEffect(() => {
    const listener = () => setRoute(window.location.hash.replace('#/', '') || 'dashboard');
    window.addEventListener('hashchange', listener);
    return () => window.removeEventListener('hashchange', listener);
  }, []);
  const navigate = (next) => { window.location.hash = `/${next}`; setRoute(next); };
  return [route, navigate];
}

function IconButton({ label, icon, onClick, variant = '', badge }) {
  return <button className={`icon-button-admin ${variant ? `${variant}-admin` : ""}`} aria-label={label} title={label} onClick={onClick}><Icon name={icon} size={19} />{badge ? <span className="notification-dot-admin">{badge}</span> : null}</button>;
}

function StatusPill({ status }) {
  return <span className={`status-pill-admin ${statusTone(status)}-admin`}><span className="status-dot-admin" />{status}</span>;
}

function Toasts({ toasts, onClose }) {
  return <div className="toast-stack-admin" aria-live="polite">{toasts.map((toast) => <div className={`toast-admin toast-${toast.type}-admin`} key={toast.id}><Icon name={toast.type === 'error' ? 'alert' : 'checkCircle'} size={18} /><span>{toast.message}</span><button aria-label="بستن پیام" onClick={() => onClose(toast.id)}><Icon name="x" size={15} /></button></div>)}</div>;
}

function Modal({ title, children, onClose, size = '' }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeRef.current();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [href], [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);
  return <div className="modal-backdrop-admin" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><div className={`modal-admin ${size}`} ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="active-modal-title"><div className="modal-head-admin"><div><span className="eyebrow-admin">CAFE SANG / DEMO</span><h3 id="active-modal-title">{title}</h3></div><IconButton label="بستن" icon="x" onClick={onClose} /></div>{children}</div></div>;
}

function Field({ label, required, children, hint, className = '' }) {
  return <label className={`field-admin ${className}`}><span className="field-label-admin">{label}{required ? <b> *</b> : null}</span>{children}{hint ? <span className="field-hint-admin">{hint}</span> : null}</label>;
}

function SelectField({ label, value, onChange, options, required, className = '' }) {
  return <Field label={label} required={required} className={className}><div className="select-wrap-admin"><select value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select><Icon name="chevronDown" size={17} /></div></Field>;
}

function EmptyState({ icon = 'package', title, body, action }) {
  return <div className="empty-state-admin"><div className="empty-icon-admin"><Icon name={icon} size={28} /></div><h3>{title}</h3><p>{body}</p>{action}</div>;
}

function PageHeader({ title, breadcrumb, description, action, onMenu }) {
  return <div className="page-header-admin"><button className="mobile-menu-admin" onClick={onMenu} aria-label="باز کردن منو"><Icon name="menu" size={21} /></button><div className="page-heading-admin"><div className="breadcrumb-admin"><span>خانه</span><Icon name="chevronLeft" size={14} /><span>{breadcrumb}</span></div><h1>{title}</h1>{description ? <p>{description}</p> : null}</div>{action ? <div className="page-actions-admin">{action}</div> : null}</div>;
}

function Admin() {
  const [route, navigate] = useHashRoute();
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem('cafe-sang-auth') === 'true');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [products, setProducts] = useState(() => readStorage('cafe-sang-products', initialProducts));
  const [tickets, setTickets] = useState(() => readStorage('cafe-sang-tickets', initialTickets));
  const [consultations, setConsultations] = useState(() => readStorage('cafe-sang-consultations', initialConsultations));
  const [users, setUsers] = useState(() => readStorage('cafe-sang-users', initialUsers));
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);

  useEffect(() => { localStorage.setItem('cafe-sang-products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('cafe-sang-tickets', JSON.stringify(tickets)); }, [tickets]);
  useEffect(() => { localStorage.setItem('cafe-sang-consultations', JSON.stringify(consultations)); }, [consultations]);
  useEffect(() => { localStorage.setItem('cafe-sang-users', JSON.stringify(users)); }, [users]);
  useEffect(() => { setMobileSidebar(false); }, [route]);

  const toast = (message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => setToasts((current) => current.filter((item) => item.id !== id)), 3600);
  };
  const closeToast = (id) => setToasts((current) => current.filter((item) => item.id !== id));
  const login = () => { sessionStorage.setItem('cafe-sang-auth', 'true'); setAuthenticated(true); navigate('dashboard'); toast('خوش آمدید؛ ورود با موفقیت انجام شد'); };
  const logout = () => { sessionStorage.removeItem('cafe-sang-auth'); setAuthenticated(false); navigate('dashboard'); toast('از حساب نمایشی خارج شدید'); };

  if (!authenticated) return <><AuthPage onLogin={login} onRegister={(newUser) => { setUsers((current) => [newUser, ...current]); toast('حساب نمایشی شما ساخته شد؛ حالا وارد شوید'); }} /></>;

  const pageKey = route.startsWith('product-') ? 'create' : route;
  const [pageTitle, pageBreadcrumb] = routeTitles[pageKey] || routeTitles.dashboard;
  const isForm = route === 'create' || route.startsWith('product-edit-');

  return <div className={`app-shell-admin ${sidebarCollapsed ? 'sidebar-is-collapsed-admin' : ''}`}>
    <Sidebar route={route} collapsed={sidebarCollapsed} mobileOpen={mobileSidebar} onToggle={() => setSidebarCollapsed((current) => !current)} onNavigate={navigate} onLogout={logout} />
    {mobileSidebar ? <button className="sidebar-overlay-admin" aria-label="بستن منو" onClick={() => setMobileSidebar(false)} /> : null}
    <main className="main-shell-admin">
      <Header onLogout={logout} onMenu={() => setMobileSidebar(true)} onHelp={() => toast('راهنما: از منوی سمت راست برای جابه‌جایی بین بخش‌ها استفاده کنید.')} onBell={() => toast('اعلان تازه‌ای برای نمایش وجود ندارد.')} />
      <div className="page-container-admin">
        {isForm ? <ProductFormPage products={products} onSave={(product, isDraft) => { setProducts((current) => { const exists = current.some((item) => item.id === product.id); return exists ? current.map((item) => item.id === product.id ? product : item) : [product, ...current]; }); toast(isDraft ? 'پیش‌نویس محصول ذخیره شد' : 'محصول با موفقیت منتشر شد'); navigate('products'); }} onCancel={() => navigate('products')} route={route} onMenu={() => setMobileSidebar(true)} /> : null}
        {route === 'dashboard' ? <DashboardPage products={products} tickets={tickets} consultations={consultations} users={users} onNavigate={navigate} onTicket={(ticket) => setModal({ type: 'ticket', ticket })} onProductView={(product) => setModal({ type: 'product', product })} onProductDelete={(product) => setModal({ type: 'delete-product', product })} onMenu={() => setMobileSidebar(true)} /> : null}
        {route === 'products' ? <ProductsPage products={products} onNavigate={navigate} onDelete={(product) => setModal({ type: 'delete-product', product })} onView={(product) => setModal({ type: 'product', product })} onMenu={() => setMobileSidebar(true)} /> : null}
        {route === 'tickets' ? <TicketsPage tickets={tickets} setTickets={setTickets} toast={toast} onModal={(ticket) => setModal({ type: 'ticket', ticket })} onMenu={() => setMobileSidebar(true)} /> : null}
        {route === 'consultations' ? <ConsultationsPage consultations={consultations} setConsultations={setConsultations} toast={toast} onModal={(item) => setModal({ type: 'consultation', item })} onMenu={() => setMobileSidebar(true)} /> : null}
        {route === 'users' ? <UsersPage users={users} onRoleChange={(user) => setModal({ type: 'role', user })} onMenu={() => setMobileSidebar(true)} /> : null}
      </div>
    </main>
    {modal?.type === 'delete-product' ? <Modal title="حذف محصول" onClose={() => setModal(null)}><div className="confirm-body-admin"><div className="confirm-icon-admin danger-admin"><Icon name="trash" size={24} /></div><h3>این محصول حذف شود؟</h3><p>«{modal.product.name}» از کاتالوگ نمایشی حذف خواهد شد و این عمل قابل بازگشت نیست.</p><div className="modal-actions-admin"><button className="button-admin ghost-admin" onClick={() => setModal(null)}>انصراف</button><button className="button-admin danger-button-admin" onClick={() => { setProducts((current) => current.filter((item) => item.id !== modal.product.id)); setModal(null); toast('محصول از کاتالوگ حذف شد'); }}>حذف محصول</button></div></div></Modal> : null}
    {modal?.type === 'product' ? <ProductPreviewModal product={modal.product} onClose={() => setModal(null)} onEdit={() => { setModal(null); navigate(`product-edit-${modal.product.id}`); }} /> : null}
    {modal?.type === 'role' ? <Modal title="تغییر نقش کاربر" onClose={() => setModal(null)}><div className="confirm-body-admin"><div className="confirm-icon-admin gold-admin"><Icon name="users" size={24} /></div><h3>نقش کاربر تغییر کند؟</h3><p>نقش «{modal.user.firstName} {modal.user.lastName}» از {modal.user.role === 'Admin' ? 'ادمین' : 'کاربر'} به {modal.user.role === 'Admin' ? 'کاربر' : 'ادمین'} تغییر می‌کند.</p><div className="modal-actions-admin"><button className="button-admin ghost-admin" onClick={() => setModal(null)}>انصراف</button><button className="button-admin primary-admin" onClick={() => { setUsers((current) => current.map((item) => item.id === modal.user.id ? { ...item, role: item.role === 'Admin' ? 'User' : 'Admin' } : item)); setModal(null); toast('نقش کاربر به‌روزرسانی شد'); }}>تأیید تغییر نقش</button></div></div></Modal> : null}
    {modal?.type === 'ticket' ? <TicketModal ticket={modal.ticket} onClose={() => setModal(null)} /> : null}
    {modal?.type === 'consultation' ? <ConsultationModal item={modal.item} onClose={() => setModal(null)} setConsultations={setConsultations} toast={toast} /> : null}
    <Toasts toasts={toasts} onClose={closeToast} />
  </div>;
}

function AuthPage({ onLogin, onRegister }) {
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState({ username: '', password: '', firstName: '', lastName: '', phone: '', email: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const update = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  const submit = (event) => {
    event.preventDefault(); setError('');
    if (mode === 'login') {
      if (!values.username || !values.password) return setError('نام کاربری و رمز عبور را وارد کنید.');
      if (values.username !== 'admin' || values.password !== 'admin12345') return setError('نام کاربری یا رمز عبور صحیح نیست.');
      setLoading(true); window.setTimeout(() => { setLoading(false); onLogin(); }, 650);
    } else {
      if (!values.firstName || !values.lastName || !values.phone || !values.password || !values.confirmPassword) return setError('لطفاً همه فیلدهای ضروری را تکمیل کنید.');
      if (values.password.length < 6) return setError('رمز عبور باید حداقل ۶ کاراکتر باشد.');
      if (values.password !== values.confirmPassword) return setError('رمز عبور و تکرار آن یکسان نیستند.');
      onRegister({ id: `u-${Date.now()}`, firstName: values.firstName, lastName: values.lastName, phone: values.phone, email: values.email, joinedAt: new Date().toISOString(), role: 'User', status: 'فعال' });
      setMode('login'); setValues((current) => ({ ...current, username: values.phone, password: '', confirmPassword: '' }));
    }
  };
  return <div className="auth-page-admin"><div className="auth-art-admin"><div className="auth-brand-admin"><div className="brand-mark-admin">CS</div><div><strong>کافه سنگ</strong><small>مجموعه سنگ طبیعی</small></div></div><div className="auth-art-copy-admin"><span className="eyebrow-admin light-admin">CAFE SANG / ADMIN SPACE</span><h1>جزئیات خوب،<br /><em>از همین‌جا</em> شروع می‌شوند.</h1><p>فضای کنترل و مدیریت محصولات، مشتریان و گفتگوهای کافه سنگ؛ دقیق، آرام و حرفه‌ای.</p></div><div className="auth-art-footer-admin"><span>پنل مدیریت اختصاصی</span><span>نسخه نمایشی / ۱۴۰۵</span></div></div><div className="auth-panel-admin"><div className="mobile-brand-admin"><div className="brand-mark-admin">CS</div><div><strong>کافه سنگ</strong><small>مجموعه سنگ طبیعی</small></div></div><div className="auth-card-admin"><div className="auth-card-head-admin"><span className="eyebrow-admin">WELCOME BACK</span><h2>{mode === 'login' ? 'ورود به پنل مدیریت' : 'ساخت حساب جدید'}</h2><p>{mode === 'login' ? 'برای ادامه وارد فضای مدیریت کافه سنگ شوید.' : 'حساب نمایشی خود را در چند قدم کوتاه بسازید.'}</p></div>{error ? <div className="form-error-admin"><Icon name="alert" size={17} />{error}</div> : null}<form onSubmit={submit}>
    {mode === 'login' ? <><Field label="نام کاربری" required><div className="input-icon-admin"><Icon name="user" size={18} /><input value={values.username} onChange={(event) => update('username', event.target.value)} placeholder="نام کاربری خود را وارد کنید" autoComplete="username" /></div></Field><Field label="رمز عبور" required><div className="input-icon-admin"><Icon name="lock" size={18} /><input type={showPassword ? 'text' : 'password'} value={values.password} onChange={(event) => update('password', event.target.value)} placeholder="رمز عبور خود را وارد کنید" autoComplete="current-password" /><button type="button" className="input-action-admin" onClick={() => setShowPassword((current) => !current)}>{showPassword ? 'پنهان' : 'نمایش'}</button></div></Field><div className="auth-meta-admin"><span><span className="fake-checkbox-admin active-admin"><Icon name="check" size={12} /></span> مرا به خاطر بسپار</span><button type="button" className="text-button-admin" onClick={() => setError('بازیابی رمز در این نسخه نمایشی فعال نیست.')}>رمز عبور را فراموش کرده‌اید؟</button></div></> : <><div className="form-grid-admin two-admin"><Field label="نام" required><input value={values.firstName} onChange={(event) => update('firstName', event.target.value)} placeholder="نام" /></Field><Field label="نام خانوادگی" required><input value={values.lastName} onChange={(event) => update('lastName', event.target.value)} placeholder="نام خانوادگی" /></Field></div><Field label="شماره موبایل" required><input value={values.phone} onChange={(event) => update('phone', event.target.value)} placeholder="۰۹۱۲ ۱۲۳ ۴۵۶۷" /></Field><Field label="ایمیل" hint="اختیاری"><input type="email" value={values.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" /></Field><Field label="رمز عبور" required><input type="password" value={values.password} onChange={(event) => update('password', event.target.value)} placeholder="حداقل ۶ کاراکتر" /></Field><Field label="تکرار رمز عبور" required><input type="password" value={values.confirmPassword} onChange={(event) => update('confirmPassword', event.target.value)} placeholder="رمز عبور را دوباره وارد کنید" /></Field></>}
    <button className="button-admin primary-admin auth-submit-admin" type="submit" disabled={loading}>{loading ? <><span className="spinner-admin" />در حال بررسی...</> : mode === 'login' ? <>ورود به پنل <Icon name="arrowLeft" size={17} /></> : <>ساخت حساب <Icon name="arrowLeft" size={17} /></>}</button>
  </form><div className="auth-switch-admin">{mode === 'login' ? <>حساب کاربری ندارید؟ <button onClick={() => { setMode('register'); setError(''); }}>ثبت‌نام کنید</button></> : <>قبلاً ثبت‌نام کرده‌اید؟ <button onClick={() => { setMode('login'); setError(''); }}>وارد شوید</button></>}</div>{mode === 'login' ? <div className="demo-hint-admin"><Icon name="help" size={16} /><span>اطلاعات حساب آزمایشی را دستی وارد کنید.</span></div> : null}</div><div className="auth-legal-admin">این پنل یک محیط Frontend نمایشی است و اطلاعات واقعی را پردازش نمی‌کند.</div></div></div>;
}

function Sidebar({ route, collapsed, mobileOpen, onToggle, onNavigate, onLogout }) {
  const links = [{ key: 'dashboard', label: 'داشبورد', icon: 'dashboard' }, { key: 'products', label: 'محصولات', icon: 'package' }, { key: 'create', label: 'ثبت محصول جدید', icon: 'plus' }, { key: 'tickets', label: 'تیکت‌ها', icon: 'ticket', count: '۸' }, { key: 'consultations', label: 'درخواست‌های مشاوره', icon: 'message', count: '۸' }, { key: 'users', label: 'کاربران', icon: 'users' }];
  return <aside className={`sidebar-admin ${mobileOpen ? 'mobile-open-admin' : ''}`}><div className="sidebar-top-admin"><div className="sidebar-brand-admin"><div className="brand-mark-admin">CS</div><div className="brand-copy-admin"><strong>کافه سنگ</strong><span>پنل مدیریت</span></div></div><button className="collapse-button-admin" onClick={onToggle} aria-label="جمع کردن منو"><Icon name="chevronRight" size={18} /></button></div><div className="sidebar-label-admin">منوی اصلی</div><nav className="sidebar-nav-admin">{links.map((link) => { const active = link.key === 'create' ? route === 'create' || route.startsWith('product-edit-') : route === link.key; return <button key={link.key} className={`sidebar-link-admin ${active ? 'active-admin' : ''}`} onClick={() => onNavigate(link.key)}><span className="sidebar-link-icon-admin"><Icon name={link.icon} size={19} /></span><span className="sidebar-link-label-admin">{link.label}</span>{link.count ? <span className="nav-count-admin">{link.count}</span> : null}</button>; })}</nav><div className="sidebar-bottom-admin"><div className="sidebar-note-admin"><div className="note-icon-admin"><Icon name="star" size={15} /></div><div className="sidebar-link-label-admin"><strong>فضای دقیق‌تر برای شما</strong><span>کاتالوگ را به‌روز نگه دارید.</span></div></div><button className="sidebar-link-admin logout-link-admin" onClick={onLogout}><span className="sidebar-link-icon-admin"><Icon name="logOut" size={19} /></span><span className="sidebar-link-label-admin">خروج از حساب</span></button><div className="sidebar-version-admin sidebar-link-label-admin">Cafe Sang Admin · 1.0.0</div></div></aside>;
}

function Header({ onLogout, onMenu, onHelp, onBell }) {
  return <header className="topbar-admin"><button className="topbar-menu-admin" onClick={onMenu} aria-label="باز کردن منو"><Icon name="menu" size={22} /></button><div className="topbar-spacer-admin" /><div className="topbar-actions-admin"><IconButton label="راهنما" icon="help" onClick={onHelp} /><IconButton label="اعلان‌ها" icon="bell" badge="۳" onClick={onBell} /><div className="profile-menu-admin"><div className="avatar-admin">AR</div><div className="profile-info-admin"><strong>آرمان رضایی</strong><span>مدیر سیستم</span></div><Icon name="chevronDown" size={16} /></div><button className="topbar-logout-admin" onClick={onLogout}><Icon name="logOut" size={17} /><span>خروج</span></button></div></header>;
}

function DashboardPage({ products, tickets, consultations, users, onNavigate, onTicket, onProductView, onProductDelete, onMenu }) {
  const totalViews = products.reduce((sum, product) => sum + product.views, 0) + 10200;
  const newProducts = products.filter((product) => dateTimestamp(product.createdAt) >= dateTimestamp('2026-12-01')).length;
  const stats = [{ label: 'بازدید سایت', value: formatNumber(totalViews), note: 'در ۳۰ روز گذشته', icon: 'trending', tone: 'gold', to: 'products' }, { label: 'کل محصولات', value: formatNumber(products.length), note: 'در کاتالوگ شما', icon: 'package', tone: 'brick', to: 'products' }, { label: 'محصولات جدید', value: formatNumber(newProducts), note: 'در این ماه', icon: 'star', tone: 'purple', to: 'products' }, { label: 'درخواست مشاوره', value: formatNumber(consultations.length), note: 'نیازمند پیگیری', icon: 'message', tone: 'blue', to: 'consultations' }, { label: 'تیکت‌های باز', value: formatNumber(tickets.filter((item) => item.status !== 'بسته شده').length), note: 'از کل تیکت‌ها', icon: 'ticket', tone: 'green', to: 'tickets' }, { label: 'کاربران', value: formatNumber(users.length), note: 'عضو پنل نمایشی', icon: 'users', tone: 'slate', to: 'users' }];
  return <><PageHeader title="داشبورد" breadcrumb="داشبورد" description="نمای کلی از وضعیت کافه سنگ، امروز ۲۳ آذر ۱۴۰۵" onMenu={onMenu} action={<button className="button-admin primary-admin" onClick={() => onNavigate('create')}><Icon name="plus" size={18} />ثبت محصول جدید</button>} /><section className="stats-grid-admin">{stats.map((stat) => <button className={`stat-card-admin stat-${stat.tone}-admin`} key={stat.label} onClick={() => onNavigate(stat.to)}><div className="stat-card-top-admin"><span className="stat-icon-admin"><Icon name={stat.icon} size={20} /></span><span className="stat-link-admin">مشاهده <Icon name="arrowLeft" size={14} /></span></div><div className="stat-value-admin">{stat.value}</div><div className="stat-label-admin">{stat.label}</div><div className="stat-note-admin">{stat.note}</div></button>)}</section><section className="dashboard-grid-admin"><div className="panel-admin chart-panel-admin"><div className="panel-head-admin"><div><span className="eyebrow-admin">OVERVIEW / 2026</span><h2>روند بازدید</h2></div><div className="chart-select-admin">۳۰ روز اخیر <Icon name="chevronDown" size={15} /></div></div><div className="chart-summary-admin"><strong>{formatNumber(totalViews)}</strong><span className="trend-up-admin"><Icon name="arrowUp" size={14} /> ۱۸.۴٪</span><small>نسبت به ماه گذشته</small></div><div className="chart-admin"><div className="chart-y-admin"><span>۴۰۰</span><span>۳۰۰</span><span>۲۰۰</span><span>۱۰۰</span><span>۰</span></div><div className="chart-bars-admin">{[42, 48, 39, 62, 54, 68, 57, 76, 70, 84, 72, 91, 87, 96].map((height, i) => <div className="bar-column-admin" key={i}><div className="bar-admin" style={{ height: `${height}%` }} title={`${height}%`} /><span>{['۲۷ آبان', '', '', '۳ آذر', '', '', '۱۰ آذر', '', '', '۱۷ آذر', '', '', '۲۳ آذر', ''][i]}</span></div>)}</div></div><div className="chart-legend-admin"><span><i className="legend-dot-admin gold-admin" />بازدید صفحه محصول</span><span><i className="legend-dot-admin beige-admin" />مقایسه ماه گذشته</span></div></div><div className="panel-admin activity-panel-admin"><div className="panel-head-admin"><div><span className="eyebrow-admin">LATEST / ACTIVITY</span><h2>فعالیت‌های اخیر</h2></div><button className="text-button-admin" onClick={() => onNavigate('products')}>مشاهده همه <Icon name="arrowLeft" size={14} /></button></div><div className="activity-list-admin">{dashboardActivity.map((item) => <div className="activity-item-admin" key={item.title}><span className={`activity-icon-admin ${item.tone}-admin`}><Icon name={item.icon} size={17} /></span><div><strong>{item.title}</strong><span>{item.detail}</span></div><time>{item.time}</time></div>)}</div><div className="activity-footer-admin"><span><Icon name="clock" size={15} /> آخرین بروزرسانی: همین حالا</span><button className="icon-button-admin small-admin" aria-label="بروزرسانی" onClick={() => onNavigate('dashboard')}><Icon name="refresh" size={16} /></button></div></div></section><section className="panel-admin table-panel-admin"><div className="panel-head-admin"><div><span className="eyebrow-admin">CATALOG / RECENT</span><h2>آخرین محصولات</h2></div><button className="text-button-admin" onClick={() => onNavigate('products')}>مشاهده همه <Icon name="arrowLeft" size={14} /></button></div><ProductTable products={products.slice(0, 5)} onView={onProductView} onEdit={(product) => onNavigate(`product-edit-${product.id}`)} onDelete={onProductDelete} compact /></section><section className="dashboard-bottom-grid-admin"><div className="panel-admin compact-table-panel-admin"><div className="panel-head-admin"><div><span className="eyebrow-admin">SUPPORT / INBOX</span><h2>آخرین تیکت‌ها</h2></div><button className="text-button-admin" onClick={() => onNavigate('tickets')}>همه تیکت‌ها <Icon name="arrowLeft" size={14} /></button></div><div className="mini-list-admin">{tickets.slice(0, 4).map((ticket) => <button className="mini-row-admin" key={ticket.id} onClick={() => onTicket(ticket)}><span className="mini-avatar-admin">{ticket.firstName[0]}</span><span className="mini-info-admin"><strong>{ticket.title}</strong><small>{ticket.firstName} {ticket.lastName} · {formatJalali(ticket.createdAt)}</small></span><StatusPill status={ticket.status} /></button>)}</div></div><div className="panel-admin compact-table-panel-admin"><div className="panel-head-admin"><div><span className="eyebrow-admin">REQUESTS / CONSULT</span><h2>درخواست‌های مشاوره</h2></div><button className="text-button-admin" onClick={() => onNavigate('consultations')}>مشاهده همه <Icon name="arrowLeft" size={14} /></button></div><div className="mini-list-admin">{consultations.slice(0, 4).map((item) => <div className="mini-row-admin" key={item.id}><span className="mini-avatar-admin brick-avatar-admin">{item.firstName[0]}</span><span className="mini-info-admin"><strong>{item.firstName} {item.lastName}</strong><small>{item.phone} · {formatJalali(item.createdAt)}</small></span><StatusPill status={item.status} /></div>)}</div></div></section></>;
}

function ProductTable({ products, onView, onEdit, onDelete, compact = false }) {
  return <div className="responsive-table-wrap-admin"><table className={`data-table-admin products-table-admin ${compact ? 'compact-admin' : ''}`}><thead><tr><th>محصول</th><th>دسته‌بندی</th><th>تاریخ ثبت</th><th>بازدید</th><th>وضعیت</th><th aria-label="عملیات" /></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><div className="product-cell-admin"><img src={product.image} alt="" loading="lazy" onError={(event) => { event.currentTarget.src = '/assets/stone-1.svg'; }} /><div><strong>{product.name}</strong><span>{product.shortDescription}</span></div></div></td><td><span className="category-text-admin">{product.category}</span></td><td>{formatJalali(product.createdAt)}</td><td>{formatNumber(product.views)}</td><td><StatusPill status={product.status} /></td><td><div className="row-actions-admin"><IconButton label="مشاهده" icon="eye" variant="table-icon" onClick={() => onView?.(product)} /><IconButton label="ویرایش" icon="edit" variant="table-icon" onClick={() => onEdit?.(product)} /><IconButton label="حذف" icon="trash" variant="table-icon danger-icon" onClick={() => onDelete?.(product)} /></div></td></tr>)}</tbody></table>{products.length === 0 ? <EmptyState icon="package" title="محصولی پیدا نشد" body="فیلترها را تغییر دهید یا یک محصول جدید بسازید." /> : null}</div>;
}

function ProductGrid({ products, onView, onEdit, onDelete }) {
  if (!products.length) return <EmptyState icon="package" title="محصولی پیدا نشد" body="فیلترها را تغییر دهید یا یک محصول جدید بسازید." />;
  return <div className="product-grid-admin">{products.map((product) => <article className="product-grid-card-admin" key={product.id}><button className="product-grid-image-admin" onClick={() => onView?.(product)}><img src={product.image} alt={product.name} onError={(event) => { event.currentTarget.src = '/assets/stone-1.svg'; }} /><span className="grid-eye-admin"><Icon name="eye" size={16} /></span></button><div className="product-grid-body-admin"><div className="product-grid-meta-admin"><span>{product.category}</span><StatusPill status={product.status} /></div><h3>{product.name}</h3><p>{product.shortDescription}</p><div className="product-grid-footer-admin"><span><Icon name="eye" size={14} />{formatNumber(product.views)}</span><div className="row-actions-admin"><IconButton label="ویرایش" icon="edit" variant="table-icon" onClick={() => onEdit?.(product)} /><IconButton label="حذف" icon="trash" variant="table-icon danger-icon" onClick={() => onDelete?.(product)} /></div></div></div></article>)}</div>;
}

function ProductPreviewModal({ product, onClose, onEdit }) {
  return <Modal title="نمایش محصول" onClose={onClose} size="wide"><div className="product-preview-admin"><div className="product-preview-image-admin"><img src={product.image} alt={product.name} onError={(event) => { event.currentTarget.src = '/assets/stone-1.svg'; }} /></div><div className="product-preview-content-admin"><div className="product-grid-meta-admin"><span>{product.category}</span><StatusPill status={product.status} /></div><h3>{product.name}</h3><p className="preview-short-admin">{product.shortDescription}</p><div className="preview-stats-admin"><div><span>بازدید</span><strong>{formatNumber(product.views)}</strong></div><div><span>تاریخ ثبت</span><strong>{formatJalali(product.createdAt)}</strong></div></div><div className="preview-details-admin"><div><span>نوع سنگ</span><strong>{product.stoneType || '—'}</strong></div><div><span>خاستگاه</span><strong>{product.origin || '—'}</strong></div><div><span>طیف رنگ</span><strong>{product.color || '—'}</strong></div></div><p className="preview-description-admin">{product.description || 'برای این محصول توضیحی ثبت نشده است.'}</p></div></div><div className="modal-actions-admin"><button className="button-admin ghost-admin" onClick={onClose}>بستن</button><button className="button-admin primary-admin" onClick={onEdit}>ویرایش محصول <Icon name="edit" size={16} /></button></div></Modal>;
}

function ProductsPage({ products, onNavigate, onDelete, onView, onMenu }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('همه دسته‌ها');
  const [status, setStatus] = useState('همه وضعیت‌ها');
  const [sort, setSort] = useState('جدیدترین');
  const [page, setPage] = useState(1);
  const pageSize = 7;
  const filtered = useMemo(() => { const next = products.filter((item) => (!query || `${item.name} ${item.category}`.includes(query)) && (category === 'همه دسته‌ها' || item.category === category) && (status === 'همه وضعیت‌ها' || item.status === status)); return next.sort((a, b) => sort === 'جدیدترین' ? dateTimestamp(b.createdAt) - dateTimestamp(a.createdAt) : sort === 'قدیمی‌ترین' ? dateTimestamp(a.createdAt) - dateTimestamp(b.createdAt) : b.views - a.views); }, [products, query, category, status, sort]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  useEffect(() => setPage(1), [query, category, status, sort]);
  const [viewMode, setViewMode] = useState('table');
  return <><PageHeader title="مدیریت محصولات" breadcrumb="محصولات" description={`${formatNumber(products.length)} محصول در کاتالوگ نمایشی شما`} onMenu={onMenu} action={<button className="button-admin primary-admin" onClick={() => onNavigate('create')}><Icon name="plus" size={18} />ثبت محصول جدید</button>} /><div className="panel-admin list-panel-admin"><div className="toolbar-admin"><div className="search-box-admin"><Icon name="search" size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی نام یا دسته‌بندی..." /></div><div className="toolbar-filters-admin"><SelectField label="" value={category} onChange={setCategory} options={['همه دسته‌ها', ...productCategories]} /><SelectField label="" value={status} onChange={setStatus} options={['همه وضعیت‌ها', 'منتشر شده', 'پیش‌نویس']} /><SelectField label="" value={sort} onChange={setSort} options={['جدیدترین', 'قدیمی‌ترین', 'پربازدیدترین']} /></div></div><div className="list-meta-admin"><span><strong>{formatNumber(filtered.length)}</strong> نتیجه پیدا شد</span><span className="view-toggle-admin"><button className={viewMode === 'table' ? 'active' : ''} aria-label="نمایش جدولی" onClick={() => setViewMode('table')}><Icon name="list" size={17} /></button><button className={viewMode === 'grid' ? 'active' : ''} aria-label="نمایش شبکه‌ای" onClick={() => setViewMode('grid')}><Icon name="grid" size={17} /></button></span></div>{viewMode === 'table' ? <ProductTable products={visible} onView={onView} onEdit={(product) => onNavigate(`product-edit-${product.id}`)} onDelete={onDelete} /> : <ProductGrid products={visible} onView={onView} onEdit={(product) => onNavigate(`product-edit-${product.id}`)} onDelete={onDelete} /> }<Pagination page={page} pages={pages} setPage={setPage} total={filtered.length} pageSize={pageSize} /></div></>;
}

function Pagination({ page, pages, setPage, total, pageSize }) {
  if (!total) return null;
  return <div className="pagination-admin"><span>نمایش {formatNumber(Math.min((page - 1) * pageSize + 1, total))} تا {formatNumber(Math.min(page * pageSize, total))} از {formatNumber(total)}</span><div className="pagination-buttons-admin"><button disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} aria-label="صفحه قبل"><Icon name="chevronRight" size={16} /></button>{Array.from({ length: pages }, (_, i) => i + 1).slice(Math.max(0, page - 3), Math.min(pages, page + 2)).map((number) => <button className={number === page ? 'active' : ''} key={number} onClick={() => setPage(number)}>{toPersianDigits(number)}</button>)}<button disabled={page === pages} onClick={() => setPage((current) => Math.min(pages, current + 1))} aria-label="صفحه بعد"><Icon name="chevronLeft" size={16} /></button></div></div>;
}

function ProductFormPage({ products, onSave, onCancel, route, onMenu }) {
  const editing = route.startsWith('product-edit-');
  const productId = route.replace('product-edit-', '');
  const existing = products.find((item) => item.id === productId);
  const [form, setForm] = useState(() => existing || { id: `p-${Date.now()}`, name: '', category: 'تراورتن', shortDescription: '', description: '', image: '', gallery: [], stoneType: 'تراورتن طبیعی', origin: '', color: '', processing: [], uses: '', maintenance: '', specs: [{ key: '', value: '' }], status: 'پیش‌نویس', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), views: 0 });
  const [error, setError] = useState('');
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const addSpec = () => update('specs', [...form.specs, { key: '', value: '' }]);
  const updateSpec = (index, key, value) => update('specs', form.specs.map((spec, i) => i === index ? { ...spec, [key]: value } : spec));
  const removeSpec = (index) => update('specs', form.specs.filter((_, i) => i !== index));
  const handleFile = (event, gallery = false) => { const files = [...event.target.files]; if (!files.length) return; if (gallery) update('gallery', [...(form.gallery || []), ...files.map((file) => ({ name: file.name, url: URL.createObjectURL(file) }))]); else update('image', URL.createObjectURL(files[0])); };
  const submit = (isDraft) => { if (!form.name.trim()) return setError('نام محصول را وارد کنید.'); if (!form.category) return setError('دسته‌بندی محصول را انتخاب کنید.'); setError(''); onSave({ ...form, status: isDraft ? 'پیش‌نویس' : 'منتشر شده', updatedAt: new Date().toISOString(), createdAt: form.createdAt || new Date().toISOString(), image: form.image || initialProducts[0].image }, isDraft); };
  return <><PageHeader title={editing ? 'ویرایش محصول' : 'ثبت محصول جدید'} breadcrumb={editing ? 'ویرایش محصول' : 'ثبت محصول جدید'} description={editing ? `در حال ویرایش «${form.name}»` : 'اطلاعات محصول را برای نمایش در کاتالوگ وارد کنید.'} onMenu={onMenu} action={<button className="button-admin ghost-admin" onClick={onCancel}><Icon name="arrowRight" size={17} />بازگشت به محصولات</button>} /><div className="form-layout-admin"><div className="form-main-admin">{error ? <div className="form-error-admin"><Icon name="alert" size={17} />{error}</div> : null}<section className="panel-admin form-section-admin"><div className="section-heading-admin"><span className="section-number-admin">۰۱</span><div><h2>اطلاعات اصلی</h2><p>نام و روایت اصلی محصول را وارد کنید.</p></div></div><div className="form-grid-admin two-admin"><Field label="نام محصول" required><input value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="مثلاً تراورتن عباس‌آباد سوپر" /></Field><SelectField label="دسته‌بندی" required value={form.category} onChange={(value) => update('category', value)} options={productCategories} /><Field label="توضیح کوتاه" className="full-admin"><input value={form.shortDescription} onChange={(event) => update('shortDescription', event.target.value)} placeholder="یک جمله کوتاه درباره شخصیت محصول" /></Field><Field label="توضیحات کامل" className="full-admin"><textarea rows="6" value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="توضیحات محصول، بافت، رنگ و ویژگی‌های مهم را بنویسید..." /></Field></div></section><section className="panel-admin form-section-admin"><div className="section-heading-admin"><span className="section-number-admin">۰۲</span><div><h2>تصاویر محصول</h2><p>تصویر شاخص و گالری را برای صفحه جزئیات آماده کنید.</p></div></div><div className="image-upload-grid-admin"><div className="main-image-upload-admin">{form.image ? <div className="upload-preview-admin"><img src={form.image} alt="پیش‌نمایش تصویر اصلی" /><button onClick={() => update('image', '')} aria-label="حذف تصویر"><Icon name="x" size={16} /></button></div> : <label className="upload-drop-admin"><Icon name="image" size={26} /><strong>تصویر اصلی</strong><span>برای انتخاب کلیک کنید</span><input type="file" accept="image/*" onChange={(event) => handleFile(event)} /></label>}</div><div className="gallery-upload-admin"><div className="gallery-head-admin"><strong>گالری تصاویر</strong><label className="upload-button-admin"><Icon name="upload" size={16} />افزودن تصویر<input type="file" accept="image/*" multiple onChange={(event) => handleFile(event, true)} /></label></div><div className="gallery-grid-admin">{(form.gallery || []).map((item, index) => <div className="gallery-thumb-admin" key={`${item.url}-${index}`}><img src={item.url} alt="" /><span>{toPersianDigits(index + 1).padStart(2, '۰')}</span><button onClick={() => update('gallery', form.gallery.filter((_, i) => i !== index))} aria-label="حذف تصویر"><Icon name="x" size={14} /></button></div>)}{!(form.gallery || []).length ? <div className="gallery-empty-admin"><Icon name="image" size={22} /><span>هنوز تصویری به گالری اضافه نشده است</span></div> : null}</div></div></div></section><section className="panel-admin form-section-admin"><div className="section-heading-admin"><span className="section-number-admin">۰۳</span><div><h2>مشخصات فنی</h2><p>فیلدهای مرتبط با صفحه عمومی محصول را تکمیل کنید.</p></div></div><div className="form-grid-admin two-admin"><Field label="نوع سنگ"><input value={form.stoneType || ''} onChange={(event) => update('stoneType', event.target.value)} placeholder="تراورتن طبیعی" /></Field><Field label="خاستگاه"><input value={form.origin || ''} onChange={(event) => update('origin', event.target.value)} placeholder="مثلاً عباس‌آباد" /></Field><Field label="طیف رنگ"><input value={form.color || ''} onChange={(event) => update('color', event.target.value)} placeholder="سفید تا کرم روشن" /></Field><Field label="فرآوری‌های قابل انتخاب" className="check-field-admin"><div className="check-options-admin">{['صیقلی', 'چرمی', 'مات'].map((item) => <label key={item}><input type="checkbox" checked={(form.processing || []).includes(item)} onChange={(event) => update('processing', event.target.checked ? [...(form.processing || []), item] : (form.processing || []).filter((value) => value !== item))} /><span className="custom-check-admin"><Icon name="check" size={12} /></span>{item}</label>)}</div></Field></div><div className="specs-head-admin"><strong>مشخصات متغیر</strong><button className="text-button-admin" onClick={addSpec}><Icon name="plus" size={15} />افزودن ردیف</button></div><div className="spec-rows-admin">{(form.specs || []).map((spec, index) => <div className="spec-row-admin" key={index}><input value={spec.key} onChange={(event) => updateSpec(index, 'key', event.target.value)} placeholder="عنوان مشخصه" /><input value={spec.value} onChange={(event) => updateSpec(index, 'value', event.target.value)} placeholder="مقدار" /><button className="icon-button-admin danger-icon-admin" onClick={() => removeSpec(index)} aria-label="حذف مشخصه"><Icon name="trash" size={17} /></button></div>)}</div></section><section className="panel-admin form-section-admin"><div className="section-heading-admin"><span className="section-number-admin">۰۴</span><div><h2>اطلاعات تکمیلی</h2><p>کاربردها و نگهداری را در صفحه معرفی محصول نمایش دهید.</p></div></div><div className="form-grid-admin two-admin"><Field label="کاربردها" className="full-admin"><textarea rows="4" value={form.uses || ''} onChange={(event) => update('uses', event.target.value)} placeholder="نمای ساختمان، طراحی داخلی، کف و دیوار..." /></Field><Field label="راهنمای نگهداری" className="full-admin"><textarea rows="4" value={form.maintenance || ''} onChange={(event) => update('maintenance', event.target.value)} placeholder="نکات نگهداری و تمیزکاری محصول" /></Field></div><div className="reference-note-admin"><Icon name="help" size={18} /><span>ساختار این فرم براساس صفحه جزئیات عمومی محصول کافه سنگ طراحی شده: گالری، اطلاعات متریال، فرآوری، مشخصات، کاربرد و نگهداری.</span></div></section></div><aside className="form-aside-admin"><div className="panel-admin publish-card-admin"><div className="publish-head-admin"><span className="eyebrow-admin">PUBLISH / DEMO</span><h3>آماده انتشار؟</h3></div><p>پس از انتشار، محصول در فهرست کاتالوگ نمایشی قابل مشاهده خواهد بود.</p><div className="publish-status-admin"><span>وضعیت فعلی</span><StatusPill status={form.status || 'پیش‌نویس'} /></div><button className="button-admin primary-admin full-button-admin" onClick={() => submit(false)}><Icon name="checkCircle" size={17} />انتشار محصول</button><button className="button-admin ghost-admin full-button-admin" onClick={() => submit(true)}>ذخیره پیش‌نویس</button><button className="text-button-admin cancel-link-admin" onClick={onCancel}>لغو و بازگشت</button></div><div className="panel-admin tip-card-admin"><div className="tip-icon-admin"><Icon name="star" size={17} /></div><strong>نکته برای نمایش بهتر</strong><p>از تصویر عمودی با نور طبیعی و توضیحی کوتاه اما دقیق استفاده کنید.</p></div></aside></div></>;
}

function TicketsPage({ tickets, setTickets, toast, onModal, onMenu }) {
  const [query, setQuery] = useState(''); const [status, setStatus] = useState('همه وضعیت‌ها'); const [sort, setSort] = useState('جدیدترین');
  const filtered = useMemo(() => tickets.filter((item) => (!query || `${item.firstName} ${item.lastName} ${item.title}`.includes(query)) && (status === 'همه وضعیت‌ها' || item.status === status)).sort((a, b) => sort === 'جدیدترین' ? dateTimestamp(b.createdAt) - dateTimestamp(a.createdAt) : dateTimestamp(a.createdAt) - dateTimestamp(b.createdAt)), [tickets, query, status, sort]);
  const updateStatus = (id, value) => { setTickets((current) => current.map((item) => item.id === id ? { ...item, status: value } : item)); toast('وضعیت تیکت به‌روزرسانی شد'); };
  return <><PageHeader title="مدیریت تیکت‌ها" breadcrumb="تیکت‌ها" description={`${formatNumber(tickets.length)} گفت‌وگوی ثبت‌شده با مشتریان`} onMenu={onMenu} action={<button className="button-admin ghost-admin" onClick={() => toast('خروجی CSV در نسخه متصل به Backend فعال خواهد شد.')}><Icon name="download" size={17} />خروجی نمایشی</button>} /><div className="panel-admin list-panel-admin"><div className="toolbar-admin"><div className="search-box-admin"><Icon name="search" size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی نام یا عنوان تیکت..." /></div><div className="toolbar-filters-admin"><SelectField label="" value={status} onChange={setStatus} options={['همه وضعیت‌ها', 'جدید', 'در حال بررسی', 'پاسخ داده شده', 'بسته شده']} /><SelectField label="" value={sort} onChange={setSort} options={['جدیدترین', 'قدیمی‌ترین']} /></div></div><div className="list-meta-admin"><span><strong>{formatNumber(filtered.length)}</strong> تیکت</span><div className="inbox-summary-admin"><span><i className="summary-dot-admin red-admin" />{formatNumber(tickets.filter((item) => item.status === 'جدید').length)} جدید</span><span><i className="summary-dot-admin gold-admin" />{formatNumber(tickets.filter((item) => item.status === 'در حال بررسی').length)} در حال بررسی</span></div></div><div className="responsive-table-wrap-admin"><table className="data-table-admin"><thead><tr><th>مشتری</th><th>عنوان تیکت</th><th>تاریخ ثبت</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>{filtered.map((ticket) => <tr key={ticket.id} className="clickable-row-admin" onClick={() => onModal(ticket)}><td><div className="person-cell-admin"><span className="mini-avatar-admin">{ticket.firstName[0]}</span><div><strong>{ticket.firstName} {ticket.lastName}</strong><span>{ticket.phone}</span></div></div></td><td><div className="ticket-title-admin"><strong>{ticket.title}</strong><span>{ticket.description}</span></div></td><td>{formatJalali(ticket.createdAt, true)}</td><td onClick={(event) => event.stopPropagation()}><SelectStatus value={ticket.status} onChange={(value) => updateStatus(ticket.id, value)} options={['جدید', 'در حال بررسی', 'پاسخ داده شده', 'بسته شده']} /></td><td><button className="button-admin subtle-button-admin" onClick={(event) => { event.stopPropagation(); onModal(ticket); }}><Icon name="eye" size={16} />مشاهده</button></td></tr>)}</tbody></table>{!filtered.length ? <EmptyState icon="ticket" title="تیکتی پیدا نشد" body="با تغییر جست‌وجو یا وضعیت، موارد دیگری را بررسی کنید." /> : null}</div></div></>;
}

function SelectStatus({ value, onChange, options }) {
  return <div className={`status-select-admin ${statusTone(value)}-admin`}><select value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select><Icon name="chevronDown" size={14} /></div>;
}

function TicketModal({ ticket, onClose }) {
  const copyPhone = () => { navigator.clipboard?.writeText(ticket.phone); };
  return <Modal title="جزئیات تیکت" onClose={onClose} size="wide"><div className="detail-meta-admin"><div className="detail-person-admin"><span className="detail-avatar-admin">{ticket.firstName[0]}</span><div><strong>{ticket.firstName} {ticket.lastName}</strong><span>{ticket.phone}</span></div></div><StatusPill status={ticket.status} /></div><div className="ticket-detail-grid-admin"><div><span className="detail-label-admin">عنوان تیکت</span><h3>{ticket.title}</h3></div><div><span className="detail-label-admin">تاریخ ثبت</span><p>{formatDateLong(ticket.createdAt)} · {new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' }).format(new Date(dateTimestamp(ticket.createdAt)))}</p></div><div className="detail-full-admin"><span className="detail-label-admin">توضیحات کامل</span><div className="long-description-admin">{ticket.description}</div></div><div><span className="detail-label-admin">ایمیل</span><p>{ticket.email || 'ثبت نشده'}</p></div><div><span className="detail-label-admin">شماره موبایل</span><button className="copy-value-admin" onClick={copyPhone}>{ticket.phone}<Icon name="copy" size={15} /></button></div></div><div className="modal-actions-admin"><button className="button-admin ghost-admin" onClick={onClose}>بستن</button><button className="button-admin primary-admin" onClick={onClose}>تأیید و ادامه پیگیری <Icon name="arrowLeft" size={16} /></button></div></Modal>;
}

function ConsultationsPage({ consultations, setConsultations, toast, onModal, onMenu }) {
  const [query, setQuery] = useState(''); const [status, setStatus] = useState('همه وضعیت‌ها'); const [sort, setSort] = useState('جدیدترین');
  const filtered = useMemo(() => consultations.filter((item) => (!query || `${item.firstName} ${item.lastName} ${item.phone}`.includes(query)) && (status === 'همه وضعیت‌ها' || item.status === status)).sort((a, b) => sort === 'جدیدترین' ? dateTimestamp(b.createdAt) - dateTimestamp(a.createdAt) : dateTimestamp(a.createdAt) - dateTimestamp(b.createdAt)), [consultations, query, status, sort]);
  const updateStatus = (id, value) => { setConsultations((current) => current.map((item) => item.id === id ? { ...item, status: value } : item)); toast('وضعیت درخواست به‌روزرسانی شد'); };
  return <><PageHeader title="درخواست‌های مشاوره" breadcrumb="درخواست‌های مشاوره" description="درخواست‌های ورودی را دنبال کنید و یادداشت داخلی ثبت کنید." onMenu={onMenu} action={<div className="header-kpi-admin"><span className="kpi-number-admin">{formatNumber(consultations.filter((item) => item.status === 'جدید').length)}</span><span>درخواست جدید</span></div>} /><div className="panel-admin list-panel-admin"><div className="toolbar-admin"><div className="search-box-admin"><Icon name="search" size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی نام یا شماره موبایل..." /></div><div className="toolbar-filters-admin"><SelectField label="" value={status} onChange={setStatus} options={['همه وضعیت‌ها', 'جدید', 'در انتظار تماس', 'تماس گرفته شده', 'تکمیل شده']} /><SelectField label="" value={sort} onChange={setSort} options={['جدیدترین', 'قدیمی‌ترین']} /></div></div><div className="list-meta-admin"><span><strong>{formatNumber(filtered.length)}</strong> درخواست مشاوره</span><span className="list-meta-note-admin"><Icon name="help" size={15} /> این اطلاعات نمایشی هستند</span></div><div className="responsive-table-wrap-admin"><table className="data-table-admin"><thead><tr><th>درخواست‌دهنده</th><th>شناسه</th><th>تاریخ ثبت</th><th>وضعیت پیگیری</th><th>عملیات</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.id}><td><div className="person-cell-admin"><span className="mini-avatar-admin brick-avatar-admin">{item.firstName[0]}</span><div><strong>{item.firstName} {item.lastName}</strong><span>{item.phone}</span></div></div></td><td><span className="code-text-admin">{item.id}</span></td><td>{formatJalali(item.createdAt, true)}</td><td><SelectStatus value={item.status} onChange={(value) => updateStatus(item.id, value)} options={['جدید', 'در انتظار تماس', 'تماس گرفته شده', 'تکمیل شده']} /></td><td><button className="button-admin subtle-button-admin" onClick={() => onModal(item)}><Icon name="eye" size={16} />جزئیات</button></td></tr>)}</tbody></table>{!filtered.length ? <EmptyState icon="message" title="درخواستی پیدا نشد" body="فیلترهای دیگر را امتحان کنید." /> : null}</div></div></>;
}

function ConsultationModal({ item, onClose, setConsultations, toast }) {
  const [note, setNote] = useState(item.note || '');
  const save = () => { setConsultations((current) => current.map((row) => row.id === item.id ? { ...row, note } : row)); toast('یادداشت داخلی ذخیره شد'); onClose(); };
  const copyPhone = () => { navigator.clipboard?.writeText(item.phone); toast('شماره موبایل کپی شد'); };
  return <Modal title="جزئیات درخواست مشاوره" onClose={onClose}><div className="detail-meta-admin"><div className="detail-person-admin"><span className="detail-avatar-admin brick-avatar-admin">{item.firstName[0]}</span><div><strong>{item.firstName} {item.lastName}</strong><span>{item.id} · {formatDateLong(item.createdAt)}</span></div></div><StatusPill status={item.status} /></div><div className="consult-detail-admin"><div className="detail-card-admin"><span className="detail-label-admin">شماره موبایل</span><button className="copy-value-admin" onClick={copyPhone}>{item.phone}<Icon name="copy" size={15} /></button></div><div className="detail-card-admin"><span className="detail-label-admin">تاریخ درخواست</span><strong>{formatJalali(item.createdAt, true)}</strong></div></div><Field label="یادداشت داخلی" hint="این یادداشت فقط در پنل نمایشی ذخیره می‌شود."><textarea rows="5" value={note} onChange={(event) => setNote(event.target.value)} placeholder="مثلاً زمان تماس بعدی یا نیاز پروژه..." /></Field><div className="modal-actions-admin"><button className="button-admin ghost-admin" onClick={onClose}>بستن</button><button className="button-admin primary-admin" onClick={save}>ذخیره یادداشت <Icon name="check" size={16} /></button></div></Modal>;
}

function UsersPage({ users, onRoleChange, onMenu }) {
  const [query, setQuery] = useState(''); const [role, setRole] = useState('همه نقش‌ها'); const [status, setStatus] = useState('همه وضعیت‌ها');
  const filtered = users.filter((user) => (!query || `${user.firstName} ${user.lastName} ${user.phone} ${user.email}`.includes(query)) && (role === 'همه نقش‌ها' || user.role === role) && (status === 'همه وضعیت‌ها' || user.status === status));
  return <><PageHeader title="مدیریت کاربران" breadcrumb="کاربران" description={`${formatNumber(users.length)} کاربر در سیستم نمایشی ثبت شده است.`} onMenu={onMenu} action={<div className="header-kpi-admin"><span className="kpi-number-admin">{formatNumber(users.filter((user) => user.role === 'Admin').length)}</span><span>مدیر سیستم</span></div>} /><div className="panel-admin list-panel-admin"><div className="toolbar-admin"><div className="search-box-admin"><Icon name="search" size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی نام، موبایل یا ایمیل..." /></div><div className="toolbar-filters-admin"><SelectField label="" value={role} onChange={setRole} options={['همه نقش‌ها', 'Admin', 'User']} /><SelectField label="" value={status} onChange={setStatus} options={['همه وضعیت‌ها', 'فعال', 'غیرفعال']} /></div></div><div className="list-meta-admin"><span><strong>{formatNumber(filtered.length)}</strong> کاربر</span><span className="list-meta-note-admin"><Icon name="calendar" size={15} /> تاریخ عضویت شمسی</span></div><div className="responsive-table-wrap-admin"><table className="data-table-admin users-table-admin"><thead><tr><th>کاربر</th><th>شماره موبایل</th><th>ایمیل</th><th>تاریخ عضویت</th><th>نقش</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>{filtered.map((user) => <tr key={user.id}><td><div className="person-cell-admin"><span className="mini-avatar-admin user-avatar-admin">{user.firstName[0]}</span><div><strong>{user.firstName} {user.lastName}</strong><span>{user.id}</span></div></div></td><td>{user.phone}</td><td className="muted-cell-admin">{user.email || '—'}</td><td><span className="jalali-date-admin">{formatJalali(user.joinedAt)}</span></td><td><span className={`role-pill-admin ${user.role === 'Admin' ? 'admin-admin' : ''}`}>{user.role === 'Admin' ? 'مدیر' : 'کاربر'}</span></td><td><StatusPill status={user.status} /></td><td><button className="button-admin subtle-button-admin" onClick={() => onRoleChange(user)}><Icon name="users" size={16} />تغییر نقش</button></td></tr>)}</tbody></table>{!filtered.length ? <EmptyState icon="users" title="کاربری پیدا نشد" body="جست‌وجو یا فیلتر نقش را تغییر دهید." /> : null}</div></div></>;
}

export default Admin;
