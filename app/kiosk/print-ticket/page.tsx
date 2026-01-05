"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Printer, Ticket, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PrintTicketPage() {
  const router = useRouter();
  const [isPrinting, setIsPrinting] = useState(true);
  const [ticketNumber] = useState(`P-${Math.floor(Math.random() * 900) + 100}`);

  useEffect(() => {
    // Simula impressão após 3 segundos
    const timer = setTimeout(() => {
      setIsPrinting(false);

      // Auto-redirect após mais 5 segundos
      const redirectTimer = setTimeout(() => {
        router.push("/kiosk");
      }, 5000);

      return () => clearTimeout(redirectTimer);
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  if (isPrinting) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-12">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-blue-600">VISION ONE</h1>
        </div>

        {/* Animação de impressora */}
        <div className="relative mb-8">
          <Printer className="w-32 h-32 text-orange-600 animate-pulse" />
          <Loader2 className="w-16 h-16 text-orange-500 absolute -bottom-4 left-1/2 transform -translate-x-1/2 animate-spin" />
        </div>

        <h2 className="text-4xl font-bold text-slate-800 mb-4">
          Aguarde, estamos gerando sua senha...
        </h2>

        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-12">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-blue-600">VISION ONE</h1>
      </div>

      {/* Ícone de Ticket */}
      <div className="mb-8 relative">
        <div className="w-48 h-48 bg-orange-500 rounded-full flex items-center justify-center animate-bounce">
          <Ticket className="w-32 h-32 text-white" strokeWidth={3} />
        </div>
      </div>

      {/* Título */}
      <h1 className="text-6xl font-bold text-orange-700 mb-12">
        Senha Gerada!
      </h1>

      {/* Número da Senha */}
      <div className="bg-white border-4 border-orange-600 rounded-2xl p-16 mb-12 shadow-2xl">
        <p className="text-8xl font-bold text-orange-700 text-center tracking-wider">
          {ticketNumber}
        </p>
      </div>

      {/* Instruções */}
      <div className="bg-white border-4 border-slate-300 rounded-2xl p-8 mb-8 max-w-3xl">
        <p className="text-3xl font-semibold text-center text-slate-800 mb-4">
          Retire sua senha e aguarde ser chamado
        </p>
        <p className="text-2xl text-center text-slate-600">
          Dirija-se ao <span className="font-bold text-orange-600">Atendimento Presencial</span>
        </p>
      </div>

      {/* Informação adicional */}
      <p className="text-xl text-slate-600 mb-8 text-center">
        Um de nossos atendentes irá auxiliá-lo em breve
      </p>

      {/* Botão Concluir */}
      <Button
        size="lg"
        onClick={() => router.push("/kiosk")}
        className="text-2xl px-16 py-8 bg-orange-600 hover:bg-orange-700"
      >
        CONCLUIR
      </Button>

      {/* Contador */}
      <p className="text-lg text-slate-500 mt-8">
        Retornando à tela inicial em alguns segundos...
      </p>
    </div>
  );
}
