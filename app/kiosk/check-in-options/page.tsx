"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { QrCode, CreditCard, ArrowLeft, HelpCircle } from "lucide-react";
import { Suspense } from "react";

function CheckInOptionsContent() {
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
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-green-50 px-12">
        <h2 className="text-[72px] font-black text-slate-800 mb-12 text-center leading-tight">
          Como você gostaria<br />de se identificar?
        </h2>

        <div className="grid grid-cols-2 gap-16 w-full max-w-6xl">
          {/* Opção 1: QR Code */}
          <button
            onClick={() => router.push(`/kiosk/qr-scan?hospital=${hospital}&unit=${unit}`)}
            className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 active:scale-95 transition-all duration-200 rounded-3xl shadow-2xl min-h-[450px] flex flex-col items-center justify-center p-12 group"
          >
            <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-xl">
              <QrCode className="w-32 h-32 text-blue-600" strokeWidth={3} />
            </div>
            <h3 className="text-[64px] font-black text-white mb-6 text-center">
              QR Code
            </h3>
            <p className="text-3xl text-white/90 font-semibold text-center">
              Escaneie o código da sua consulta
            </p>
          </button>

          {/* Opção 2: CPF */}
          <button
            onClick={() => router.push(`/kiosk/cpf-input?hospital=${hospital}&unit=${unit}`)}
            className="bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 active:scale-95 transition-all duration-200 rounded-3xl shadow-2xl min-h-[450px] flex flex-col items-center justify-center p-12 group"
          >
            <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-xl">
              <CreditCard className="w-32 h-32 text-green-600" strokeWidth={3} />
            </div>
            <h3 className="text-[64px] font-black text-white mb-6 text-center">
              CPF
            </h3>
            <p className="text-3xl text-white/90 font-semibold text-center">
              Digite seu CPF para continuar
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CheckInOptionsPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <CheckInOptionsContent />
    </Suspense>
  );
}
