import { BookOpen, Leaf, Scissors, ShieldCheck, Eye, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="px-6 md:px-40 py-10 md:py-16">
        <div className="max-w-[1200px] mx-auto">
          <div className="@container">
            <div className="overflow-hidden rounded-xl min-h-[500px] relative flex items-end group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                title="Close up of soft beige linen fabric texture" 
                style={{backgroundImage: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 40%, rgba(31, 31, 19, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCbqlXnpYkXIGf5jVh1Hr6nfCv9jHj2hWSPOFaiCSC783mGLAcAlc4j_IsAqQdankbemwLa1SPAi3QlZ5G6RWzt1OxpU6iJAMTm75KgmJJOfxz8ve6rA5WsqEBvm_HzK1_I_4NGHCDB-fVM_cqzMS_Pp1ms2j-iS4FhkwPkxleiWK1ZV3k4kFryGW43rk3V2DxyRcwIzke0SoyMc3nTbh0lFsd2QWmGqivf1EzDs--WEGiCg79iCog9uLhrE-Np32YE3E1K5HFr4OYu")'}}
              />
              <div className="relative p-8 md:p-16 w-full">
                <span className="text-primary uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Est. 2018</span>
                <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-2xl mb-4">The Heart of MiiT</h1>
                <p className="text-slate-200 text-lg md:text-xl max-w-xl font-light">Gentle sophistication woven into every thread, crafted for the modern soul who values quiet elegance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 md:px-40 py-12 bg-primary/10">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-900 dark:text-slate-100">A Whisper in a World of Noise</h2>
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6 italic font-light">
            &quot;Thời trang không nên ồn ào. Nó nên là một người bạn đồng hành tĩnh lặng với sự tự tin của bạn, một lớp mềm mại giữa bạn và thế giới.&quot;
          </p>
          <div className="w-12 h-1 bg-primary mx-auto"></div>
        </div>
      </section>

      {/* Story Section */}
      <section className="px-6 md:px-40 py-20">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-slate-100">
              <BookOpen className="w-8 h-8 text-primary" />
              Câu chuyện của chúng tôi
            </h2>
            <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
              <p>MiiT was born from a desire to create fashion that speaks softly but resonates deeply. Our journey began in a small atelier with a single bolt of silk and a vision for timeless elegance.</p>
              <p>Founded by artisans who believed that the industry had become too fast, too loud, and too impersonal, MiiT set out to return to the roots of slow fashion. We spent years scouting for mills that shared our reverence for natural fibers and ethical production.</p>
              <p>Today, we remain a boutique operation, ensuring that every garment that bears the MiiT label has been touched by hands that care about the legacy of quality.</p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl bg-primary/20">
              <div 
                className="w-full h-full bg-cover bg-center" 
                title="Artisan hands working on a delicate sewing machine" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBK4hGm1A1gb_94p5ca83-6uCwAcAQTw1zfRs3hpzueUWYh-wLmUc28H-Ud6hrfFv00-KuBbKYn8_HmWgT08ItZduFe4a5kiCspnHhJvtGmSnW7ftZczcNuncgQzIGRLR-33tH4asMs8dhM2KthqFQ-L8svPC8x7VjhcO4XgkmolFDWk0EqksZjimWv-Poaly0Bxc7OPH3s-_qsY0GLT-mEWS8pFA6G2M2_iWX9yzxE8Lbw-deBz2iqaVMpz8thl4meWrd1b5YOSPoi")'}}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality Commitment */}
      <section className="px-6 md:px-40 py-20 bg-background dark:bg-background border-y border-primary/20">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-slate-100">Quality Commitment</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">Our standards are uncompromising. We believe quality is not an act, but a habit of mindfulness.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center text-center p-8 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors">
              <Leaf className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-slate-100">Natural Sourcing</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">We exclusively use organic cotton, mulberry silk, and responsibly sourced linen that breathes with your skin.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors">
              <Scissors className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-slate-100">Master Tailoring</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Every seam is reinforced, every button hand-stitched. Our garments are built to last decades, not seasons.</p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors">
              <ShieldCheck className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-slate-100">The MiiT Standard</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Internal quality checks at seven different stages of production ensure perfection in every piece we ship.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="px-6 md:px-40 py-24">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/30 rounded-full blur-2xl"></div>
              <div 
                className="rounded-xl shadow-lg relative z-10 w-full object-cover aspect-video md:aspect-square bg-center bg-cover" 
                title="Minimalist wardrobe with neutral toned clothing" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDF9je8tv8wMph_gFE9B3fuVbuQ2ovhmuZmEMuzAfWT7mXz2J6B8bc7-v-RNgPO6tBcZ4f0OEWyh9hoWRe60wmZ7OV_gvTb4oHJbf7MJx6Tk6bbENqmSgHEuD1pu5q8h86X2fljkXN2uRg0f3XfJdBiBKx3luO4X8OsBnSNesODxkM_HNngKr4wk-UwO4qm7hbpWaSSm5Rw42OpzWqvzn5WOk_qzWQkub7Vda2EOCk7AtYN-0HX0aZkXFc42qw9Ti_Z11Zt-jfWZspw")'}}
              />
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-slate-100">
              <Eye className="w-8 h-8 text-primary" />
              Our Vision
            </h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              We envision a world where fashion is an investment in self-expression and the planet. Our goal is to lead the movement towards conscious consumption, proving that luxury and ethics are not mutually exclusive.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0 mt-1">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100">Zero Waste Initiative</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Committed to reaching 100% circularity by 2030 through fabric upcycling.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shrink-0 mt-1">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100">Community Empowerment</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Supporting local weaving communities through fair trade and educational workshops.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-40 py-20 bg-primary/20">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-slate-100">Experience Gentle Luxury</h2>
          <p className="text-slate-700 dark:text-slate-300 mb-10 max-w-lg mx-auto">Discover our latest collection, designed for your most sophisticated moments.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-8 py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">
              Shop Collections
            </Link>
            <Link href="/" className="border-2 border-slate-900 dark:border-slate-100 text-slate-900 dark:text-slate-100 px-8 py-3 rounded-lg font-bold hover:bg-slate-900 hover:text-white dark:hover:bg-slate-100 dark:hover:text-slate-900 transition-all">
              View Journal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
