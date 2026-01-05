"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, HelpCircle, CreditCard, Printer } from "lucide-react";
import { Suspense } from "react";

function EmergencyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hospital = searchParams.get("hospital");
  const unit = searchParams.get("unit");

  const hospitalName = hospital === "hope" ? "Hospital Hope" : "Hospital Santa Luzia";
  const unitName = unit === "olinda" ? "Olinda" : "Recife";

  return (
    <div className="h-screen w-full flex flex-col bg-white">
      {/* Header Fixo */}
      <div className="bg-red-600 text-white px-12 py-8 flex justify-between items-center shadow-lg">
        <button
          onClick={() => router.push(`/kiosk/select-reception?hospital=${hospital}&unit=${unit}`)}
          className="flex items-center gap-4 text-white hover:bg-red-700 transition-colors px-8 py-4 rounded-xl"
        >
          <ArrowLeft size={48} strokeWidth={3} />
          <span className="text-4xl font-bold">Voltar</span>
        </button>
        
        <h1 className="text-4xl font-black">{hospitalName} - {unitName} - Emergência</h1>
        
        <button className="flex items-center gap-4 text-white hover:bg-orange-500 transition-colors px-8 py-4 rounded-xl">
          <HelpCircle size={48} strokeWidth={3} />
          <span className="text-4xl font-bold">Ajuda</span>
        </button>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-red-50 to-orange-50 px-12">
        <div className="text-center mb-12">
          <div className="text-[100px] mb-6">🚨</div>
          <h2 className="text-[72px] font-black text-red-600 mb-8 leading-tight">
            Atendimento de Urgência
          </h2>
          <p className="text-4xl text-slate-700">
            Como você gostaria de prosseguir?
          </p>
        </div>

        {/* Botões de Opções */}
        <div className="grid grid-cols-2 gap-16 w-full max-w-6xl">
          {/* Opção 1: Identificar por CPF */}
          <button
            onClick={() => router.push(`/kiosk/emergency-cpf?hospital=${hospital}&unit=${unit}`)}
            className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 active:scale-95 transition-all duration-200 rounded-3xl shadow-2xl min-h-[450px] flex flex-col items-center justify-center p-12 group"
          >
            <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-xl">
              <CreditCard className="w-32 h-32 text-blue-600" strokeWidth={3} />
            </div>
            <h3 className="text-[64px] font-black text-white mb-6 text-center leading-tight">
              IDENTIFICAR<br />POR CPF
            </h3>
            <p className="text-3xl text-white/90 font-semibold text-center">
              Informe seus dados
            </p>
          </button>

          {/* Opção 2: Imprimir Senha Direta */}
          <button
            onClick={() => router.push(`/kiosk/print-ticket?hospital=${hospital}&unit=${unit}&type=emergency`)}
            className="bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 active:scale-95 transition-all duration-200 rounded-3xl shadow-2xl min-h-[450px] flex flex-col items-center justify-center p-12 group"
          >
            <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-xl">
              <Printer className="w-32 h-32 text-red-600" strokeWidth={3} />
            </div>
            <h3 className="text-[64px] font-black text-white mb-6 text-center leading-tight">
              IMPRIMIR SENHA<br />DE URGÊNCIA
            </h3>
            <p className="text-3xl text-white/90 font-semibold text-center">
              Atendimento imediato
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function EmergencyPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <EmergencyContent />
    </Suspense>
  );
}