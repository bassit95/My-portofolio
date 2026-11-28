import { Code2, Palette, Zap, Users, Quote } from "lucide-react"; // Ajout de Quote
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/context/LanguageContext";
import { aboutData } from "@/data/content";

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useScrollAnimation();
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

export default function About() {
  const { ref, visible } = useScrollAnimation();
  const { language } = useLanguage();

  const t = aboutData[language];
  const icons = [Code2, Palette, Zap, Users];

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="about" className="py-28 px-6 bg-coffee-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24">
        
        {/* ─── LEFT COLUMN ─── */}
        <div className="space-y-10">
          {/* ... (Ton code existant pour la colonne de gauche) ... */}
          {/* (Titre, Qui suis-je, Parcours) */}
          <div className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight mb-3">{t.title}</h2>
            <div className="w-12 h-0.5 bg-gray-900" />
          </div>

          <AnimatedSection>
            <div className="border border-gray-900 p-8 shadow-sm hover:-translate-y-1 transition-transform duration-300">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-5">{t.whoTitle}</h3>
              <div className="space-y-3 text-gray-700 text-[0.95rem] leading-[1.75]">
                <p>{t.whoText1}</p>
                <p>{t.whoText2}</p>
                <p>{t.whoText3}</p>
                <p>{t.whoText4}</p>
               
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="border border-gray-900 p-8 shadow-sm hover:-translate-y-1 transition-transform duration-300">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-7">{t.journeyTitle}</h3>
              <div className="relative pl-5 space-y-7">
                <div className="absolute left-0 top-2 bottom-2 w-px bg-gray-200" />
                {t.timelineItems.map((item, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[1.35rem] top-1.5 w-2.5 h-2.5 border-2 border-gray-900 bg-white" style={i === 0 ? { backgroundColor: "#ae9775", borderColor: "#ae9775" } : {}} />
                    <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#ae9775" }}>{item.period}</span>
                    <p className="text-sm font-bold text-gray-900 mt-0.5 mb-2">{item.role}</p>
                    <ul className="space-y-1">
                      {item.details.map((d, j) => <li key={j} className="text-sm text-gray-600 leading-relaxed">{d}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* ─── RIGHT COLUMN ─── */}
        <div className="space-y-8">
          <AnimatedSection>
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-3">{t.valuesTitle}</h2>
              <div className="w-8 h-0.5 bg-gray-900" />
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.valueCards.map((card, i) => {
              const Icon = icons[i];
              return (
                <AnimatedSection key={card.title}>
                  <div className="group border border-gray-900 bg-white p-7 shadow-sm hover:-translate-y-2 hover:shadow-md transition-all duration-300 h-full" style={{ transitionDelay: `${i * 80}ms` }}>
                    <div className="w-10 h-10 flex items-center justify-center mb-5 transition-colors duration-300" style={{ backgroundColor: "#4F7DF315" }}>
                      <Icon size={22} style={{ color: "#4F7DF3" }} className="group-hover:scale-110 transition-transform" />
                    </div>
                    <h4 className="text-base font-bold text-gray-900 mb-2">{card.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{card.text}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* NOUVELLE SECTION : MON NINDO */}
          {/* <AnimatedSection>
            <div className="mt-6 border-l-4 border-[#ae9775] bg-white p-8 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden">
              <Quote className="absolute -top-4 -right-4 w-24 h-24 text-[#ae9775]/10" />
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ae9775] mb-4 flex items-center gap-2">
                <Quote size={14} /> {t.nindoTitle}
              </h3>
              <p className="text-gray-800 italic font-medium leading-relaxed text-lg relative z-10">
                {t.nindoText}
              </p>
            </div>
          </AnimatedSection> */}

        </div>
      </div>
    </section>
  );
}