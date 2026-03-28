import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  Database, 
  Layout,
  PenTool, 
  FileText, 
  Zap, 
  Brain, 
  ExternalLink, 
  GraduationCap, 
  History, 
  MessageCircle,
  CheckCircle2,
  Trophy,
  Mail, // 补全导入
  Phone, // 补全导入
  X     // 补全导入
} from 'lucide-react';

// --- Components ---

const StreamingText = ({ text, delay = 50, pause = 2000 }: { text: string; delay?: number; pause?: number }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setDisplayedText('');
        setCurrentIndex(0);
      }, pause);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, delay, pause]);

  return (
    <span className="inline-block min-h-[1.5em]">
      {displayedText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-1 h-6 ml-1 bg-primary align-middle"
      />
    </span>
  );
};

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('intro');

  const navLinks = [
    { name: 'Intro', href: '#intro', id: 'intro' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Venture', href: '#venture', id: 'venture' },
    { name: 'Education', href: '#education', id: 'education' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-black/5">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 h-20">
        <div className="text-xl font-bold tracking-tighter text-primary font-headline uppercase">
          YAXIN.PORTFOLIO
        </div>
        <div className="hidden md:flex items-center gap-10 font-headline text-sm tracking-tight font-medium">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActiveSection(link.id)}
              className={`transition-all pb-1 border-b-2 ${
                activeSection === link.id 
                  ? 'text-primary font-bold border-primary' 
                  : 'text-on-surface-variant hover:text-primary border-transparent'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
        <button 
          onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })}
          className="bg-primary text-white px-8 py-2.5 rounded-full font-headline text-sm font-bold tracking-tight active:scale-95 transition-all duration-300 editorial-shadow"
        >
          Contact Me
        </button>
      </div>
    </nav>
  );
};

const ExperienceCard = ({ 
  period, 
  company, 
  role, 
  points, 
  isCurrent = false 
}: { 
  period: string; 
  company: string; 
  role: string; 
  points: string[]; 
  isCurrent?: boolean 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`group relative p-8 md:p-12 rounded-lg transition-all duration-500 hover:bg-white editorial-shadow overflow-hidden ${isCurrent ? 'bg-surface-container-low' : 'bg-surface-container-low/50'}`}
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full translate-x-12 -translate-y-12 transition-transform group-hover:scale-150"></div>
    <div className="relative flex flex-col md:flex-row gap-8">
      <div className="md:w-1/4">
        {isCurrent && (
          <p className="text-primary font-headline font-extrabold text-xs uppercase tracking-widest mb-1">Present</p>
        )}
        <p className="text-on-surface-variant text-sm font-label">{period}</p>
      </div>
      <div className="md:w-3/4 space-y-6">
        <div className="space-y-2">
          <h3 className="text-3xl font-headline font-bold">{company}</h3>
          <p className="text-xl text-primary font-medium tracking-tight">{role}</p>
        </div>
        <ul className="space-y-4 text-on-surface-variant text-lg leading-relaxed list-none">
          {points.map((point, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-primary mt-1.5 shrink-0">
                {i === 0 ? <Sparkles size={18} /> : <TrendingUp size={18} />}
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </motion.div>
);

const SkillBadge = ({ name, icon: Icon }: { name: string; icon?: any }) => (
  <span className="px-6 py-2.5 rounded-full bg-surface-container-highest text-on-surface font-label text-sm font-semibold hover:bg-primary hover:text-white transition-all cursor-default flex items-center gap-2">
    {Icon && <Icon size={16} />}
    {name}
  </span>
);

const MobileMockup = ({ imageSrc }: { imageSrc: string }) => (
  <div className="flex-shrink-0 w-64 aspect-[9/19.5] bg-zinc-900 rounded-[2.8rem] border-[10px] border-zinc-900 shadow-2xl overflow-hidden snap-center relative">
    <img 
      src={imageSrc} 
      className="w-full h-full object-cover" 
      referrerPolicy="no-referrer"
      alt="App Screenshot"
    />
    {/* Status Bar Notch Simulation */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-900 rounded-b-2xl z-10"></div>
  </div>
);

export default function App() {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="bg-white font-body text-on-surface antialiased">
      <Navbar />

      <main className="pt-32 pb-24 space-y-32 max-w-7xl mx-auto px-8">
        {/* Hero Section */}
        <section id="intro" className="flex flex-col md:flex-row items-center gap-16 min-h-[60vh]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-5/12 relative group"
          >
            <div className="absolute -inset-4 bg-secondary-fixed opacity-40 rounded-lg blur-2xl group-hover:opacity-60 transition-opacity"></div>
            <img 
              alt="Professional Profile" 
              className="relative w-full aspect-[4/5] object-cover rounded-lg editorial-shadow"
              src="/person.jpg" 
            />
          </motion.div>
          <div className="w-full md:w-7/12 space-y-8">
            <div className="space-y-4">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-block py-1 px-4 rounded-full bg-secondary-fixed text-primary font-headline text-xs font-extrabold uppercase tracking-widest"
              >
                AI PM · Beijing & Shanghai
              </motion.span>
              <h1 className="text-6xl md:text-8xl font-headline font-extrabold tracking-tighter text-on-surface leading-[0.9]">
                Hi, I'm Yaxin.
              </h1>
            </div>
            <div className="text-xl md:text-2xl text-on-surface-variant max-w-xl leading-relaxed font-medium">
              <StreamingText text="I build things that matter." delay={100} />
            </div>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 group text-on-surface font-headline font-bold text-lg">
                View Portfolio
                <ArrowRight className="transition-transform group-hover:translate-x-1 text-primary" />
              </button>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-outline-variant/20 pb-8">
            <h2 className="text-4xl font-headline font-extrabold tracking-tight">Work Experience</h2>
            <span className="text-on-surface-variant font-label text-sm uppercase tracking-widest font-semibold">04 Strategic Roles</span>
          </div>
          
          <div className="grid grid-cols-1 gap-12">
            <ExperienceCard 
              isCurrent
              period="2026.01 - Now"
              company="小红书"
              role="AI 产品经理"
              points={[
                "负责体育类创新产品的规划与设计，参与 AI 板块功能设计，主导跑步训练计划 Agent 策略迭代",
                "将单纯的对话式 Chatbot 升级为具备任务规划、工具调用、状态管理和版本控制能力的训练计划 Agent，以应对用户在训练过程中复杂的、动态的个性化需求"
              ]}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  period: "2025.05 - 2025.09",
                  company: "腾讯",
                  role: "商业化产品经理",
                  desc: "负责腾讯游戏内道具/皮肤等权益产品，与运营商等合作达成商业化目标，拓展权益产品的商业化模式"
                },
                {
                  period: "2024.10 - 2025.02",
                  company: "爱奇艺",
                  role: "商业化产品经理",
                  desc: "负责会员业务，以扩大会员规模和提升收入为核心目标，通过优化产品策略和机制，提升平台的变现效率"
                },
                {
                  period: "2024.06 - 2024.10",
                  company: "小红书",
                  role: "用户研究",
                  desc: "围绕业务方向展开内容向研究（垂类消费需求、消费体验对比等）。对内容和圈层人群输出洞察"
                }
              ].map((role, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-surface-container-low p-8 rounded-lg border border-outline-variant/10 hover:border-primary/20 transition-colors"
                >
                  <p className="text-xs font-label text-on-surface-variant uppercase tracking-widest mb-4">{role.period}</p>
                  <h4 className="text-xl font-headline font-bold mb-1">{role.company}</h4>
                  <p className="text-primary font-medium text-sm mb-4">{role.role}</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{role.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-outline-variant/20 pb-8">
            <h2 className="text-4xl font-headline font-extrabold tracking-tight">Technical Arsenal</h2>
            <span className="text-on-surface-variant font-label text-sm uppercase tracking-widest font-semibold">Specialized Capabilities</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-10">
              <div className="space-y-6">
                <h4 className="font-headline font-bold text-lg uppercase tracking-wider text-on-surface-variant">Core Tech & Data</h4>
                <div className="flex flex-wrap gap-3">
                  <SkillBadge name="Python" />
                  <SkillBadge name="SQL" icon={Database} />
                  <SkillBadge name="Excel" icon={TrendingUp} />
                </div>
              </div>
              <div className="space-y-6">
                <h4 className="font-headline font-bold text-lg uppercase tracking-wider text-on-surface-variant">Product & Design</h4>
                <div className="flex flex-wrap gap-3">
                  <SkillBadge name="Figma" icon={Layout} />
                  <SkillBadge name="Axure" icon={PenTool} />
                  <SkillBadge name="Sequence Diagram" icon={FileText} />
                </div>
              </div>
            </div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-surface-container p-12 rounded-lg space-y-8 editorial-shadow"
            >
              <h4 className="font-headline font-bold text-lg uppercase tracking-wider text-primary">AI Specialization</h4>
              <div className="flex flex-wrap gap-3">
                <span className="px-6 py-3 rounded-full bg-white text-on-surface border border-primary/10 font-headline font-bold text-sm hover:scale-105 transition-all cursor-default flex items-center gap-2">
                  <Zap className="text-primary" size={16} />
                  Harness Engineering
                </span>
                <span className="px-6 py-3 rounded-full bg-white text-on-surface border border-primary/10 font-headline font-bold text-sm hover:scale-105 transition-all cursor-default flex items-center gap-2">
                  <Brain className="text-primary" size={16} />
                  Skills
                </span>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed italic">
                "Focusing on the intersection of large language models and human-centric product design to create seamless user journeys."
              </p>
            </motion.div>
          </div>
        </section>

        {/* Venture Section */}
        <section id="venture" className="space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-outline-variant/20 pb-8">
            <h2 className="text-4xl font-headline font-extrabold tracking-tight">Entrepreneurial Venture</h2>
            <span className="text-on-surface-variant font-label text-sm uppercase tracking-widest font-semibold">Innovation in Sports</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                    <Trophy size={24} />
                  </div>
                  <h3 className="text-3xl font-headline font-extrabold tracking-tight">有场 UChance</h3>
                </div>
                <p className="text-on-surface-variant leading-relaxed">
                  作为热衷网球的互联网产品经理，因为自己总被“约球难、组局难”绊住脚，下决心要做点事情：花了半年琢磨“到底想要什么样的约球工具”，又用5个月一点点打磨细节，最终和朋友一起做出了“有场 UChance”
                </p>
              </div>
              <div className="space-y-4 text-sm text-on-surface-variant leading-relaxed">
                <p className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> 小红书 我是有场CiCi 获赞3.8k+，单篇笔记曝光2万+</p>
                <p className="flex items-center gap-2"><CheckCircle2 size={16} className="text-primary" /> 小程序新用户注册数累计500+，日均球局发起量10+，球局履约率90%+</p>
              </div>
              <div className="pt-4">
              <a 
                  href="https://xhslink.com/m/3JapQbZdnY3" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex bg-primary/5 hover:bg-primary/10 text-primary px-6 py-2 rounded-full font-bold text-sm transition-all items-center gap-2"
                >
                  Project Details <ExternalLink size={14} />
                </a>
              </div>
            </div>
            <div className="lg:col-span-8 overflow-hidden">
              <div className="flex gap-8 overflow-x-auto no-scrollbar pb-8 snap-x">
                <MobileMockup imageSrc="/wq1.PNG" />
                <MobileMockup imageSrc="/wq2.PNG" />
                <MobileMockup imageSrc="/wq3.PNG" />
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-outline-variant/20 pb-8">
            <h2 className="text-4xl font-headline font-extrabold tracking-tight">Education</h2>
            <span className="text-on-surface-variant font-label text-sm uppercase tracking-widest font-semibold">Academic Foundation</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-10 rounded-lg bg-surface-container-low border-l-4 border-primary"
            >
              <div className="flex items-center gap-2 text-primary font-headline font-extrabold text-xs uppercase tracking-[0.2em] mb-4">
                <GraduationCap size={16} />
                Master's Degree
              </div>
              <h3 className="text-2xl font-headline font-bold mb-1">University of Hong Kong</h3>
              <p className="text-on-surface-variant font-medium">Business Analytics • 2025 - 2026</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-10 rounded-lg bg-surface-container-low"
            >
              <div className="flex items-center gap-2 text-on-surface-variant font-headline font-extrabold text-xs uppercase tracking-[0.2em] mb-4">
                <History size={16} />
                Bachelor's Degree
              </div>
              <h3 className="text-2xl font-headline font-bold mb-1">Tsinghua University</h3>
              <p className="text-on-surface-variant font-medium">Sociology • 2021 - 2025</p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 bg-white border-t border-black/5">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-8 gap-8">
          <div className="font-headline text-xs tracking-widest text-on-surface-variant font-bold">
            📧 azenzheng@gmail.com
          </div>
          <div className="flex gap-12">
            <a className="font-headline text-xs tracking-widest text-on-surface-variant hover:text-primary transition-colors font-bold" href="#">linkedin</a>
            <a className="font-headline text-xs tracking-widest text-on-surface-variant hover:text-primary transition-colors font-bold" href="#">wechat</a>
          </div>
        </div>
      </footer>

      {/* Contact Popup (iOS Glassmorphism Style) */}
      <AnimatePresence>
        {showContact && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContact(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            />
            
            {/* Popup Card */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-white/70 backdrop-blur-2xl border border-white/40 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden"
            >
              <div className="relative space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-headline font-extrabold tracking-tight">Contact Me</h3>
                  <button 
                    onClick={() => setShowContact(false)}
                    className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-4">
                  <a 
                    href="mailto:azenzheng@gmail.com" 
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 hover:bg-white/80 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-headline font-bold uppercase tracking-widest text-on-surface-variant">Email</p>
                      <p className="font-medium">azenzheng@gmail.com</p>
                    </div>
                  </a>

                  <a 
                    href="tel:+8618811408888" 
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 hover:bg-white/80 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-headline font-bold uppercase tracking-widest text-on-surface-variant">Phone</p>
                      <p className="font-medium">+86 188-1140-0000</p>
                    </div>
                  </a>
                </div>

                <p className="text-center text-xs text-on-surface-variant font-medium opacity-60">
                  Available for new opportunities and collaborations.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Contact FAB */}
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <button 
          onClick={() => setShowContact(true)}
          className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center editorial-shadow hover:scale-110 active:scale-90 transition-all"
        >
          <MessageCircle size={32} />
        </button>
      </motion.div>
    </div>
  );
}
