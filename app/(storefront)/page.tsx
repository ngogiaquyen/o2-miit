import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-6">
        <div className="layout-container">
          <div className="relative rounded-xl overflow-hidden min-h-[500px] lg:min-h-[700px] flex items-center justify-center bg-primary/20">
            <div 
              className="absolute inset-0 bg-cover bg-center z-0" 
              title="Stylish kids wearing minimalist high-end clothing outdoors" 
              style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.4)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDhSIKhaYAu4rM_KefBPSqW46xHS_QkEpXmqgY06u5VCmu0mfwt5K_YeU4iS2CpovgOqi25hlT-5Aa_4EhZ8-AgKlJBbUh_EhyNPcqeKGgaocr5fJuRtFf858zSiSxtdoL8vtrYoOYp3u6hBY0fb9JbPCX1Au3LcgRjal9Yra5KA-prYM5buRgm3HHgjxyz9LxaS7JdMONQjtxgg9dhDGRf29t-2E5HAwQ-xyM2GpXGeD7JmFUzh1cUaFr9Qzl4cr-F8tKFBXl4hztx")' }}
            />
            <div className="relative z-10 text-center px-4 max-w-3xl">
              <h2 className="text-white text-4xl md:text-6xl font-black mb-6 leading-tight drop-shadow-lg">Nâng niu phong cách cho bé</h2>
              <p className="text-white/90 text-lg md:text-xl mb-10 font-medium max-w-xl mx-auto drop-shadow-md">N�ng niu nh?ng k? ni?m tu?i tho v?i th?i trang cao c?p, t?i gi?n v� tho?i m�i.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/products" className="w-full sm:w-auto px-8 py-4 bg-primary text-slate-900 font-bold rounded-lg hover:bg-white transition-all shadow-xl text-center">Xem H�ng M?i V?</Link>
                <Link href="/products" className="w-full sm:w-auto px-8 py-4 bg-white/20 backdrop-blur-md text-white border border-white/40 font-bold rounded-lg hover:bg-white/30 transition-all text-center">Xem B? Suu T?p</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="layout-container px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-slate-500 font-bold tracking-widest uppercase text-xs mb-2 block">L?a Ch?n Cao C?p</span>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">H�ng M?i V?</h3>
          </div>
          <Link className="text-sm font-bold border-b-2 border-primary pb-1 hover:text-slate-500 transition-colors text-slate-900 dark:text-slate-100" href="/products">
            See All Products
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Product Card 1 */}
          <Link href="/product/prod-001" className="group cursor-pointer block">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-primary/10 mb-4">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" 
                title="Beige linen two-piece set for kids" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAEk7uE0EWHna-Wnwvc9qXNpbqImxy4faoGftAagpyMI3M9f2nvRYOssm8pYSp8dQBfz2SUYh4jPjNFP82A_nbS910ysx0M7iCh2yQC-_-K9ACLTkPNvoe6M_yv0rxgRnIo-bp7SMpGl0EiKI1LCjQwQKDnPIX_e_UICAhxYGGxyAFl23CpoIJYaMosGyPZX08KxZlHBx6Yo5C5Hxd5U8FdeykCzo3eaHCejMoahT9IedK2XGwJCM6MoTsf33d0_gWeGcdTcFNvceuJ")'}} 
              />
              <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-[10px] text-slate-900 font-black uppercase tracking-wider shadow-sm">M?i</div>
            </div>
            <h4 className="font-bold text-lg mb-1 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors text-slate-900 dark:text-slate-100">Linen Dream Set</h4>
            <p className="text-slate-500 text-sm mb-2">D�ng Signature</p>
            <p className="text-slate-900 dark:text-slate-100 font-extrabold">$45.00</p>
          </Link>

          {/* Product Card 2 */}
          <Link href="/product/prod-002" className="group cursor-pointer block">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-primary/10 mb-4">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" 
                title="Floral organic cotton summer dress" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCz1MwPwF9CtTcyuKKHdF5K2J3qm2NYcZ-ew5jDi8JzlXO2t_LISW13GBG-jHLs9BAJOkvtppSt40NjkBIhMLdDnzYxZ10Pn58lR91zTNrlWfMNl5KnoQVjThjLoUyLdXZZdi0AvYfXOC0ue6E9NGi86DLZ3I5zHKTUyKlFK7bd4VFFRU0RdFZfJE-zraKe9RNt9gH-zqMT-wVO-a1EpXDox_kHRO1trI8smuOjiodi3TiKNMrdkuBCs01q_HD-H4ia1C0UqAxX64Yh")'}} 
              />
            </div>
            <h4 className="font-bold text-lg mb-1 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors text-slate-900 dark:text-slate-100">Meadow Floral Dress</h4>
            <p className="text-slate-500 text-sm mb-2">Summer Breeze</p>
            <p className="text-slate-900 dark:text-slate-100 font-extrabold">$52.00</p>
          </Link>

          {/* Product Card 3 */}
          <Link href="/product/prod-003" className="group cursor-pointer block">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-primary/10 mb-4">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" 
                title="Minimalist grey cotton shirt" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCPcm_--MN3gV5FSIFVYY2P8o6En-MHQQa1GUEiKX2GEsvHOnFn4kaOfq4D3Q2ASLdVF_OLgvR_SRSgD2GvTGsWmRNmHfsRDHlHIvCLRuC8uFw2Q0kxA1ZaX_j2uYDyq5J-i2kq_TxTtSDndcPoHjaBGEUzfzkDWMG8ScaIBNFZrfN3B5bATvEPR17UVUp16t3YqDJYTOQxGKnFZglf5bAGs6sGAaycrwVWfnqqIhbpksV47bFh0mS9ei9oTOGvWTj1_sYdp-WC8HXT")'}} 
              />
            </div>
            <h4 className="font-bold text-lg mb-1 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors text-slate-900 dark:text-slate-100">Organic Cotton Shirt</h4>
            <p className="text-slate-500 text-sm mb-2">�? Co B?n</p>
            <p className="text-slate-900 dark:text-slate-100 font-extrabold">$38.00</p>
          </Link>

          {/* Product Card 4 */}
          <Link href="/product/prod-004" className="group cursor-pointer block">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-primary/10 mb-4">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" 
                title="Oversized knit cardigan for children" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAHShrYHVC6LHIa7Q5rL9tVlS2umUaNiGaB02JWGdkr2wJC8wcvf0NI6wsA9qo__5vhRckyCxcTmWyrGykGlwqToVECslnawDrms79WFmGhY0v985TwVEcjZPWdcCPxqbTigZ7Q6KXCc9z8F-hnSGPwUdHyacMABBiA1qSac_QfOTtqqEho-YsUwBvGf9h3cQ9OHSMfFCpW87ULsz0515FKS0SWfM6dpTO4ZOF_8w_b781CxuxtEU-c0G9d4V_nzhMzo5vI7AOhHZIw")'}} 
              />
            </div>
            <h4 className="font-bold text-lg mb-1 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors text-slate-900 dark:text-slate-100">Heritage Knit Cardigan</h4>
            <p className="text-slate-500 text-sm mb-2">Cozy Winter</p>
            <p className="text-slate-900 dark:text-slate-100 font-extrabold">$64.00</p>
          </Link>
        </div>
      </section>

      {/* Collections Section */}
      <section className="bg-primary/10 dark:bg-primary/5 py-20">
        <div className="layout-container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-extrabold mb-4 text-slate-900 dark:text-slate-100">Bộ Sưu Tập Tuyển Chọn</h3>
            <p className="text-slate-500 max-w-2xl mx-auto">Khám phá các bộ sưu tập theo mùa được thiết kế nhằm mang lại cả phong cách và sự thoải mái cho mỗi dịp đặc biệt trong cuộc đời con của bạn.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Collection 1 */}
            <Link href="/products" className="relative group h-[400px] rounded-2xl overflow-hidden cursor-pointer block">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                title="Kids playing on the beach in summer clothes" 
                style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.5)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA403nzOuwjRJZj3C0bf-8yzK3lddOCqN3F1y_D01aUw9KQZ1MX4SfTCcLcIt3Hr9wvJMlEe2RdwlQIwVC--LqYOTos_ydcJDGKVnyK4Y-zJz8nPa94r4_1YI32QAf9-r7BnouUTeYb4tR0loeUSYd-oU4EQdKdofUxwblXS5AbaKdKieF5LMaBpCJCzmxgZqTV6qkQZBdZdlUzbpVUg0DLMF0F2faNHNTpMH27XgqI_Mgwpnc_n1ilySgVXRUXkQ7hFUhQs5fwDuHq")'}} 
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h4 className="text-white text-3xl font-black mb-2">Summer Breeze</h4>
                <p className="text-white/80 mb-4">Lightweight linens and breezy cottons for sunny days.</p>
                <button className="bg-white text-slate-900 px-6 py-2.5 rounded-lg font-bold w-fit group-hover:bg-primary transition-colors">Explore Collection</button>
              </div>
            </Link>

            {/* Collection 2 */}
            <Link href="/products" className="relative group h-[400px] rounded-2xl overflow-hidden cursor-pointer block">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                title="Children in soft knitwear sitting by a fireplace" 
                style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.5)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAs_0vNvDRtUPq-bs4zr1PS8XjhcyPBqRPxeC7fDSV_4SAk1iaJF6Rs36qRY9tKFu6rT3tPXEz1iwdJogR4Lg1odCwnbMDsRLlfRdB_tFbVK2qYIsO6gknmu0S6-JrFIZ9WeasF03gGpppqDRpHo14LwY9dl8fUeu-pHlY0TVGNbuHUjKjUCgyxzIgbFLZsW6gBXI0DxgLeSzVNLrZRQTV262tBKIXo4heIxQC7rYXaAW4k1S0j9UiXUvPEtID2OxmhQJrgi1nlcvNb")'}} 
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h4 className="text-white text-3xl font-black mb-2">Cozy Winter</h4>
                <p className="text-white/80 mb-4">Warm textures and soft knits for the colder months.</p>
                <button className="bg-white text-slate-900 px-6 py-2.5 rounded-lg font-bold w-fit group-hover:bg-primary transition-colors">Explore Collection</button>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

