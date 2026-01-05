"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Printer, ArrowLeft, HelpCircle } from "lucide-react";
import { Suspense } from "react";

function NoAppointmentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hospital = searchParams.get("hospital");
  const unit = searchParams.get("unit");

  const hospitalName = hospital === "hope" ? "Hospital Hope" : "Hospital Santa Luzia";
  const unitName = unit === "olinda" ? "Olinda" : "Recife";

  return (
    <div className="h-screen w-full flex flex-col bg-white">
      {/* Header Fixo */}
      <div className="bg-blue-600 text-white px-12 py-8 flex justify-between items-center shadow-lg">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-4 text-white hover:bg-blue-700 transition-colors px-8 py-4 rounded-xl"
        >
          <ArrowLeft size={48} strokeWidth={3} />
          <span className="text-4xl font-bold">Voltar</span>
        </button>
        
        <h1 className="text-4xl font-black">{hospitalName} - {unitName}</h1>
        
        <button className="flex items-center gap-4 text-white hover:bg-orange-500 transition-colors px-8 py-4 rounded-xl">
          <HelpCircle size={48} strokeWidth={3} />
          <span className="text-4xl font-bold">Ajuda</span>
        </button>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-orange-50 to-yellow-50 px-12">
        <h2 className="text-[72px] font-black text-slate-800 mb-8 text-center leading-tight">
          Atendimento Presencial
        </h2>
        <p className="text-4xl text-slate-700 mb-16 text-center">
          Vamos gerar uma senha para você
        </p>

        {/* Botões de Impressão de Senha */}
        <div className="grid grid-cols-2 gap-16 w-full max-w-6xl mb-12">
          {/* Senha Normal */}
          <button
            onClick={() => router.push(`/kiosk/print-ticket?hospital=${hospital}&unit=${unit}&type=normal`)}
            className="bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 active:scale-95 transition-all duration-200 rounded-3xl shadow-2xl min-h-[450px] flex flex-col items-center justify-center p-12 group"
          >
            <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-xl">
              <Printer className="w-32 h-32 text-orange-600" strokeWidth={3} />
            </div>
            <h3 className="text-[64px] font-black text-white mb-6 text-center leading-tight">
              IMPRIMIR<br />SENHA
            </h3>
            <p className="text-3xl text-white/90 font-semibold text-center">
              Atendimento normal
            </p>
          </button>

          {/* Senha Preferencial */}
          <button
            onClick={() => router.push(`/kiosk/print-ticket?hospital=${hospital}&unit=${unit}&type=priority`)}
            className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 active:scale-95 transition-all duration-200 rounded-3xl shadow-2xl min-h-[450px] flex flex-col items-center justify-center p-12 group"
          >
            <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-xl">
              <Printer className="w-32 h-32 text-blue-600" strokeWidth={3} />
            </div>
            <h3 className="text-[64px] font-black text-white mb-6 text-center leading-tight">
              IMPRIMIR SENHA<br />PREFERENCIAL
            </h3>
            <p className="text-3xl text-white/90 font-semibold text-center">
              Atendimento prioritário
            </p>
          </button>
        </div>

        {/* Instrução adicional */}
        <p className="text-3xl text-slate-600 mt-12 text-center max-w-4xl">
          Um de nossos atendentes irá auxiliá-lo assim que possível
        </p>
      </div>
    </div>
  );
}

export default function NoAppointmentPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <NoAppointmentContent />
    </Suspense>
  );
}
