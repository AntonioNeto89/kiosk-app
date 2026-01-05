"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QrCode, ArrowLeft, Loader2, HelpCircle } from "lucide-react";
import { Suspense } from "react";

function QRScanContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isScanning, setIsScanning] = useState(true);
  const hospital = searchParams.get("hospital");
  const unit = searchParams.get("unit");

  const hospitalName = hospital === "hope" ? "Hospital Hope" : "Hospital Santa Luzia";
  const unitName = unit === "olinda" ? "Olinda" : "Recife";

  useEffect(() => {
    // Simula leitura de QR Code após 3 segundos
    const timer = setTimeout(() => {
      setIsScanning(false);
      // Simula sucesso e navega para dados do paciente
      setTimeout(() => {
        router.push(`/kiosk/patient-data?method=qr&id=12345&hospital=${hospital}&unit=${unit}`);
      }, 500);
    }, 3000);

    return () => clearTimeout(timer);
  }, [router, hospital, unit]);

  return (
    <div className="h-screen w-full flex flex-col bg-white">
      {/* Header Fixo */}
      <div className="bg-blue-600 text-white px-12 py-8 flex justify-between items-center shadow-lg">
        <button
          onClick={() => router.push(`/kiosk/check-in-options?hospital=${hospital}&unit=${unit}`)}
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
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white px-12">
        <h2 className="text-[72px] font-black text-slate-800 mb-12 text-center leading-tight">
          Aproxime o QR Code<br />da câmera
        </h2>

      {/* Área de Scan */}
      <Card className="border-4 border-blue-500 bg-white p-8 mb-8 animate-pulse">
        <div className="w-[600px] h-[400px] flex flex-col items-center justify-center">
          {isScanning ? (
            <>
              <QrCode className="w-32 h-32 text-blue-500 mb-6" />
              <p className="text-2xl text-slate-600 text-center">
                Posicione o QR Code aqui
              </p>
              <Loader2 className="w-12 h-12 text-blue-500 mt-6 animate-spin" />
            </>
          ) : (
            <div className="text-center">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-16 h-16 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <p className="text-3xl font-bold text-green-600">
                QR Code lido com sucesso!
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Instruções */}
      <p className="text-2xl text-slate-600 mb-12">
        {isScanning
          ? "O código será lido automaticamente"
          : "Carregando seus dados..."}
      </p>

      {/* Botão Cancelar */}
      <Button
        variant="outline"
        size="lg"
        onClick={() => router.push(`/kiosk/check-in-options?hospital=${hospital}&unit=${unit}`)}
        className="text-2xl px-16 py-8 mt-8"
      >
        <ArrowLeft className="mr-3 h-8 w-8" />
        CANCELAR
      </Button>
      </div>
    </div>
  );
}

export default function QRScanPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <QRScanContent />
    </Suspense>
  );
}
