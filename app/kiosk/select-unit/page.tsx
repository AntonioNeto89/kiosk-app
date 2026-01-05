"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, ArrowLeft, HelpCircle } from "lucide-react";
import { Suspense } from "react";

function SelectUnitContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hospital = searchParams.get("hospital");

  const hospitalName = hospital === "hope" ? "Hospital Hope" : "Hospital Santa Luzia";
  const units = hospital === "hope" 
    ? [{ id: "olinda", name: "Olinda" }, { id: "recife", name: "Recife" }]
    : [{ id: "recife", name: "Recife" }];

  return (
    <div className="h-screen w-full flex flex-col bg-white">
      {/* Header Fixo */}
      <div className="bg-blue-600 text-white px-12 py-8 flex justify-between items-center shadow-lg">
        <button
          onClick={() => router.push("/kiosk/select-hospital")}
          className="flex items-center gap-4 text-white hover:bg-blue-700 transition-colors px-8 py-4 rounded-xl"
        >
          <ArrowLeft size={48} strokeWidth={3} />
          <span className="text-4xl font-bold">Voltar</span>
        </button>
        
        <h1 className="text-5xl font-black">{hospitalName}</h1>
        
        <button className="flex items-center gap-4 text-white hover:bg-orange-500 transition-colors px-8 py-4 rounded-xl">
          <HelpCircle size={48} strokeWidth={3} />
          <span className="text-4xl font-bold">Ajuda</span>
        </button>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-purple-50 px-12">
        <h2 className="text-[72px] font-black text-slate-800 mb-20 text-center leading-tight">
          Selecione a Unidade
        </h2>

        <div className={`flex justify-center ${units.length === 1 ? '' : 'grid grid-cols-2 gap-16 w-full max-w-6xl'}`}>
          {units.map((unit) => (
            <button
              key={unit.id}
              onClick={() => router.push(`/kiosk/select-reception?hospital=${hospital}&unit=${unit.id}`)}
              className={`bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 active:scale-95 transition-all duration-200 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-12 group min-h-[400px] ${units.length === 1 ? 'w-[500px]' : ''}`}
            >
              <div className={`bg-white rounded-full flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-xl ${units.length === 1 ? 'w-48 h-48' : 'w-48 h-48'}`}>
                <MapPin className={`text-purple-600 ${units.length === 1 ? 'w-32 h-32' : 'w-32 h-32'}`} strokeWidth={4} />
              </div>
              <h3 className={`font-black text-white text-center ${units.length === 1 ? 'text-6xl' : 'text-6xl'}`}>
                {unit.name}
              </h3>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SelectUnitPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <SelectUnitContent />
    </Suspense>
  );
}