import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  Search, 
  User, 
  Heart, 
  ShoppingBag, 
  Menu, 
  X, 
  ShieldCheck, 
  LogOut, 
  Package, 
  UserCheck, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { SearchModal } from './SearchModal';

export const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const { totalItemsCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
  }, [location.pathname]);

  // Track scroll for navbar background blur/elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Candles', path: '/candles' },
    { name: 'Handbags', path: '/handbags' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Luxury Announcement Banner */}
      <div className="bg-luxury-900 text-luxury-100 text-[10px] sm:text-xs py-1.5 sm:py-2 px-2 sm:px-4 text-center tracking-wider sm:tracking-widest uppercase font-medium flex items-center justify-center gap-2 border-b border-luxury-800">
        <Sparkles size={12} className="text-luxury-400 animate-pulse hidden sm:inline" />
        <span className="truncate">Complimentary Luxury Gift Packaging • Free Express Delivery Over ₹2,500</span>
        <Sparkles size={12} className="text-luxury-400 animate-pulse hidden sm:inline" />
      </div>

      {/* Main Header */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-luxury-100 py-2.5 sm:py-3.5' 
            : 'bg-white/90 backdrop-blur-sm border-b border-luxury-100/60 py-3 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-1 sm:gap-4">
            
            {/* Mobile Hamburger Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-1.5 sm:p-2 -ml-1 text-luxury-800 hover:text-luxury-600 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={22} className="sm:w-6 sm:h-6" /> : <Menu size={22} className="sm:w-6 sm:h-6" />}
              </button>
            </div>

            {/* Left Nav for Desktop */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.slice(0, 3).map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-xs tracking-widest uppercase font-medium transition-all duration-200 relative py-1 ${
                      isActive 
                        ? 'text-luxury-900 font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-luxury-600' 
                        : 'text-luxury-700 hover:text-luxury-950'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Centered Brand Logo */}
            <div className="text-center flex-shrink min-w-0">
              <Link to="/" className="inline-block group">
                <span className="block font-serif text-lg sm:text-2xl lg:text-3xl xl:text-4xl tracking-tight text-luxury-950 font-normal group-hover:text-luxury-700 transition-colors whitespace-nowrap">
                  Luminous Dreams
                </span>
                <span className="block text-[7px] sm:text-[9px] tracking-[0.22em] uppercase text-luxury-500 font-sans font-medium -mt-0.5 sm:-mt-1">
                  Maison de Luxe
                </span>
              </Link>
            </div>

            {/* Right Desktop Nav & Icons */}
            <div className="flex items-center space-x-1 sm:space-x-6 lg:space-x-8">
              <nav className="hidden lg:flex items-center space-x-8">
                {navLinks.slice(3).map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `text-xs tracking-widest uppercase font-medium transition-all duration-200 relative py-1 ${
                        isActive 
                          ? 'text-luxury-900 font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-luxury-600' 
                          : 'text-luxury-700 hover:text-luxury-950'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>

              {/* Action Icons */}
              <div className="flex items-center space-x-0.5 sm:space-x-2 md:space-x-3">
                
                {/* Search Trigger */}
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-1.5 sm:p-2 text-luxury-800 hover:text-luxury-500 transition-colors"
                  aria-label="Search"
                >
                  <Search size={18} className="sm:w-5 sm:h-5" />
                </button>

                {/* Wishlist Icon */}
                <Link
                  to="/wishlist"
                  className="p-1.5 sm:p-2 text-luxury-800 hover:text-luxury-500 transition-colors relative"
                  aria-label="Wishlist"
                >
                  <Heart size={18} className="sm:w-5 sm:h-5" />
                  {wishlistCount > 0 && (
                    <span className="absolute top-0 right-0 sm:top-0.5 sm:right-0.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-luxury-600 text-white text-[9px] sm:text-[10px] font-semibold flex items-center justify-center shadow-sm">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Shopping Cart Icon */}
                <Link
                  to="/cart"
                  className="p-1.5 sm:p-2 text-luxury-800 hover:text-luxury-500 transition-colors relative"
                  aria-label="Shopping Cart"
                >
                  <ShoppingBag size={18} className="sm:w-5 sm:h-5" />
                  {totalItemsCount > 0 && (
                    <span className="absolute top-0 right-0 sm:top-0.5 sm:right-0.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-luxury-900 text-white text-[9px] sm:text-[10px] font-semibold flex items-center justify-center shadow-sm">
                      {totalItemsCount}
                    </span>
                  )}
                </Link>

                {/* User Account Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className="flex items-center gap-1 p-1.5 sm:p-2 text-luxury-800 hover:text-luxury-500 transition-colors focus:outline-none"
                    aria-label="User Account"
                  >
                    <User size={18} className="sm:w-5 sm:h-5" />
                    {user && (
                      <span className="hidden md:inline text-xs font-medium text-luxury-800 max-w-[80px] truncate">
                        {user.displayName?.split(' ')[0] || 'Account'}
                      </span>
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {isUserDropdownOpen && (
                    <div 
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-luxury-100 py-2 z-50 animate-fade-in"
                      onMouseLeave={() => setIsUserDropdownOpen(false)}
                    >
                      {user ? (
                        <>
                          <div className="px-4 py-2 border-b border-luxury-100">
                            <p className="text-xs text-luxury-400 uppercase tracking-wider">Signed in as</p>
                            <p className="text-sm font-medium text-luxury-900 truncate">{user.displayName || user.email}</p>
                            {isAdmin && (
                              <span className="inline-flex items-center gap-1 text-[10px] bg-luxury-100 text-luxury-800 font-semibold px-2 py-0.5 rounded-full mt-1">
                                <ShieldCheck size={11} /> Admin Mode
                              </span>
                            )}
                          </div>

                          {isAdmin && (
                            <Link
                              to="/admin"
                              className="flex items-center gap-2.5 px-4 py-2.5 text-xs tracking-wider uppercase font-medium text-luxury-700 hover:bg-luxury-50 hover:text-luxury-900 transition-colors"
                            >
                              <ShieldCheck size={16} className="text-luxury-500" />
                              Admin Portal
                            </Link>
                          )}

                          <Link
                            to="/profile"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-xs tracking-wider uppercase font-medium text-luxury-700 hover:bg-luxury-50 hover:text-luxury-900 transition-colors"
                          >
                            <UserCheck size={16} />
                            My Profile
                          </Link>

                          <Link
                            to="/orders"
                            className="flex items-center gap-2.5 px-4 py-2.5 text-xs tracking-wider uppercase font-medium text-luxury-700 hover:bg-luxury-50 hover:text-luxury-900 transition-colors"
                          >
                            <Package size={16} />
                            Order History
                          </Link>

                          <button
                            onClick={logout}
                            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs tracking-wider uppercase font-medium text-rose-600 hover:bg-rose-50 transition-colors text-left"
                          >
                            <LogOut size={16} />
                            Sign Out
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="px-4 py-3">
                            <p className="text-xs text-luxury-600 mb-2 font-serif text-center">Experience personalized luxury</p>
                            <Link
                              to="/login"
                              className="w-full btn-luxury text-center py-2 text-xs rounded-xl block mb-2"
                            >
                              Sign In
                            </Link>
                            <Link
                              to="/register"
                              className="w-full text-center text-xs text-luxury-600 hover:text-luxury-900 block py-1"
                            >
                              Create Account
                            </Link>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="fixed inset-0 bg-luxury-950/60 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-luxury-100">
                <span className="font-serif text-2xl text-luxury-950">Luminous Dreams</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 rounded-full text-luxury-500 hover:text-luxury-900"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-6 space-y-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `block text-base tracking-widest uppercase font-serif transition-colors ${
                        isActive ? 'text-luxury-600 font-semibold' : 'text-luxury-800 hover:text-luxury-950'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-2 text-base tracking-widest uppercase font-serif text-luxury-600 pt-2 border-t border-luxury-100"
                  >
                    <ShieldCheck size={18} />
                    Admin Panel
                  </Link>
                )}
              </nav>
            </div>

            {/* Bottom Account Section in Drawer */}
            <div className="pt-6 border-t border-luxury-100">
              {user ? (
                <div className="space-y-3">
                  <p className="text-xs text-luxury-500">Logged in as {user.displayName || user.email}</p>
                  <Link to="/profile" className="block text-sm text-luxury-800 font-medium">My Profile</Link>
                  <Link to="/orders" className="block text-sm text-luxury-800 font-medium">My Orders</Link>
                  <button onClick={logout} className="text-sm text-rose-600 font-medium">Sign Out</button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Link to="/login" className="btn-luxury w-full text-center text-xs rounded-xl block">Sign In</Link>
                  <Link to="/register" className="btn-luxury-outline w-full text-center text-xs rounded-xl block">Create Account</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Live Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

