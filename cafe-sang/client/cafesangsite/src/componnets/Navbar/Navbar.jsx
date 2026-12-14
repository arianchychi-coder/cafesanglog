import React, { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const shopDropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  const navigate = useNavigate()

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (shopDropdownRef.current && !shopDropdownRef.current.contains(event.target)) {
        setShopDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


    const [name,setName] = useState(localStorage.getItem("name") || "")


    useEffect(()=>{
      const saveName = localStorage.getItem("name")
      setName(saveName || "")
    },[])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [mobileMenuOpen]);

  // Prevent default on all interactive elements that shouldn't navigate
  const handlePreventNavigate = (e) => {
    e.preventDefault();
  };

 const navLinks = [
  { label: "صفحه اصلی", href: "/", match: ["/"] },
  {
    label: "فروشگاه",
    href: "/shop",
    hasDropdown: true,
    match: ["/shop"]
  },
  {
    label: "محصولات",
    href: "/products",
    match: ["/products"]
  },
  {
    label: "درباره ما",
    href: "/aboutus",
    match: ["/aboutus"]
  },
  {
    label: "تماس با ما",
    href: "/callus",
    match: ["/callus"]
  }
];

const isLinkActive = (link) => {
  return link.match.some(
    (path) =>
      currentPath === path ||
      (path !== "/" && currentPath.startsWith(path + "/"))
  );
};

  const shopDropdownItems = [
    { label: "سنگ ساختمانی", href: "#" },
    { label: "سنگ‌های دکوراتیو", href: "#" },
    { label: "مصنوعات سنگی", href: "#" },
    { label: "مبلمان سنگی", href: "#" },
    { label: "کانی‌ها و سنگ‌های طبیعی", href: "#" },
    { label: "تجهیزات و ملزومات سنگ", href: "#" },
  ];

  const LogoSVG = ({ id }) => (
    <svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8705A" />
          <stop offset="45%" stopColor="#C75A3E" />
          <stop offset="100%" stopColor="#2B2320" />
        </linearGradient>
      </defs>
      <path
        d="M50 5 C75 5, 90 20, 92 50 C94 80, 85 110, 50 115 C15 110, 6 80, 8 50 C10 20, 25 5, 50 5Z"
        fill={`url(#${id})`}
      />
      <path d="M15 55 Q35 48, 55 52 Q70 55, 85 45" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M12 62 Q35 55, 55 59 Q70 62, 88 52" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M10 70 Q35 62, 55 66 Q70 69, 90 60" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M12 78 Q35 70, 55 74 Q70 77, 88 68" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M15 86 Q35 78, 55 82 Q70 85, 85 76" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );


  const location = useLocation();
const currentPath = location.pathname;

  return (
    <header className={`navbar-wrapper ${scrolled ? "navbar-scrolled" : ""}`}>
      <nav className="navbar-main" dir="rtl">
        <div className="navbar-container">

          {/* ===== LOGO ===== */}
          <a href="#" className="navbar-logo" onClick={handlePreventNavigate}>
            <div className="logo-icon">
              <LogoSVG id="stoneGrad" />
            </div>
            <div className="logo-text">
              <span className="logo-fa">کافه سنگ</span>
              <span className="logo-en">CAFE SANG</span>
            </div>
          </a>

          {/* ===== DESKTOP NAV LINKS ===== */}
          
<ul className="navbar-links">

  {navLinks.map((link, index) => {

    const active = isLinkActive(link);

    return (
      <li
        key={index}
        className={`
          nav-item
          ${active ? "active" : ""}
          ${link.hasDropdown ? "has-dropdown" : ""}
        `}
        ref={link.hasDropdown ? shopDropdownRef : null}
      >

        <a
          href={link.href}
          className="nav-link"
          aria-current={active ? "page" : undefined}
          onClick={(e) => {
            if (link.hasDropdown) {
              e.preventDefault();
              setShopDropdownOpen(!shopDropdownOpen);
            }
          }}
        >

          {link.label}

          {link.hasDropdown && (
            <svg
              className={`dropdown-arrow ${
                shopDropdownOpen ? "rotated" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          )}

        </a>

        {link.hasDropdown && shopDropdownOpen && (
          <ul className="dropdown-menu">

            {shopDropdownItems.map((item, i) => (
              <li key={i}>
                <a href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}

          </ul>
        )}

      </li>
    );

  })}

</ul>


          {/* ===== LEFT ACTIONS ===== */}
          <div className="navbar-actions">

            {/* Creative Search Bar */}
            <div className={`search-bar ${searchFocused ? "search-focused" : ""}`}>
              <div className="search-icon-wrapper">
                <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </div>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="جستجوی محصولات، فروشندگان، نوع سنگ ..."
                className="search-input"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
              {searchValue && (
                <button className="search-clear" onClick={() => { setSearchValue(""); searchInputRef.current?.focus(); }} aria-label="پاک کردن">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6L6 18" />
                    <path d="M6 6l12 12" />
                  </svg>
                </button>
              )}
              <button className="search-submit" onClick={handlePreventNavigate} aria-label="جستجو">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Cart Icon */}
            <a href="#" className="action-icon cart-icon" onClick={handlePreventNavigate} aria-label="سبد خرید">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              <span className="cart-badge">0</span>
            </a>

            {/* Creative Login Button */}
            <div className="login-menu">

  <a href="/authpage" className="login-btn">
    <span className="login-btn-bg"></span>

    <span className="login-btn-content">
      <span className="login-icon-wrapper">
        <svg
          className="login-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" y1="12" x2="3" y2="12" />
        </svg>
      </span>

      <span className="login-text">{name || "ورود / ثبت نام"}</span>
    </span>
  </a>

  <div className="login-dropdown">

    <div className="login-dropdown-header">
      <span>حساب کاربری</span>
      <small>مدیریت حساب کافه معدن</small>
    </div>

    <a href="/account">
      <span className="dropdown-icon">⌂</span>
      <span>پیشخوان</span>
      <span className="dropdown-arrow">‹</span>
    </a>

    <a href="/account/orders">
      <span className="dropdown-icon">▤</span>
      <span>سفارش‌های من</span>
      <span className="dropdown-arrow">‹</span>
    </a>

    <a href="/account/favorites">
      <span className="dropdown-icon">♡</span>
      <span>علاقه‌مندی‌ها</span>
      <span className="dropdown-arrow">‹</span>
    </a>

    <a href="/account/addresses">
      <span className="dropdown-icon">⌖</span>
      <span>آدرس‌های من</span>
      <span className="dropdown-arrow">‹</span>
    </a>

    <a href="/account/profile">
      <span className="dropdown-icon">♙</span>
      <span>اطلاعات حساب کاربری</span>
      <span className="dropdown-arrow">‹</span>
    </a>

  </div>

</div>

            {/* Hamburger */}
            
<button
  type="button"
  className={`hamburger ${mobileMenuOpen ? "open" : ""}`}
  onClick={() => setMobileMenuOpen((prev) => !prev)}
  aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
  aria-expanded={mobileMenuOpen}
>
  <span></span>
  <span></span>
  <span></span>
</button>

          </div>
        </div>

        {/* ===== MOBILE OVERLAY ===== */}
        <div className={`mobile-overlay ${mobileMenuOpen ? "show" : ""}`} onClick={() => setMobileMenuOpen(false)} />

        {/* ===== MOBILE MENU ===== */}
        <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
          <div className="mobile-menu-header">
            <a href="#" className="navbar-logo" onClick={handlePreventNavigate}>
              <div className="logo-icon">
                <LogoSVG id="stoneGradMobile" />
              </div>
              <div className="logo-text">
                <span className="logo-fa">کافه سنگ</span>
                <span className="logo-en">CAFE SANG</span>
              </div>
            </a>
            <button className="mobile-close" onClick={() => setMobileMenuOpen(false)} aria-label="بستن">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Mobile Search */}
          <div className="mobile-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input type="text" placeholder="جستجوی محصولات، فروشندگان ..." />
          </div>

          
{/* Mobile Nav Links */}
<ul className="mobile-nav-links" dir="rtl">
  {navLinks.map((link, index) => {
    const active = isLinkActive(link);

    return (
      <li
        key={index}
        className={`mobile-nav-item ${active ? "active" : ""}`}
      >
        <Link
          to={link.href}
          onClick={(e) => {
            if (link.hasDropdown) {
              e.preventDefault();
              setShopDropdownOpen(!shopDropdownOpen);
              return;
            }

            setMobileMenuOpen(false);
          }}
        >
          {link.label}

          {link.hasDropdown && (
            <span className={`mobile-arrow ${shopDropdownOpen ? "rotated" : ""}`}>
              ▾
            </span>
          )}
        </Link>

        {link.hasDropdown && shopDropdownOpen && (
          <ul className="mobile-dropdown">
            {shopDropdownItems.map((item, i) => (
              <li key={i}>
                <Link
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  })}
</ul>


          {/* Mobile Actions */}
          <div className="mobile-actions">
            <a href="/authpage" className="mobile-login-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              <span>{name || "ورود / ثبت نام"}</span>
            </a>
            <a href="#" className="mobile-cart-btn" onClick={handlePreventNavigate}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              <span>سبد خرید</span>
              <span className="cart-badge">0</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;