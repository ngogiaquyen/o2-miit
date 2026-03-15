import { ChevronRight, ChevronDown, ChevronLeft, Heart, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ProductsPage() {
  return (
    <div className="layout-container w-full px-6 lg:px-20 py-10">
      <div className="mb-10">
        <nav aria-label="Breadcrumb" className="flex mb-4 text-xs font-medium text-slate-400 uppercase tracking-widest">
          <ol className="flex items-center space-x-2">
            <li><Link className="hover:text-slate-600 transition-colors" href="/">Trang ch?</Link></li>
            <li><ChevronRight className="w-4 h-4" /></li>
            <li className="text-slate-900 dark:text-slate-200">C?a h�ng</li>
          </ol>
        </nav>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-slate-100 mb-4 tracking-tight">Th?i Trang Tr? Em</h2>
            <p className="text-lg text-slate-500 dark:text-slate-400">Thi?t k? tinh t?, s?n xu?t b?n v?ng. Kh�m ph� nh?ng s?n ph?m thi?t y?u cao c?p cho b� y�u c?a b?n.</p>
          </div>
          <div className="flex gap-2">
            <span className="text-sm font-bold bg-primary px-4 py-2 rounded-full text-slate-900">142 S?n ph?m</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-28 space-y-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6">B? L?c</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-4 group cursor-pointer">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Danh m?c</h4>
                    <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-colors" />
                  </div>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input className="h-5 w-5 rounded-md border-primary bg-background checked:bg-slate-800 text-slate-800 focus:ring-slate-800 transition-all" type="checkbox" />
                      <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100">B� trai</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input className="h-5 w-5 rounded-md border-primary bg-background checked:bg-slate-800 text-slate-800 focus:ring-slate-800 transition-all" type="checkbox" />
                      <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100">B� g�i</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input className="h-5 w-5 rounded-md border-primary bg-background checked:bg-slate-800 text-slate-800 focus:ring-slate-800 transition-all" type="checkbox" />
                      <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100">Em b�</span>
                    </label>
                  </div>
                </div>

                <div className="pt-6 border-t border-primary/30">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">K�ch c?</h4>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {['3M', '6M', '12M', '2T', '3T', '4T', '5T', '6'].map(size => (
                      <button key={size} className="flex items-center justify-center h-10 border border-primary/50 text-xs font-bold rounded-lg hover:bg-primary transition-all text-slate-900 dark:text-slate-200">
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-primary/30">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">B? suu t?p</h4>
                  </div>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input className="h-5 w-5 rounded-md border-primary bg-background checked:bg-slate-800 text-slate-800 focus:ring-slate-800 transition-all" type="checkbox" />
                      <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100">Cotton H?u Co</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input className="h-5 w-5 rounded-md border-primary bg-background checked:bg-slate-800 text-slate-800 focus:ring-slate-800 transition-all" type="checkbox" />
                      <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100">Len m�a d�ng</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input className="h-5 w-5 rounded-md border-primary bg-background checked:bg-slate-800 text-slate-800 focus:ring-slate-800 transition-all" type="checkbox" />
                      <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100">Phi�n b?n l? h?i</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <button className="w-full py-4 bg-primary text-slate-800 font-bold text-sm rounded-xl hover:shadow-lg transition-all">
              Clear Filters
            </button>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex justify-between items-center mb-8">
            <div className="flex gap-4">
              <button className="flex items-center gap-2 text-xs font-bold bg-primary/40 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-full">
                B� g�i <X className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 text-xs font-bold bg-primary/40 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-full">
                Cotton H?u Co <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:inline">S?p x?p</span>
              <select className="bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-900 dark:text-slate-100 cursor-pointer">
                <option>Ph? bi?n nh?t</option>
                <option>Gi�: Th?p d?n Cao</option>
                <option>Gi�: Cao d?n Th?p</option>
                <option>M?i nh?t</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
            
            {/* Product 1 */}
            <div className="group relative flex flex-col">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-primary/20 relative">
                <div 
                  className="h-full w-full object-cover bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" 
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB0RQrBHEtRNdPXZw7VDJwFCDLGrsainCyw5-O-pPIakWYhcQ3Dk2T6veof_GY7MfBbQNYBB4tNksW_NfneEQLRuO42XKlwbLA0cu8IMYBS4KaKAoZwIrw_hMNY_NhLIY3701j5WU_izzlbTPgV3KQ6KLs2uyfsMSqZhDTMBuiGjiDE7fJt5AwB79MVVTyOxEbjpoUC1Xi4BO-BPas6pl4MZu9m2PzTFgi45QQr9L55g0tRk6ffTwb64dCIT2wJnAs2ihIDgQMU6S-5")'}}
                />
                <button className="absolute top-4 right-4 h-10 w-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Heart className="w-5 h-5 text-slate-900" />
                </button>
                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link href="/product/prod-001" className="bg-primary text-slate-900 px-8 py-3 rounded-xl font-bold text-sm tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Details
                  </Link>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Len m�a d�ng</p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Cozy Merino Wool Sweater</h3>
                </div>
                <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100">$48.00</span>
              </div>
            </div>

            {/* Product 2 */}
            <div className="group relative flex flex-col">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-primary/20 relative">
                <div 
                  className="h-full w-full object-cover bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" 
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDMiLzA-e5sHP-WWQTefI8uGuCagkIgzqBP_XEwgPXdTc3S58jiqX8dgZAlyuqlgW88xiHici6--61GetAcFDk_q3CFipTZG1wrMfn3yG7FVxVHgVldgBXD-C-THxfxNNwCq-o8HJ3tk41DBCMmiS7DsLYpKd8-VQCfCI78h3fN5epv86zeeGOx_CmNVty8t1pT0uUZF6-FSjdw48ZcogNrCiJDkVpPzz-SrXxBYtkZ9Ycu19kGc19FNb9u-ZX5t7HWqXIMrKSCXZNi")'}}
                />
                <div className="absolute top-4 left-4 bg-primary px-3 py-1 rounded-full text-[10px] text-slate-900 font-black uppercase tracking-widest">New</div>
                <button className="absolute top-4 right-4 h-10 w-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Heart className="w-5 h-5 text-slate-900" />
                </button>
                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link href="/product/prod-002" className="bg-primary text-slate-900 px-8 py-3 rounded-xl font-bold text-sm tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Details
                  </Link>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Cotton H?u Co</p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Classic Striped Tee</h3>
                </div>
                <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100">$24.00</span>
              </div>
            </div>

            {/* Product 3 */}
            <div className="group relative flex flex-col">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-primary/20 relative">
                <div 
                  className="h-full w-full object-cover bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" 
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB8OjhTqkgC1BaqykoDr8J3jdD0PG52vBwLXIoNSp97jn-UHcGFpgJCqrYWoyiGtmMfZ7J5ncHDpfh1OTHLp-6dkyR2cQkA5cj1FZuSgcWkxu-VlbM66Vm0MAYerb7OaVeeXHkRYhSECSAVTTKjD5cakE0YoWPoNOnt5uo6_l169yqKqnq0tXWeX6SkfCNb4gl5RcUxhE6ONpmGJkQBLdZDmSI7NC_VPnVMTx9xSx1KA9ABF6m1LNgksbjIMv4llKctVbX22t2DBXTD")'}}
                />
                <button className="absolute top-4 right-4 h-10 w-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Heart className="w-5 h-5 text-slate-900" />
                </button>
                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link href="/product/prod-003" className="bg-primary text-slate-900 px-8 py-3 rounded-xl font-bold text-sm tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Details
                  </Link>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Sustainable Linen</p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Essential Linen Jumpsuit</h3>
                </div>
                <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100">$55.00</span>
              </div>
            </div>

            {/* Product 4 */}
            <div className="group relative flex flex-col">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-primary/20 relative">
                <div 
                  className="h-full w-full object-cover bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" 
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAx_X4XbZNdVKb3ktjX36By_kJ2fsEQOHP_V87WWQVW9QLzdyCiOgKDA_VRHGa4S0Fd_pVNiPxdPdvhAYi9mDcSyze_PlaGTd2dImTngssFzUX7Pn1gCDql-HBJPd3iPyypdLXb_DJoYuVDyvLFNui4NvcdQYtn1b_OhW6GQwUDnfWvWM3rXoq9yh9O2F-Eyqv6D2ZD99q-iAWdQqsrS7cGZXv0IF16VN9NCzPhQvTfZezFBUT1burnQXUVya2Jv2vA4S-44708is6a")'}}
                />
                <button className="absolute top-4 right-4 h-10 w-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Heart className="w-5 h-5 text-slate-900" />
                </button>
                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link href="/product/prod-004" className="bg-primary text-slate-900 px-8 py-3 rounded-xl font-bold text-sm tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Details
                  </Link>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Winter Collection</p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Soft Corduroy Trousers</h3>
                </div>
                <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100">$42.00</span>
              </div>
            </div>

            {/* Product 5 */}
            <div className="group relative flex flex-col">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-primary/20 relative">
                <div 
                  className="h-full w-full object-cover bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" 
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBPxRPijrtOlYB2idQ0As0c_j_hNr5tTbgVJguuHDgX6ftpsLlpVePjG_2KRM78LHJ3Aq68r3aG5RgxRmcBNO5tkhbH7GaXXdLSNG-fGbYPQNLn9-uWE_nYn8rk_zfBH_vrnFla_THpcRw9CFaOdHIZo3maxV9KbyTo0FvYuSCEBkOD-FeiORugKx6eFuHjW3yl084YlzY--BolFgANylbUzq15-XRM-ZUer7lZgWhUWS3tmTjhHNkKuBEDRhn3LM0lQjo-EZtyEILF")'}}
                />
                <button className="absolute top-4 right-4 h-10 w-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Heart className="w-5 h-5 text-slate-900 fill-slate-900" />
                </button>
                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link href="/product/prod-001" className="bg-primary text-slate-900 px-8 py-3 rounded-xl font-bold text-sm tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Details
                  </Link>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Accessories</p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Cable Knit Beanie</h3>
                </div>
                <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100">$18.00</span>
              </div>
            </div>

            {/* Product 6 */}
            <div className="group relative flex flex-col">
              <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-primary/20 relative">
                <div 
                  className="h-full w-full object-cover bg-center bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105" 
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCcTMkNBNYlgh_5FPpEhSJYLbe7jO7KwEcp0HyXKWt8DYoATEy8y8jL16ZKS8j6tuW2mWNus6rp-Q3zgUCC8orz-uBT4W13On9KgvYCJaYttaUDIXj6BFRm7qUaw7vbPDfOYPbO2nqQPOxx0OG89A2ZEt1OIpn66AdFR-xcdnyoS5lZ4yKJ8GKzv-lwI8FZGpG46MprRLBzoltu7OlFewoeQHaGM0NgLX-HbFEwtNEwD1qpbrRbATdtv_Tdq3Pq2wmK6xM4yE_fr1Mc")'}}
                />
                <div className="absolute top-4 left-4 bg-orange-200 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-orange-900">Sale</div>
                <button className="absolute top-4 right-4 h-10 w-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Heart className="w-5 h-5 text-slate-900" />
                </button>
                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link href="/product/prod-002" className="bg-primary text-slate-900 px-8 py-3 rounded-xl font-bold text-sm tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    View Details
                  </Link>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Outerwear</p>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Lightweight Quilted Jacket</h3>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100">$52.00</span>
                  <span className="text-xs font-bold text-slate-400 line-through">$75.00</span>
                </div>
              </div>
            </div>
            
          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center border-t border-primary/30 pt-10">
            <div className="flex items-center gap-2">
              <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-primary hover:bg-primary transition-all text-slate-900 dark:text-slate-100">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="h-10 w-10 flex items-center justify-center rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold">1</button>
              <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-primary hover:bg-primary text-slate-900 dark:text-slate-100 transition-all font-bold">2</button>
              <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-primary hover:bg-primary text-slate-900 dark:text-slate-100 transition-all font-bold">3</button>
              <span className="px-2 text-slate-400">...</span>
              <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-primary hover:bg-primary text-slate-900 dark:text-slate-100 transition-all font-bold">12</button>
              <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-primary hover:bg-primary transition-all text-slate-900 dark:text-slate-100">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

