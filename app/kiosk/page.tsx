"use client";

import { useRouter } from "next/navigation";

export default function KioskHomePage() {
  const router = useRouter();

  return (
    <div 
      className="h-screen w-full bg-gradient-to-b from-blue-600 to-blue-800 flex flex-col items-center justify-center cursor-pointer relative overflow-hidden"
      onClick={() => router.push("/kiosk/select-hospital")}
    >
      {/* Círculos decorativos de fundo */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10 flex flex-col items-center px-8">
        {/* Logo */}
        <div className="mb-20 animate-pulse">
          <h1 className="text-[120px] font-black text-white drop-shadow-2xl tracking-wider">
            VISION ONE
          </h1>
        </div>

        {/* Título Principal */}
        <div className="text-center space-y-10">
          <h2 className="text-[80px] font-bold text-white mb-6 leading-tight">
            Bem-vindo!
          </h2>
          <p className="text-[56px] text-white/90 font-medium leading-tight px-12">
            Toque na tela para iniciar
            <br />
            seu check-in
          </p>
          
          {/* Ícone de mão tocando */}
          <div className="flex justify-center mt-16">
            <div className="text-[120px] animate-bounce">
              👆
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
