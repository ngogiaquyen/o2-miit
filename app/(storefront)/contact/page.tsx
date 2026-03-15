import { MapPin, Clock, Phone, Mail } from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-primary/10">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4 block">
            Get in touch
          </span>
          <h2 className="text-5xl md:text-6xl font-display font-light mb-6">
            Liên hệ với chúng tôi
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-light leading-relaxed">
            Chúng tôi ở đây để hỗ trợ bạn với bất kỳ thắc mắc nào về bộ sưu tập thời trang.
          </p>
        </div>
      </section>

      {/* Contact Content Split */}
      <section className="layout-container px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Contact Form */}
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-semibold mb-2">Gửi Tin nhắn cho chúng tôi</h3>
              <p className="text-slate-500">Chúng tôi thường phản hồi trong vòng 24 giờ làm việc.</p>
            </div>
            <form action="#" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                  <input
                    className="w-full bg-transparent border-slate-200 dark:border-slate-800 rounded-lg focus:ring-primary focus:border-primary p-4"
                    placeholder="Jane Doe"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Địa chỉ Email</label>
                  <input
                    className="w-full bg-transparent border-slate-200 dark:border-slate-800 rounded-lg focus:ring-primary focus:border-primary p-4"
                    placeholder="jane@example.com"
                    type="email"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Phone Number</label>
                <input
                  className="w-full bg-transparent border-slate-200 dark:border-slate-800 rounded-lg focus:ring-primary focus:border-primary p-4"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Tin nhắn</label>
                <textarea
                  className="w-full bg-transparent border-slate-200 dark:border-slate-800 rounded-lg focus:ring-primary focus:border-primary p-4 resize-none"
                  placeholder="How can we help you today?"
                  rows={5}
                ></textarea>
              </div>
              <button
                className="w-full bg-primary text-slate-900 font-bold py-4 rounded-lg hover:bg-opacity-90 transition-all uppercase tracking-widest text-sm"
                type="submit"
              >
                Send Tin nhắn
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-16">
            <div className="grid sm:grid-cols-2 gap-10">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="font-bold uppercase tracking-tight">Our Boutique</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                  124 Fashion Avenue,<br />
                  Design District,<br />
                  Paris, France 75001
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <h4 className="font-bold uppercase tracking-tight">Working Hours</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                  Thứ Hai - Thứ Sáu: 09:00 - 18:00<br />
                  Thứ Bảy: 10:00 - 16:00<br />
                  Chủ Nhật: Đóng cửa
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <h4 className="font-bold uppercase tracking-tight">Call Us</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                  Main: +33 (0) 1 23 45 67 89<br />
                  Support: +33 (0) 1 98 76 54 32
                </p>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <h4 className="font-bold uppercase tracking-tight">Email Us</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                  hello@miitfashion.com<br />
                  press@miitfashion.com
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-primary/20">
              <h4 className="font-bold uppercase tracking-tight mb-6">Follow Câu chuyện của chúng tôi</h4>
              <div className="flex gap-4">
                <a className="w-10 h-10 flex items-center justify-center rounded-full border border-primary/40 hover:bg-primary transition-colors text-slate-800 dark:text-slate-200" href="#">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                </a>
                <a className="w-10 h-10 flex items-center justify-center rounded-full border border-primary/40 hover:bg-primary transition-colors text-slate-800 dark:text-slate-200" href="#">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
                </a>
                <a className="w-10 h-10 flex items-center justify-center rounded-full border border-primary/40 hover:bg-primary transition-colors text-slate-800 dark:text-slate-200" href="#">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-[500px] bg-primary/5 relative grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
        <Image 
          alt="Minimalist map showing luxury district in Paris" 
          className="object-cover" 
          data-location="Paris, France" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfWZKedjmc7Y9PY_p0qJyBKA7HN6FDlUQwUrJuO7jOWC3YfJwUFgb5wxh8JU43dxO2DdJc7ubPOCrptTHv6Id_CXpXu3UOJ_UitU0SWJPKdHG6oBRoWdjsH91OROKNbhbBEmJ1t54TGWdd7xlpRwLnkZYD-gjz0s3knlBcG4chHrqmAmAYukQBAWWykboJYMn_xubOdSz_OaGTyt0GcPw0B-yorIXE6rLaFoFn2bYL-FSoebRs_ftE0UwZCHg-iJQKQdBu_KuT9mxl"
          fill
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-white/90 dark:bg-background-dark/90 p-6 rounded-xl shadow-2xl border border-primary flex items-center gap-4 animate-bounce">
            <MapPin className="text-primary w-8 h-8" />
            <div>
              <p className="font-bold text-sm uppercase">MiiT Flagship Store</p>
              <p className="text-xs text-slate-500">Visit us in person</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}