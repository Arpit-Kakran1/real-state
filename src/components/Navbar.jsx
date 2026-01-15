import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' }
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const role = typeof window !== 'undefined' ? localStorage.getItem('role') : null;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition ${
        isScrolled ? 'bg-slate-950/80 backdrop-blur border-b border-white/5' : 'bg-gradient-to-b from-slate-950/95 via-slate-950/60 to-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-lg font-semibold text-white shadow-lg shadow-primary-600/40">
            VE
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-slate-50">
              Vibe Estates
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
              Prime Real Estate
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative transition hover:text-white ${
                    isActive ? 'text-white' : 'text-slate-300'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-primary-500/0 via-primary-500 to-primary-500/0" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {role === 'admin' ? (
              <>
                <NavLink
                  to="/admin/dashboard"
                  className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 shadow-sm shadow-emerald-500/20 transition hover:bg-emerald-500/20"
                >
                  Admin Panel
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="text-xs font-medium text-slate-300 underline-offset-4 hover:text-slate-50 hover:underline"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink
                to="/admin/login"
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-50 backdrop-blur hover:bg-white/15"
              >
                Admin Login
              </NavLink>
            )}
          </div>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-full border border-white/10 bg-black/30 p-2 text-slate-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <HiX className="h-5 w-5" /> : <HiMenuAlt3 className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-slate-950/95 backdrop-blur md:hidden">
          <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-sm font-medium ${
                      isActive ? 'bg-primary-600 text-white' : 'text-slate-200 hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-2 text-xs text-slate-200">
                <span className="font-medium">Admin</span>
                <div className="flex items-center gap-2">
                  {role === 'admin' ? (
                    <>
                      <button
                        onClick={() => navigate('/admin/dashboard')}
                        className="rounded-full bg-emerald-500/15 px-2 py-1 text-[11px] font-medium text-emerald-300"
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={handleLogout}
                        className="text-[11px] font-medium text-slate-300 underline-offset-4 hover:text-slate-50 hover:underline"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => navigate('/admin/login')}
                      className="rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-slate-900"
                    >
                      Login
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

