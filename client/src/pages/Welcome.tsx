import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function Welcome() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLocation("/day/1");
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Container do design do mockup */}
        <div className="relative">
          {/* Fundo decorativo com elementos */}
          <div className="absolute -inset-8 bg-gradient-to-b from-muted/30 to-transparent rounded-3xl blur-2xl" />

          {/* Card principal */}
          <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-primary/10">
            {/* Fundo com padrão suave */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: "url(/images/hearts-pattern.png)",
                backgroundSize: "200px 200px",
              }}
            />

            {/* Conteúdo */}
            <div className="relative p-8 flex flex-col items-center justify-center min-h-96 space-y-6">
              {/* Título principal */}
              <div className="text-center space-y-2">
                <h1 className="font-display text-5xl text-primary leading-tight">
                  Bom dia,
                  <br />
                  linda
                </h1>
              </div>

              {/* Linha divisória */}
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />

              {/* Texto descritivo */}
              <p className="font-poem text-center text-base text-foreground/80 leading-relaxed max-w-xs">
                Que sua manhã seja tão doce quanto a tua voz e tão leve quanto o jeito bonito que você tem de falar com o mundo.
              </p>

              {/* Ilustração com pássaro, lua e coração */}
              <div className="relative w-32 h-24 flex items-center justify-center">
                {/* Pássaro */}
                <svg
                  className="absolute left-0 w-12 h-12 text-primary"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>

                {/* Coração flutuante */}
                <svg
                  className="absolute top-0 right-8 w-5 h-5 text-primary animate-pulse"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>

                {/* Lua */}
                <svg
                  className="absolute right-0 bottom-2 w-16 h-16 text-primary/60"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              </div>

              {/* Botão de ação */}
              <Button
                onClick={handleStart}
                disabled={isLoading}
                className="w-full h-14 font-ui text-base bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg transition-all duration-300 hover:shadow-xl active:scale-95 mt-4"
              >
                {isLoading ? "Abrindo..." : "Bom dia"}
              </Button>
            </div>
          </div>
        </div>

        {/* Texto decorativo abaixo */}
        <p className="text-center mt-8 text-muted-foreground font-poem text-sm">
          Prepare seu coração para 10 dias de poesia
        </p>
      </div>
    </div>
  );
}
