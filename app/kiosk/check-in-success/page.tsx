"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Home } from "lucide-react";
import { Suspense, useEffect } from "react";

function CheckInSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hospital = searchParams.get("hospital");
  const unit = searchParams.get("unit");

  const hospitalName = hospital === "hope" ? "Hospital Hope" : "Hospital Santa Luzia";
  const unitName = unit === "olinda" ? "Olinda" : "Recife";

  // Auto-redireciona para tela inicial após 30 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/kiosk");
    }, 30000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="h-screen w-full flex flex-col bg-white">
      {/* Header Fixo */}
      <div className="bg-green-600 text-white px-12 py-8 flex justify-center items-center shadow-lg">
        <h1 className="text-4xl font-black">{hospitalName} - {unitName}</h1>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-green-50 to-blue-50 px-12">
        {/* Ícone de Sucesso */}
        <div className="w-64 h-64 bg-green-600 rounded-full flex items-center justify-center mb-12 shadow-2xl animate-bounce">
          <CheckCircle2 className="w-40 h-40 text-white" strokeWidth={4} />
        </div>

        <h2 className="text-[80px] font-black text-green-600 mb-8 text-center leading-tight">
          Check-in<br />Realizado!
        </h2>

        <div className="bg-white border-4 border-green-500 rounded-3xl shadow-xl p-12 max-w-5xl mb-12">
          <p className="text-5xl text-slate-800 text-center font-bold mb-8">
            Seu atendimento foi registrado com sucesso
          </p>
          <p className="text-4xl text-slate-700 text-center leading-relaxed">
            Aguarde ser chamado para realizar a <span className="font-black text-blue-600">assinatura digital</span> e autorização do convênio.
          </p>
        </div>

        <div className="bg-blue-100 border-4 border-blue-400 rounded-2xl p-8 max-w-4xl mb-12">
          <p className="text-3xl text-blue-800 text-center font-semibold">
            📱 Fique atento ao painel de chamadas
          </p>
        </div>

        {/* Botão Voltar ao Início */}
        <button
          onClick={() => router.push("/kiosk")}
          className="group bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-3xl px-16 py-8 rounded-2xl shadow-xl font-black transition-all duration-200 hover:scale-105 active:scale-95 flex items-center gap-4"
        >
          <Home className="w-12 h-12" strokeWidth={3} />
          <span>VOLTAR AO INÍCIO</span>
        </button>

        <p className="text-2xl text-slate-500 mt-8">
          Redirecionando automaticamente em 30 segundos...
        </p>
      </div>
    </div>
  );
}

export default function CheckInSuccessPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <CheckInSuccessContent />
    </Suspense>
  );
}
