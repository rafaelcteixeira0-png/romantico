import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
import { ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Envelope } from "@/components/Envelope";
import { getPoemByDay, poems } from "@/lib/poems";
import { isDayUnlocked, getUnlockedDay, getUnlockDateForDay, formatUnlockDate } from "@/lib/dateUtils";

export default function DayPoem() {
  const [, params] = useRoute("/day/:day");
  const [, setLocation] = useLocation();
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const dayNumber = parseInt(params?.day || "1", 10);
  const poem = getPoemByDay(dayNumber);
  const unlockedDay = getUnlockedDay();
  const isFirstDay = dayNumber === 1;
  const isLastDay = dayNumber === 10;
  const isDayAccessible = isDayUnlocked(dayNumber);

  // Atualizar hora a cada minuto para mostrar contagem regressiva
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Redirecionar se tentar acessar dia não desbloqueado
  useEffect(() => {
    if (!isDayAccessible && dayNumber !== unlockedDay) {
      setLocation(`/day/${unlockedDay}`);
    }
  }, [dayNumber, isDayAccessible, unlockedDay, setLocation]);

  useEffect(() => {
    setIsEnvelopeOpen(false);
  }, [dayNumber]);

  if (!poem) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <p className="font-display text-2xl text-primary">Poema não encontrado</p>
          <Button onClick={() => setLocation("/")} variant="outline">
            Voltar ao início
          </Button>
        </div>
      </div>
    );
  }

  // Se o dia não está desbloqueado, mostrar tela de bloqueio
  if (!isDayAccessible) {
    const unlockDate = getUnlockDateForDay(dayNumber);
    const now = new Date();
    const timeUntilUnlock = unlockDate.getTime() - now.getTime();
    const hoursLeft = Math.ceil(timeUntilUnlock / (1000 * 60 * 60));

    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center relative p-4"
        style={{
          backgroundImage: "url(/images/poem-background.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/60 pointer-events-none" />

        <div className="relative z-10 text-center space-y-6 max-w-md">
          <div className="flex justify-center">
            <Lock className="w-16 h-16 text-primary/60" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-3xl text-primary">Dia {dayNumber}</h2>
            <p className="font-display text-2xl text-primary">{poem.title}</p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 space-y-4 border border-primary/10">
            <p className="font-poem text-base text-foreground">
              Este poema será desbloqueado em:
            </p>
            <p className="font-ui text-lg font-semibold text-primary">
              {formatUnlockDate(unlockDate)}
            </p>
            <p className="font-ui text-sm text-muted-foreground">
              Faltam aproximadamente {hoursLeft} horas
            </p>
          </div>

          <Button
            onClick={() => setLocation("/")}
            className="w-full h-12 font-ui bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
          >
            Voltar ao início
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{
        backgroundImage: "url(/images/poem-background.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay para melhor legibilidade */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/40 pointer-events-none" />

      {/* Conteúdo */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header com número do dia */}
        <div className="pt-6 px-4 flex items-center justify-between">
          <div className="w-10 h-10" />
          <div className="text-center">
            <p className="font-ui text-xs text-muted-foreground uppercase tracking-wider">
              Dia {dayNumber}
            </p>
            <p className="font-display text-2xl text-primary mt-1">{poem.title}</p>
          </div>
          <div className="w-10 h-10" />
        </div>

        {/* Conteúdo principal */}
        <div className="flex-1 flex items-center justify-center px-4 py-8">
          {isEnvelopeOpen ? (
            <div className="w-full max-w-md animate-poem-appear space-y-8">
              {/* Título do poema */}
              <div className="text-center space-y-4">
                <h2 className="font-display text-3xl text-primary">{poem.title}</h2>
                <div className="w-12 h-1 bg-secondary mx-auto rounded-full" />
              </div>

              {/* Conteúdo do poema */}
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-primary/10">
                <p className="font-poem text-base text-foreground whitespace-pre-line leading-relaxed">
                  {poem.content}
                </p>
              </div>

              {/* Indicador de progresso */}
              <div className="flex justify-center gap-1.5">
                {poems.map((_, index) => (
                  <div
                    key={index}
                    className={`rounded-full transition-all duration-300 ${
                      index < dayNumber
                        ? "bg-primary w-3 h-1"
                        : index === dayNumber - 1
                          ? "bg-primary/60 w-3 h-1"
                          : "bg-muted w-2 h-1"
                    }`}
                  />
                ))}
              </div>
            </div>
          ) : (
            <Envelope
              isOpen={isEnvelopeOpen}
              onOpen={() => setIsEnvelopeOpen(true)}
              poemTitle={poem.title}
              dayNumber={dayNumber}
            />
          )}
        </div>

        {/* Navegação entre dias */}
        {isEnvelopeOpen && (
          <div className="px-4 pb-8 flex items-center justify-between gap-4 animate-slide-in">
            <Button
              onClick={() => {
                if (!isFirstDay) {
                  setLocation(`/day/${dayNumber - 1}`);
                }
              }}
              disabled={isFirstDay}
              variant="outline"
              size="icon"
              className="h-16 w-16 rounded-full"
            >
              <ChevronLeft className="w-8 h-8" />
            </Button>

            <div className="flex-1 text-center">
              <p className="font-ui text-sm text-muted-foreground">
                {dayNumber} de 10
              </p>
            </div>

            <Button
              onClick={() => {
                if (!isLastDay && isDayUnlocked(dayNumber + 1)) {
                  setLocation(`/day/${dayNumber + 1}`);
                }
              }}
              disabled={isLastDay || !isDayUnlocked(dayNumber + 1)}
              variant="outline"
              size="icon"
              className="h-16 w-16 rounded-full"
            >
              <ChevronRight className="w-8 h-8" />
            </Button>
          </div>
        )}

        {/* Botão de voltar ao início */}
        {isEnvelopeOpen && isLastDay && (
          <div className="px-4 pb-8 animate-slide-in">
            <Button
              onClick={() => setLocation("/")}
              className="w-full h-12 font-ui bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
            >
              Voltar ao início
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
