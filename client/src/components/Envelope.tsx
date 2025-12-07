import { useState, useEffect } from "react";
import { Heart } from "lucide-react";

interface EnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
  poemTitle: string;
  dayNumber: number;
}

interface FallingHeart {
  id: number;
  left: number;
  delay: number;
}

export function Envelope({ isOpen, onOpen, poemTitle, dayNumber }: EnvelopeProps) {
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [heartId, setHeartId] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const heartIntervals: NodeJS.Timeout[] = [];
      for (let i = 0; i < 12; i++) {
        const timeout = setTimeout(() => {
          const newHeart: FallingHeart = {
            id: heartId + i,
            left: Math.random() * 90 + 5,
            delay: Math.random() * 0.3,
          };
          setHearts((prev) => [...prev, newHeart]);

          setTimeout(() => {
            setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
          }, 3000);
        }, i * 100);
        heartIntervals.push(timeout);
      }

      return () => heartIntervals.forEach(clearTimeout);
    }
  }, [isOpen, heartId]);

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-muted/20">
      {/* Corações caindo */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="fixed animate-heart-fall pointer-events-none"
          style={{
            left: `${heart.left}%`,
            top: "-40px",
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart
            size={24}
            className="fill-primary text-primary"
            style={{
              filter: "drop-shadow(0 2px 4px rgba(201, 124, 110, 0.2))",
            }}
          />
        </div>
      ))}

      {/* Envelope */}
      <div className="relative w-full max-w-xs px-6">
        {isOpen ? (
          <div className="animate-slide-in space-y-8">
            {/* Título do poema */}
            <div className="text-center space-y-4">
              <h2 className="font-display text-4xl text-primary">
                {poemTitle}
              </h2>
              <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
            </div>
          </div>
        ) : (
          <button
            onClick={onOpen}
            className="w-full group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg transition-all duration-300"
          >
            {/* Envelope fechado com SVG minimalista */}
            <div className="relative w-full aspect-square bg-white rounded-xl shadow-2xl overflow-hidden border-2 border-primary/10 transition-transform duration-300 group-hover:scale-105 group-active:scale-95 flex items-center justify-center">
              {/* Envelope SVG minimalista */}
              <svg
                viewBox="0 0 200 200"
                className="w-48 h-48 text-primary/80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                {/* Corpo do envelope */}
                <rect x="30" y="60" width="140" height="100" rx="8" />
                {/* Aba do envelope */}
                <path d="M 30 60 L 100 110 L 170 60" />
                {/* Linha divisória */}
                <line x1="100" y1="110" x2="100" y2="160" strokeDasharray="4" />
              </svg>

              {/* Número do dia no envelope */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="font-display text-5xl text-primary/40">
                  {dayNumber}
                </span>
              </div>

              {/* Overlay de interação */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="font-ui text-sm text-white/90 font-semibold">
                  Clique para abrir
                </p>
              </div>
            </div>

            {/* Sombra interativa */}
            <div className="mt-4 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent rounded-full blur-sm group-hover:via-primary/40 transition-colors" />
          </button>
        )}
      </div>
    </div>
  );
}
