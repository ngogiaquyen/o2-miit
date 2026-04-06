"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
        <div className="layout-container px-[14px] lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo */}
            <Link href="/" className="flex-1 flex items-center gap-3">
              <h1 className="text-base lg:text-xl font-extrabold tracking-tight" style={{ fontFamily: 'var(--font-geist)' }}>
                O2 MiiT <span className="text-slate-500 font-light">Fashion One</span>
              </h1>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-4" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
              <Link className="text-sm font-semibold hover:text-slate-500 transition-colors" href="/">Trang chủ</Link>
              <Link className="text-sm font-semibold hover:text-slate-500 transition-colors" href="/products">Cửa hàng</Link>
              <Link className="text-sm font-semibold hover:text-slate-500 transition-colors" href="#">Liên hệ</Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden flex items-center justify-center p-2 text-slate-800 "
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[60] md:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Slide-up Modal */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-[70] bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transform transition-transform duration-300 ease-in-out md:hidden ${isMobileMenuOpen ? "translate-y-0" : "translate-y-full"
          }`}
      >
        <div className="w-full flex justify-center py-3" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        <div className="px-6 pb-8 pt-2" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <div className="flex items-center justify-end pb-2 border-b border-slate-100 mb-2">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm lg:text-lg font-semibold text-slate-800 hover:text-primary transition-colors flex items-center justify-between" href="/">
              Trang chủ
            </Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm lg:text-lg font-semibold text-slate-800 hover:text-primary transition-colors flex items-center justify-between" href="/products">
              Cửa hàng
            </Link>

            <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm lg:text-lg font-semibold text-slate-800 hover:text-primary transition-colors flex items-center justify-between" href="#">
              Liên hệ
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
