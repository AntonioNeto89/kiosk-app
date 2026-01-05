"use client";

import { useRouter } from "next/navigation";
import { Hospital, Building, ArrowLeft, HelpCircle } from "lucide-react";

export default function SelectHospitalPage() {
  const router = useRouter();

  return (
    <div className="h-screen w-full bg-white flex flex-col">
      {/* Header fixo */}
      <div className="bg-blue-600 px-8 py-6 flex justify-between items-center shadow-lg">
        <button
          onClick={() => router.push("/kiosk")}
          className="flex items-center gap-4 text-white hover:bg-blue-700 transition-colors px-8 py-4 rounded-xl text-3xl font-bold"
        >
          <ArrowLeft size={40} strokeWidth={3} />
          <span>VOLTAR</span>
        </button>
        
        <h1 className="text-6xl font-black text-white tracking-wide">VISION ONE</h1>
        
        <button className="flex items-center gap-4 text-white hover:bg-orange-500 transition-colors px-8 py-4 rounded-xl text-3xl font-bold bg-orange-600">
          <HelpCircle size={40} strokeWidth={3} />
          <span>AJUDA</span>
        </button>
      </div>

      {/* Conteúdo principal */}
      <div className="flex-1 flex flex-col items-center justify-center px-12 py-16 bg-gradient-to-b from-blue-50 to-white">
        <h2 className="text-[72px] font-bold text-slate-800 mb-20 text-center leading-tight">
          Em qual hospital
          <br />
          você está?
        </h2>

        <div className="grid grid-cols-2 gap-16 w-full max-w-6xl">
          <button
            onClick={() => router.push("/kiosk/select-unit?hospital=hope")}
            className="group bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-3xl shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 active:scale-95 p-12 min-h-[400px] flex flex-col items-center justify-center"
          >
            <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-10 shadow-xl group-hover:scale-110 transition-transform">
              <Hospital className="w-32 h-32 text-blue-600" strokeWidth={3} />
            </div>
            <h3 className="text-6xl font-black text-white text-center">
              Hospital
              <br />
              Hope
            </h3>
          </button>

          <button
            onClick={() => router.push("/kiosk/select-unit?hospital=santa-luzia")}
            className="group bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-3xl shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 active:scale-95 p-12 min-h-[400px] flex flex-col items-center justify-center"
          >
            <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-10 shadow-xl group-hover:scale-110 transition-transform">
              <Building className="w-32 h-32 text-green-600" strokeWidth={3} />
            </div>
            <h3 className="text-6xl font-black text-white text-center">
              Hospital
              <br />
              Santa Luzia
            </h3>
          </button>
        </div>
      </div>
    </div>
  );
}