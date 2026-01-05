"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queueNumber = searchParams.get("queue") || "A-000";

  useEffect(() => {
    // Auto-redirect após 8 segundos
    const timer = setTimeout(() => {
      router.push("/kiosk");
    }, 8000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-12">
      {/* Ícone de Sucesso */}
      <div className="mb-8 relative">
        <div className="w-48 h-48 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
          <CircleCheck className="w-32 h-32 text-white" strokeWidth={3} />
        </div>
        <div className="absolute inset-0 w-48 h-48 bg-green-400 rounded-full animate-ping opacity-20" />
      </div>

      {/* Título */}
      <h1 className="text-6xl font-bold text-green-700 mb-6">
        Check-in Realizado!
      </h1>

      {/* Número da Senha */}
      <div className="bg-white border-4 border-green-600 rounded-2xl p-12 mb-8 shadow-2xl">
        <p className="text-2xl text-slate-600 mb-4 text-center">Sua senha:</p>
        <p className="text-8xl font-bold text-green-700 text-center tracking-wider">
          {queueNumber}
        </p>
      </div>

      {/* Direcionamento */}
      <div className="bg-white border-4 border-blue-500 rounded-2xl p-8 mb-12 max-w-3xl">
        <p className="text-3xl font-semibold text-center text-slate-800">
          Aguarde ser chamado para o <br />
          <span className="text-blue-600">CONSULTÓRIO 3</span>
        </p>
      </div>

      {/* Mensagem adicional */}
      <p className="text-2xl text-slate-700 mb-8 text-center max-w-2xl">
        Fique atento ao painel de chamadas e ao áudio. <br />
        Boa consulta! 
      </p>

      {/* Botão Concluir */}
      <Button
        size="lg"
        onClick={() => router.push("/kiosk")}
        className="text-2xl px-16 py-8 bg-green-600 hover:bg-green-700"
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
