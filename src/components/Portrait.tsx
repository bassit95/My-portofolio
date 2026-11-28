import { useRef, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function Portrait() {
  const { ref, visible } = useScrollAnimation();
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const imgRef = useRef<HTMLDivElement>(null);

  // On gère le texte directement ici selon la langue
  const t = language === "fr" ? {
    title: "Le développeur derrière le code.",
    desc1: "Passionné par le développement web et la cybersécurité, je crée des solutions numériques qui allient performance et élégance.",
    desc2: "Mon double profil — développement Fullstack et culture cybersécurité — me permet de concevoir des applications qui ne sont pas seulement performantes et élégantes, mais aussi robustes face aux menaces modernes.",
    tags: ["Développeur Fullstack", "Cybersécurité", "Étudiant UVCI", "Basé à Abidjan"]
  } : {
    title: "The developer behind the code.",
    desc1: "Passionate about web development and cybersecurity, I create digital solutions that combine performance and elegance.",
    desc2: "My dual profile — Fullstack development and cybersecurity culture — allows me to design applications that are not only high-performing and elegant but also robust against modern threats.",
    tags: ["Fullstack Dev", "Cybersecurity", "UVCI Student", "Based in Abidjan"]
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
    setTilt({ x: dy * -6, y: dx * 6 });
  };

  return (
    <section ref={ref as React.RefObject<HTMLElement>} id="portrait" className={`py-24 px-6 transition-colors duration-500 ${theme === "dark" ? "bg-coffee-900" : "bg-coffee-100"}`}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div ref={imgRef} onMouseMove={handleMouseMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })} className={`relative transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
          <div className="relative w-full max-w-md mx-auto transition-transform duration-300 ease-out" style={{ transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
            <div className="absolute -inset-4 blur-2xl" style={{ backgroundColor: "rgba(174,151,117,0.12)" }} />
            <div className="relative overflow-hidden shadow-2xl border-4" style={{ borderColor: "rgba(174,151,117,0.25)" }}>
              <img src="images/823a1d86-ff03-4a7a-9b09-8212775d950c.jpg" alt="Abdoul Bassit Portrait" className="w-full h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 grid grid-cols-6 gap-1 opacity-30">
              {Array.from({ length: 36 }).map((_, i) => <div key={i} className="w-1.5 h-1.5" style={{ backgroundColor: "#ae9775" }} />)}
            </div>
          </div>
        </div>

        <div className={`space-y-6 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
          <span className="text-sm font-bold uppercase tracking-widest" style={{ color: "#ae9775" }}>Portrait</span>
          <h2 className={`text-3xl md:text-4xl font-black tracking-tight ${theme === "dark" ? "text-coffee-50" : "text-gray-900"}`}>{t.title}</h2>
          <p className={`text-base md:text-lg leading-relaxed ${theme === "dark" ? "text-coffee-200" : "text-gray-700"}`}>{t.desc1}</p>
          <p className={`text-base md:text-lg leading-relaxed ${theme === "dark" ? "text-coffee-200" : "text-gray-700"}`}>{t.desc2}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            {t.tags.map((tag) => (
              <span key={tag} className={`text-xs font-semibold px-4 py-2 border ${theme === "dark" ? "border-coffee-800 text-coffee-200 bg-coffee-950/50" : "border-gray-200 text-gray-700 bg-white"}`}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}