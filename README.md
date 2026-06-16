```react
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Image as ImageIcon, Video, Wand2, Activity, 
  GitBranch, Bot, LayoutTemplate, Users, Code, Cloud, 
  Download, Play, SlidersHorizontal, Settings2, Camera, 
  ChevronDown, CheckCircle2, ArrowRight, Zap, Sparkles,
  MousePointer2, PlayCircle, Layers
} from 'lucide-react';

// --- DATA ---

const features = [
  { icon: <ImageIcon className="w-6 h-6" />, title: 'Text to Image', desc: 'Hasilkan gambar resolusi tinggi tanpa batas dari teks prompt Anda.' },
  { icon: <Video className="w-6 h-6" />, title: 'Image to Video', desc: 'Animasikan gambar statis menjadi video sinematik yang memukau.' },
  { icon: <PlayCircle className="w-6 h-6" />, title: 'Video to Video', desc: 'Ubah gaya video Anda dengan transfer gaya AI secara real-time.' },
  { icon: <Activity className="w-6 h-6" />, title: 'Motion Control', desc: 'Kontrol penuh atas gerakan kamera dan karakter secara detail.' },
  { icon: <GitBranch className="w-6 h-6" />, title: 'Workflow Builder', desc: 'Buat otomatisasi berlapis dengan editor node drag-and-drop.' },
  { icon: <Bot className="w-6 h-6" />, title: 'AI Agent', desc: 'Asisten cerdas yang siap membantu mengeksekusi tugas kompleks.' },
  { icon: <LayoutTemplate className="w-6 h-6" />, title: 'Template Marketplace', desc: 'Akses ribuan template siap pakai dari komunitas.' },
  { icon: <Users className="w-6 h-6" />, title: 'Team Workspace', desc: 'Kolaborasi real-time dengan tim Anda tanpa batas kursi.' },
  { icon: <Code className="w-6 h-6" />, title: 'API Access', desc: 'Integrasikan kekuatan AI kami ke dalam aplikasi Anda secara gratis.' },
];

const motionControls = [
  'Camera Pan', 'Camera Tilt', 'Camera Zoom', 'Object Tracking', 
  'Character Movement', 'Facial Expression', 'Body Pose', 'Keyframe Animation'
];

const templates = [
  { id: 1, name: 'Cinematic Cyberpunk', creator: '@neon_dreams', downloads: '12K', img: 'bg-blue-500' },
  { id: 2, name: 'Product Photography', creator: '@studio_ai', downloads: '8.5K', img: 'bg-purple-500' },
  { id: 3, name: 'Anime Style Auto', creator: '@weeb_coder', downloads: '24K', img: 'bg-pink-500' },
  { id: 4, name: 'ArchViz Interior', creator: '@build_it', downloads: '5K', img: 'bg-emerald-500' },
];

const faqs = [
  { q: 'Apakah platform ini benar-benar gratis?', a: 'Ya, 100% gratis. Kami tidak memiliki sistem kredit, biaya tersembunyi, atau paywall. Anda dapat menggunakan semua fitur sebanyak yang Anda mau.' },
  { q: 'Apakah ada batasan generasi per hari?', a: 'Tidak ada. Anda dapat menghasilkan gambar, video, dan teks tanpa batas setiap harinya.' },
  { q: 'Apakah saya perlu memasukkan kartu kredit?', a: 'Sama sekali tidak. Anda bisa langsung mendaftar dan mulai membuat karya tanpa memerlukan kartu kredit.' },
  { q: 'Bolehkah saya menggunakan hasilnya untuk tujuan komersial?', a: 'Ya, semua konten yang Anda hasilkan memiliki lisensi komersial penuh. Anda adalah pemilik penuh dari karya yang Anda buat.' },
  { q: 'Apakah fitur Motion Control juga tanpa batas?', a: 'Betul. Seluruh fitur Motion Control tingkat lanjut, termasuk keyframing dan object tracking, tersedia gratis dan tanpa batas.' },
  { q: 'Apakah hasil export memiliki watermark?', a: 'Tidak. Semua hasil export, baik gambar maupun video, bebas dari watermark dalam resolusi aslinya.' },
];

// --- COMPONENTS ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900 font-sans selection:bg-purple-200 selection:text-purple-900 overflow-x-hidden">
      
      {/* 1. STICKY NAVBAR */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Omni<span className="text-[#7C3AED]">Free</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-[#2563EB] transition-colors">Features</a>
            <a href="#motion" className="hover:text-[#7C3AED] transition-colors">Motion Control</a>
            <a href="#workflows" className="hover:text-[#2563EB] transition-colors">Workflows</a>
            <a href="#marketplace" className="hover:text-[#7C3AED] transition-colors">Marketplace</a>
            <a href="#faq" className="hover:text-[#2563EB] transition-colors">FAQ</a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors">Sign In</button>
            <button className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-[20px] text-sm font-semibold transition-all hover:scale-105 shadow-md">
              Start Creating Free
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-lg py-4 px-4 flex flex-col space-y-4">
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="font-medium">Features</a>
            <a href="#motion" onClick={() => setIsMobileMenuOpen(false)} className="font-medium">Motion Control</a>
            <a href="#workflows" onClick={() => setIsMobileMenuOpen(false)} className="font-medium">Workflows</a>
            <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="font-medium">FAQ</a>
            <div className="pt-4 border-t flex flex-col space-y-3">
              <button className="w-full text-center py-2 font-semibold bg-gray-100 rounded-[20px]">Sign In</button>
              <button className="w-full text-center py-2 font-semibold bg-gray-900 text-white rounded-[20px]">Start Creating Free</button>
            </div>
          </div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-100/50 border border-purple-200 text-purple-700 text-sm font-medium">
            <Zap className="w-4 h-4" /> No Credits. No Subscriptions. Forever.
          </div>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-gray-900">
            Create Unlimited <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED]">
              AI Content
            </span> <br/>
            Completely Free
          </h1>
          <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
            Generate, edit, animate, and automate your content with powerful AI tools. Tanpa sistem kredit, tanpa biaya langganan, dan tanpa batasan tersembunyi.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:opacity-90 text-white px-8 py-4 rounded-[20px] text-lg font-semibold transition-all hover:-translate-y-1 shadow-lg shadow-purple-500/30">
              Start Creating Now <ArrowRight className="w-5 h-5" />
            </button>
            <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-[20px] text-lg font-semibold transition-all hover:-translate-y-1 shadow-sm">
              Explore Features
            </button>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-4 text-sm font-medium text-gray-500">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Unlimited generations</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> No watermark</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Commercial use</span>
          </div>
        </div>

        {/* Hero Visual Mockup */}
        <div className="lg:w-1/2 w-full relative">
          {/* Floating Badges */}
          <div className="absolute -top-6 -right-4 bg-white px-4 py-2 rounded-2xl shadow-xl border border-gray-100 z-20 flex items-center gap-2 animate-bounce" style={{ animationDuration: '3s' }}>
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-sm font-bold">Free Forever</span>
          </div>
          <div className="absolute top-1/4 -left-8 bg-gray-900 text-white px-4 py-2 rounded-2xl shadow-xl z-20 flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-bold">Motion Control</span>
          </div>

          {/* Main Mockup Container */}
          <div className="relative bg-white rounded-[24px] border border-gray-200 shadow-2xl p-4 overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
            {/* Fake UI Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="bg-gray-100 text-xs px-3 py-1 rounded-full font-mono text-gray-500">generation_001.mp4</div>
            </div>
            
            {/* Fake Video Area */}
            <div className="w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-[16px] flex items-center justify-center relative overflow-hidden mb-4 group">
              <div className="absolute inset-0 bg-black/5 flex items-center justify-center backdrop-blur-[1px]">
                <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform cursor-pointer">
                  <Play className="w-6 h-6 text-gray-900 ml-1" />
                </div>
              </div>
              <span className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-lg backdrop-blur-md">1080p • 60fps</span>
            </div>

            {/* Fake Timeline/Controls */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>Motion Track</span>
                <span className="text-purple-600 bg-purple-50 px-2 py-0.5 rounded">Unlimited</span>
              </div>
              <div className="h-8 bg-gray-100 rounded-lg flex relative items-center px-1">
                <div className="h-6 w-1/3 bg-blue-500 rounded-md opacity-80 left-2 absolute"></div>
                <div className="h-6 w-1/4 bg-purple-500 rounded-md opacity-80 left-1/2 absolute"></div>
                {/* Timeline scrubber */}
                <div className="w-0.5 h-10 bg-red-500 absolute left-1/3 shadow-sm z-10 flex flex-col items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full -mt-1.5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATISTICS SECTION */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
            <div className="text-center px-4">
              <div className="text-4xl font-extrabold text-gray-900 mb-1">∞</div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Generasi</div>
            </div>
            <div className="text-center px-4">
              <div className="text-4xl font-extrabold text-gray-900 mb-1">0</div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Kredit Dibutuhkan</div>
            </div>
            <div className="text-center px-4">
              <div className="text-4xl font-extrabold text-gray-900 mb-1">100%</div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Akses Gratis</div>
            </div>
            <div className="text-center px-4">
              <div className="text-4xl font-extrabold text-gray-900 mb-1">24/7</div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Ketersediaan</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURES GRID */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Fitur Premium. Harga Nol.</h2>
          <p className="text-gray-600 text-lg">Semua alat yang Anda butuhkan untuk mendominasi kreasi konten, tersedia tanpa batasan paywall atau langganan.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[20px] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-2 border border-gray-100 group">
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-gray-700 group-hover:bg-[#2563EB] group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. MOTION CONTROL SHOWCASE */}
      <section id="motion" className="py-24 bg-[#0B0F19] text-white relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7C3AED]/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#2563EB]/20 rounded-full blur-[100px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-block bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 font-mono text-sm text-purple-300 uppercase tracking-widest">
                Unlimited Feature
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Motion Control <br/> Tanpa Batas
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Buat video AI profesional dengan kontrol penuh terhadap gerakan kamera dan subjek. Atur setiap keyframe tanpa mengkhawatirkan saldo kredit Anda.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {motionControls.map((ctrl, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                    <span>{ctrl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dark UI Mockup */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-[#111827] border border-gray-800 rounded-[24px] shadow-2xl p-6 relative overflow-hidden ring-1 ring-white/10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Camera className="w-5 h-5 text-gray-400" />
                    <span className="font-semibold">Camera Path Editor</span>
                  </div>
                  <Settings2 className="w-5 h-5 text-gray-400" />
                </div>
                
                {/* Visualizer */}
                <div className="h-48 bg-gray-900 rounded-xl mb-6 border border-gray-800 relative overflow-hidden p-4">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-20">
                    {[...Array(24)].map((_, i) => <div key={i} className="border-[0.5px] border-gray-600"></div>)}
                  </div>
                  {/* Fake Path Graph */}
                  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                    <path d="M0,100 C50,20 150,150 250,50 C350,-50 450,150 550,80" fill="none" stroke="#7C3AED" strokeWidth="3" className="drop-shadow-[0_0_8px_rgba(124,58,237,0.8)]" />
                    <circle cx="50" cy="65" r="4" fill="#fff" />
                    <circle cx="250" cy="50" r="4" fill="#fff" />
                    <circle cx="450" cy="115" r="4" fill="#fff" />
                  </svg>
                </div>

                {/* Controls */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-gray-500 w-12">Pan</span>
                    <div className="flex-1 h-1.5 bg-gray-800 rounded-full relative">
                      <div className="absolute left-[20%] w-[40%] h-full bg-[#2563EB] rounded-full"></div>
                      <div className="absolute left-[60%] w-3 h-3 bg-white rounded-full -top-[3px] shadow-lg cursor-pointer"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-gray-500 w-12">Zoom</span>
                    <div className="flex-1 h-1.5 bg-gray-800 rounded-full relative">
                      <div className="absolute left-0 w-[70%] h-full bg-[#7C3AED] rounded-full"></div>
                      <div className="absolute left-[70%] w-3 h-3 bg-white rounded-full -top-[3px] shadow-lg cursor-pointer"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WORKFLOW BUILDER */}
      <section id="workflows" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[32px] border border-gray-100 p-8 lg:p-16 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <GitBranch className="w-64 h-64" />
          </div>
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">Otomatisasi dengan Node Editor</h2>
            <p className="text-gray-500 text-lg">Rangkai prompt, generasi gambar, upscaling, dan post-processing dalam satu alur kerja yang dapat diulang (reusable workflow). Bagikan dengan tim Anda secara gratis.</p>
            
            {/* Fake Node Layout */}
            <div className="py-12 flex flex-col md:flex-row items-center justify-center gap-4">
              <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm text-sm font-semibold flex items-center gap-2">
                <Code className="w-4 h-4 text-gray-400" /> Input Text
              </div>
              <div className="hidden md:block w-8 border-t-2 border-dashed border-gray-300"></div>
              <div className="md:hidden h-8 border-l-2 border-dashed border-gray-300"></div>
              <div className="bg-[#2563EB] text-white border border-[#2563EB] p-4 rounded-xl shadow-md text-sm font-semibold flex items-center gap-2 relative">
                <Wand2 className="w-4 h-4" /> AI Generator
                <div className="absolute -top-3 -right-3 bg-emerald-500 text-xs px-2 py-0.5 rounded-full border-2 border-white text-white">Free</div>
              </div>
              <div className="hidden md:block w-8 border-t-2 border-dashed border-gray-300"></div>
              <div className="md:hidden h-8 border-l-2 border-dashed border-gray-300"></div>
              <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm text-sm font-semibold flex items-center gap-2">
                <Download className="w-4 h-4 text-gray-400" /> Export 4K
              </div>
            </div>

            <button className="bg-gray-900 text-white px-8 py-3.5 rounded-[20px] font-semibold hover:bg-gray-800 transition-colors">
              Build Your First Workflow
            </button>
          </div>
        </div>
      </section>

      {/* 7. MARKETPLACE CAROUSEL */}
      <section id="marketplace" className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">Template Marketplace</h2>
              <p className="text-gray-500">Mulai dari karya kreator top, gunakan tanpa batas.</p>
            </div>
            <button className="text-[#2563EB] font-semibold hover:underline hidden sm:block">View All Templates</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((tpl) => (
              <div key={tpl.id} className="bg-white rounded-[20px] overflow-hidden border border-gray-100 shadow-sm group cursor-pointer hover:shadow-xl transition-all">
                <div className={`h-40 w-full ${tpl.img} relative flex items-center justify-center`}>
                  {/* Abstract placeholder for image */}
                  <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')]"></div>
                  <Layers className="w-12 h-12 text-white/50 group-hover:scale-110 transition-transform" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded border border-gray-200 text-gray-800">
                    Free
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-1 truncate">{tpl.name}</h3>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{tpl.creator}</span>
                    <span className="flex items-center gap-1"><Download className="w-3 h-3" /> {tpl.downloads}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY FREE FOREVER? */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Mengapa Gratis Selamanya?</h2>
          <p className="text-gray-600">Kami percaya AI harus dapat diakses oleh semua orang. Berkat dukungan komunitas, sponsor, dan ekosistem open-source, kami mendobrak batasan paywall.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-purple-50 p-6 rounded-[20px] text-center border border-purple-100">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-purple-600 font-bold text-xl">1</div>
            <h3 className="font-bold mb-2">Tanpa Langganan</h3>
            <p className="text-sm text-gray-600">Lupakan tagihan bulanan. Tidak ada tier Pro, Premium, atau Enterprise.</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-[20px] text-center border border-blue-100">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-blue-600 font-bold text-xl">2</div>
            <h3 className="font-bold mb-2">Tanpa Sistem Kredit</h3>
            <p className="text-sm text-gray-600">Eksplorasi kreativitas Anda tanpa takut kehabisan token atau kredit generasi.</p>
          </div>
          <div className="bg-emerald-50 p-6 rounded-[20px] text-center border border-emerald-100">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-emerald-600 font-bold text-xl">3</div>
            <h3 className="font-bold mb-2">Tanpa Biaya Tersembunyi</h3>
            <p className="text-sm text-gray-600">Apa yang Anda lihat adalah apa yang Anda dapatkan. Transparansi 100%.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-[20px] text-center border border-gray-200">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-gray-700 font-bold text-xl">4</div>
            <h3 className="font-bold mb-2">Akses Tanpa Batas</h3>
            <p className="text-sm text-gray-600">Gunakan semua fitur premium, termasuk motion control dan API, sesuka hati.</p>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16">Dibuat untuk Kreator</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-[20px] bg-gray-50 border border-gray-100">
              <div className="flex text-yellow-400 mb-4">{'★★★★★'}</div>
              <p className="text-gray-700 mb-6 italic">"Akhirnya ada platform yang memungkinkan saya bereksperimen dengan AI video tanpa harus menghitung sisa kredit setiap saat. Motion control-nya luar biasa!"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                <div>
                  <div className="font-bold text-sm">Budi Santoso</div>
                  <div className="text-xs text-gray-500">Digital Agency Owner</div>
                </div>
              </div>
            </div>
            <div className="p-8 rounded-[20px] bg-gray-50 border border-gray-100 md:-translate-y-4 shadow-lg shadow-gray-200/50">
              <div className="flex text-yellow-400 mb-4">{'★★★★★'}</div>
              <p className="text-gray-700 mb-6 italic">"Sebagai freelancer UMKM, biaya bulanan tools AI sangat memberatkan. OmniFree menyelamatkan bisnis saya dengan akses workflow gratis sepenuhnya."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                <div>
                  <div className="font-bold text-sm">Siti Rahma</div>
                  <div className="text-xs text-gray-500">Content Creator</div>
                </div>
              </div>
            </div>
            <div className="p-8 rounded-[20px] bg-gray-50 border border-gray-100">
              <div className="flex text-yellow-400 mb-4">{'★★★★★'}</div>
              <p className="text-gray-700 mb-6 italic">"Kualitas export tanpa watermark untuk penggunaan komersial secara gratis? Ini adalah game changer untuk industri kreatif."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                <div>
                  <div className="font-bold text-sm">Alex Wijaya</div>
                  <div className="text-xs text-gray-500">Filmmaker</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section id="faq" className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Pertanyaan Umum</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-[20px] overflow-hidden transition-all duration-300">
              <button 
                className="w-full px-6 py-5 text-left flex justify-between items-center font-semibold text-gray-900 focus:outline-none"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                {faq.q}
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`} />
              </button>
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12">
        <div className="bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-[32px] p-12 lg:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-purple-500/20">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Create Without Limits</h2>
            <p className="text-xl text-white/80 font-medium">
              Unlimited AI tools, unlimited motion control, unlimited creativity. Bergabunglah dengan ribuan kreator yang sudah beralih.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <button className="bg-white text-[#2563EB] hover:bg-gray-50 px-8 py-4 rounded-[20px] text-lg font-bold transition-transform hover:scale-105 shadow-xl">
                Start Free Now
              </button>
              <button className="bg-black/20 hover:bg-black/30 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-[20px] text-lg font-bold transition-colors">
                Join Community
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FOOTER */}
      <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight text-gray-900">Omni<span className="text-[#7C3AED]">Free</span></span>
              </div>
              <p className="text-gray-500 max-w-xs">
                Platform AI all-in-one yang 100% gratis. Tanpa sistem kredit, tanpa batas penggunaan. Bebaskan kreativitas Anda.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-[#2563EB]">Features</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Motion Control</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Workflows</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Marketplace</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Resources</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-[#7C3AED]">Documentation</a></li>
                <li><a href="#" className="hover:text-[#7C3AED]">Tutorials</a></li>
                <li><a href="#" className="hover:text-[#7C3AED]">Community</a></li>
                <li><a href="#" className="hover:text-[#7C3AED]">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-gray-900">About</a></li>
                <li><a href="#" className="hover:text-gray-900">Contact</a></li>
                <li><a href="#" className="hover:text-gray-900">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-gray-900">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">© 2026 OmniFree AI. All rights reserved.</p>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:text-[#2563EB] cursor-pointer transition-colors"><Code className="w-4 h-4"/></div>
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:text-[#2563EB] cursor-pointer transition-colors"><Bot className="w-4 h-4"/></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

```
