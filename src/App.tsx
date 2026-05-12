/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  Code,
  Palette,
  Terminal,
  ArrowUpRight,
  Globe,
  Grid
} from "lucide-react";
import { useState, useEffect } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "高端腕表质感重建",
    category: "Product Structure & Reconstruction",
    images: [
      "/src/assets/images/regenerated_image_1778528448197.jpg",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["Refinement", "Lighting"]
  },
  {
    id: 2,
    title: "珠宝首饰商业精修",
    category: "Digital Retouching & Sculpting",
    images: [
      "/src/assets/images/regenerated_image_1778616182015.png",
      "https://images.unsplash.com/photo-1535639818669-c059d2f038e6?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["Jewelry", "Texture"]
  },
  {
    id: 3,
    title: "3C数码新品视觉",
    category: "High-End Electronic Retouching",
    images: [
      "/src/assets/images/regenerated_image_1778616188493.jpg",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["3C", "Contrast"]
  },
  {
    id: 4,
    title: "AIGC 商业创意方案",
    category: "AI Enhanced Visuals",
    images: [
      "/src/assets/images/regenerated_image_1778616184323.jpg",
      "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop"
    ],
    tags: ["AIGC", "Art Detail"]
  }
];

function ProjectCard({ project, activeProject, setActiveProject }: { 
  project: typeof PROJECTS[0], 
  activeProject: number | null, 
  setActiveProject: (id: number | null) => void 
}) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setActiveProject(project.id)}
      onMouseLeave={() => setActiveProject(null)}
      className="relative group cursor-pointer"
    >
      {/* Image Frame */}
      <div className="relative aspect-[16/10] bg-[#111114] overflow-hidden border border-[#27272A] group-hover:border-[#38BDF8]/50 transition-colors duration-500">
        {/* Background Grid Accent */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ 
          backgroundImage: 'radial-gradient(#38BDF8 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>
        
        {/* Main Image Carousel */}
        <AnimatePresence mode="wait">
          <motion.img 
            key={currentImgIndex}
            src={project.images[currentImgIndex]}
            alt={project.title}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent opacity-60"></div>
        
        {/* ID Tag */}
        <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 border border-white/10 text-[10px] font-mono text-[#38BDF8] z-10">
          REF_0{project.id} // IMG_0{currentImgIndex + 1}
        </div>

        {/* Navigation Arrows */}
        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={prevImg}
            className="w-10 h-10 bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-[#38BDF8] hover:bg-[#38BDF8] hover:text-black transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextImg}
            className="w-10 h-10 bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-[#38BDF8] hover:bg-[#38BDF8] hover:text-black transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Indicator Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-30">
          {project.images.map((_, idx) => (
            <div 
              key={idx}
              className={`w-1.5 h-1.5 transition-all duration-300 ${idx === currentImgIndex ? 'bg-[#38BDF8] w-4' : 'bg-white/20'}`}
            />
          ))}
        </div>
      </div>

      {/* Text Info */}
      <div className="mt-6 flex justify-between items-end">
        <div className="space-y-1">
          <h3 className="text-xl font-black group-hover:text-[#38BDF8] transition-colors flex items-center gap-3">
            {project.title}
          </h3>
          <p className="text-[10px] text-[#52525B] font-mono tracking-widest uppercase">{project.category}</p>
        </div>
        <div className="flex gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="text-[9px] border border-[#27272A] px-2 py-0.5 text-[#A1A1AA] font-mono">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F5] flex flex-col font-sans overflow-x-hidden selection:bg-[#38BDF8] selection:text-black">
      {/* Outer Border Frame */}
      <div className="fixed inset-0 border-[12px] border-[#18181B] pointer-events-none z-50 hidden xl:block"></div>
      
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0" style={{ 
        backgroundImage: 'linear-gradient(#F4F4F5 1px, transparent 1px), linear-gradient(90deg, #F4F4F5 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      {/* Navigation */}
      <nav className="h-20 flex items-center justify-between px-6 md:px-12 border-b border-[#27272A] sticky top-0 bg-[#0A0A0C]/90 backdrop-blur-xl z-40">
        <div className="flex items-center gap-4">
          <motion.div 
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-10 h-10 bg-[#38BDF8] rounded-none flex items-center justify-center font-bold text-black text-xl shadow-[4px_4px_0px_0px_#1E40AF]"
          >
            WB
          </motion.div>
          <div className="flex flex-col">
            <span className="text-sm uppercase tracking-[0.4em] font-black leading-none">COMMERCIAL VISUAL</span>
            <span className="text-[10px] text-[#38BDF8] font-mono mt-1 opacity-70">// WANG BO PORTFOLIO</span>
          </div>
        </div>
        
        <div className="hidden md:flex gap-12 text-[11px] uppercase tracking-[0.2em] font-bold text-[#A1A1AA]">
          <a href="#" className="text-[#38BDF8] border-b-2 border-[#38BDF8] pb-1">主页 / HOME</a>
          <a href="#work" className="hover:text-white transition-all transform hover:-translate-y-0.5">作品 / WORK</a>
          <a href="#about" className="hover:text-white transition-all transform hover:-translate-y-0.5">关于 / ABOUT</a>
          <a href="#services" className="hover:text-white transition-all transform hover:-translate-y-0.5">服务 / SERVICES</a>
        </div>

        <button className="md:hidden text-[#38BDF8]">
          <Grid className="w-6 h-6" />
        </button>
      </nav>

      <main className="flex-1 flex flex-col md:flex-row relative z-10">
        {/* Hero Section - Left Pane */}
        <section className="w-full md:w-[55%] p-8 md:p-12 lg:p-24 flex flex-col justify-center border-r border-[#27272A] relative overflow-hidden bg-gradient-to-br from-[#0A0A0C] to-[#0F172A]">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#38BDF8]"></span>
                <span className="text-[#38BDF8] text-xs font-mono tracking-widest uppercase">
                  High-End Product Retouching for Modern Brands
                </span>
              </div>
              
              <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85]">
                王博<br/>
                <span className="text-[#3F3F46]">WANG BO</span>
              </h1>
              
              <p className="text-[#38BDF8] text-sm font-bold tracking-tight uppercase max-w-xs leading-tight">
                Commercial Product Visual Designer <br/>
                Retouching Specialist & AIGC Creative Designer
              </p>
              
              <div className="flex items-center gap-4 text-xs font-mono text-[#52525B]">
                <span className="px-2 py-1 border border-[#27272A]">PHOTOSHOP</span>
                <span className="px-2 py-1 border border-[#27272A]">ILLUSTRATOR</span>
                <span className="px-2 py-1 border border-[#27272A]">AIGC</span>
              </div>
            </div>
            
            <p className="text-xl text-[#D4D4D8] max-w-lg leading-relaxed mb-12 font-medium">
              10 年商业视觉设计经验，专注高端产品精修与现代电商视觉，以 AIGC 创意流程提升品牌表达与视觉效率。
            </p>

            <div className="flex flex-wrap gap-6">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-10 py-5 bg-[#38BDF8] text-black font-black uppercase text-xs tracking-widest overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  开始探索 / EXPLORE <ArrowUpRight className="w-4 h-4" />
                </span>
                <motion.div 
                  className="absolute inset-0 bg-white"
                  initial={{ y: "100%" }}
                  whileHover={{ y: 0 }}
                />
              </motion.button>
              
              <motion.button 
                whileHover={{ backgroundColor: "rgba(56, 189, 248, 0.1)" }}
                className="px-10 py-5 border-2 border-[#38BDF8] text-[#38BDF8] font-black uppercase text-xs tracking-widest flex items-center gap-2"
              >
                作品 / WORKS
              </motion.button>
            </div>
          </motion.div>

          {/* Decorative numbers */}
          <div className="absolute bottom-8 left-12 text-[120px] font-black text-[#18181B] pointer-events-none select-none -z-10">
            01
          </div>
        </section>

        {/* Hero Graphic - Right Pane */}
        <section className="w-full md:w-[45%] bg-[#0A0A0C] relative flex items-center justify-center p-12 overflow-hidden">
          <div className="absolute inset-0 bg-[#0F172A]/50"></div>
          
          <motion.div 
            initial={{ rotate: 10, scale: 0.9, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="z-10 w-full max-w-[440px] aspect-square relative flex items-center justify-center"
          >
            {/* Geometric visual */}
            <div className="relative w-full h-full border border-[#38BDF8]/20 flex items-center justify-center">
              {/* Outer rotating ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border border-dashed border-[#38BDF8]/40 rounded-full"
              />
              
              {/* Pulsing Core */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-48 h-48 bg-[#38BDF8] blur-[80px] absolute opacity-40 rounded-full"
              />

              {/* Central Geometric Element */}
              <div className="w-[80%] h-[80%] border-2 border-[#38BDF8] relative flex items-center justify-center overflow-hidden">
                <motion.div 
                  initial={{ height: "0%" }}
                  animate={{ height: "100%" }}
                  transition={{ duration: 2, delay: 0.5 }}
                  className="absolute inset-0 bg-gradient-to-b from-[#38BDF8]/20 to-transparent"
                />
                
                <div className="text-center z-20">
                  <Globe className="w-16 h-16 text-[#38BDF8] mx-auto mb-4 animate-pulse" />
                  <div className="font-mono text-[#38BDF8] text-[10px] tracking-[0.5em] uppercase">Global Interface</div>
                </div>

                {/* Corner Accents */}
                <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#38BDF8]"></span>
                <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#38BDF8]"></span>
                <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#38BDF8]"></span>
                <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#38BDF8]"></span>
              </div>

              {/* Floating Data Labels */}
              <div className="absolute top-8 right-8 text-right font-mono text-[9px] text-[#A1A1AA] space-y-1">
                <div className="text-[#38BDF8]">LAT: 31.2304</div>
                <div>LONG: 121.4737</div>
                <div>ALT: 4.0M</div>
              </div>
              
              <div className="absolute bottom-8 left-8 text-left font-mono text-[9px] text-[#A1A1AA] space-y-1">
                <div className="text-[#38BDF8]">STATUS: OPTIMAL</div>
                <div>ENCRYPTION: AES-256</div>
                <div>BANDWIDTH: 1.2GB/S</div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* About Section */}
      <section id="about" className="bg-[#0A0A0C] border-t border-[#27272A] p-8 md:p-24 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <span className="text-[#38BDF8] font-mono text-[10px] tracking-[0.4em] uppercase block">// BIOGRAPHY</span>
              <h2 className="text-5xl font-black tracking-tighter">关于我 / ABOUT ME</h2>
            </div>
            
            <div className="space-y-6 text-[#A1A1AA] text-lg leading-relaxed max-w-2xl">
              <p className="text-white font-medium border-l-4 border-[#38BDF8] pl-6 py-2">
                10 年电商与品牌视觉设计经验，专注高端产品精修与现代商业图像表达。
              </p>
              <p>
                长期服务于珠宝首饰、腕表、3C 产品与电商品牌领域，擅长通过精细化后期处理与现代商业视觉语言，提升产品的高级感、可信度与品牌价值。
              </p>
              <p>
                我专注的不仅是“修图”，更是产品视觉的整体表达。从产品结构修复、材质重建、光影塑造，到电商详情页与品牌视觉设计，我始终以广告级标准处理每一张画面。
              </p>
              <p>
                近年来，我将 AIGC 创意流程融入商业视觉工作流，通过 AI 辅助创作与视觉优化，在保证专业度的同时，大幅提升视觉效率与创意深度。
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[#27272A]">
              <div>
                <span className="block text-3xl font-black text-[#38BDF8]">10+ Years</span>
                <span className="text-[10px] uppercase tracking-widest text-[#52525B]">Professional Experience</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-[#38BDF8]">500+ Projects</span>
                <span className="text-[10px] uppercase tracking-widest text-[#52525B]">Completed Visuals</span>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/3 bg-[#18181B] border border-[#27272A] p-8 relative">
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-[#38BDF8]"></div>
            <div className="space-y-8">
              <div>
                <h4 className="text-xs font-mono text-[#38BDF8] mb-4">// CORE PHILOSOPHY</h4>
                <p className="text-2xl font-black tracking-tight leading-tight">
                  克制、精准、<br/>现代化的视觉表达
                </p>
              </div>
              <ul className="space-y-4">
                {[
                  "高端珠宝首饰精修",
                  "名贵腕表商业修图",
                  "3C 数码产品质感重建",
                  "AIGC 商业视觉工作流",
                  "电商全链路视觉系统"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#D4D4D8]">
                    <ChevronRight className="w-4 h-4 text-[#38BDF8]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-t border-[#27272A] bg-[#111114]">
        <div className="grid grid-cols-1 md:grid-cols-4">
          {[
            { 
              icon: <Palette className="w-8 h-8" />, 
              title: "商业级产品精修", 
              en: "PRODUCT RETOUCHING", 
              desc: "珠宝、腕表、3C 产品结构修复，材质重建与光影优化，去瑕疵与高级质感重建。"
            },
            { 
              icon: <Globe className="w-8 h-8" />, 
              title: "电商视觉设计", 
              en: "E-COMMERCE DESIGN", 
              desc: "商品主图、详情页与活动 Banner 视觉设计，建立具有品牌气质与高转化能力的视觉体系。"
            },
            { 
              icon: <Terminal className="w-8 h-8" />, 
              title: "AIGC 创意设计", 
              en: "AIGC CREATIVE", 
              desc: "AI 辅助视觉创作，概念快速生成与视觉提效。将 AI 技术深度融入商业视觉流。"
            },
            { 
              icon: <ArrowUpRight className="w-8 h-8" />, 
              title: "商业后期优化", 
              en: "POST PRODUCTION", 
              desc: "广告级后期修图，品牌视觉统一优化与升级，塑造品牌专属的高级感与信赖感。"
            }
          ].map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ backgroundColor: "rgba(56, 189, 248, 0.03)" }}
              className={`p-12 border-b md:border-b-0 ${i !== 3 ? 'md:border-r border-[#27272A]' : ''} group`}
            >
              <div className="text-[#38BDF8] mb-8 transform group-hover:scale-110 transition-transform origin-left">
                {service.icon}
              </div>
              <span className="text-[10px] text-[#52525B] font-mono tracking-widest block mb-2">{service.en}</span>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-[#A1A1AA] text-xs leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Grid Section */}
      <section id="work" className="border-t border-[#27272A] p-8 md:p-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-4">作品展示 .</h2>
            <div className="flex gap-4">
              <span className="px-3 py-1 bg-[#18181B] text-[#38BDF8] text-[10px] font-bold tracking-widest uppercase">Visual</span>
              <span className="px-3 py-1 bg-[#18181B] text-[#38BDF8] text-[10px] font-bold tracking-widest uppercase">Motion</span>
              <span className="px-3 py-1 bg-[#18181B] text-[#38BDF8] text-[10px] font-bold tracking-widest uppercase">UX</span>
            </div>
          </div>
          <div className="text-[#71717A] text-sm font-mono max-w-sm text-right leading-relaxed hidden md:block">
            // FILTER BY_CATEGORY: [ALL_PROJECTS] <br/>
            // SORTED BY: [LATEST_RELEASE]
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {PROJECTS.map((project) => (
            <ProjectCard 
              key={project.id}
              project={project}
              activeProject={activeProject}
              setActiveProject={setActiveProject}
            />
          ))}
        </div>
      </section>

      {/* Footer / Contact Section */}
      <footer id="contact" className="border-t-4 border-[#38BDF8] flex flex-col md:flex-row items-stretch overflow-hidden">
        <div className="flex-1 p-8 md:p-16 flex flex-col justify-between min-h-[300px]">
          <div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-tight">
              构建独特的 <br/><span className="text-[#38BDF8]">商 业 视 觉</span> 气质
            </h2>
            <div className="flex gap-6">
              <motion.a 
                whileHover={{ scale: 1.1, color: "#38BDF8" }} 
                href="#" className="text-[#A1A1AA] transition-colors"
                title="Portfolio"
              >
                <Grid className="w-6 h-6" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, color: "#38BDF8" }} 
                href="#" className="text-[#A1A1AA] transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1, color: "#38BDF8" }} 
                href="#" className="text-[#A1A1AA] transition-colors"
                title="Email"
              >
                <Mail className="w-6 h-6" />
              </motion.a>
            </div>
          </div>
          <p className="text-[10px] text-[#3F3F46] font-mono tracking-[0.2em] uppercase">
            © 2026 WANG BO COMMERCIAL VISUAL DESIGN. ALL RIGHTS RESERVED.
          </p>
        </div>

        <motion.a 
          href="mailto:contact@wangbo.design"
          whileHover={{ x: 10 }}
          className="w-full md:w-[400px] bg-[#38BDF8] p-8 md:p-16 flex flex-col justify-between items-end text-black group relative"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Mail className="w-32 h-32" />
          </div>
          <span className="text-[10px] uppercase font-black tracking-[0.4em] mb-12 relative z-10 leading-none">
            START COLLABORATION
          </span>
          <div className="text-right flex flex-col items-end relative z-10">
            <div className="text-2xl md:text-3xl font-black tracking-tighter mb-2 group-hover:translate-x-[-10px] transition-transform">
              WANG-BO.DESIGN
            </div>
            <div className="h-1 w-12 bg-black group-hover:w-full transition-all duration-500"></div>
          </div>
        </motion.a>
      </footer>
    </div>
  );
}
