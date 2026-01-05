"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import SignatureCanvas from "react-signature-canvas";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function SignaturePage() {
  const router = useRouter();
  const signatureRef = useRef<SignatureCanvas>(null);
  const [isEmpty, setIsEmpty] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleClear = () => {
    signatureRef.current?.clear();
    setIsEmpty(true);
  };

  const handleConfirm = () => {
    if (signatureRef.current && !isEmpty) {
      setIsProcessing(true);

      // Simula processamento e envio da assinatura
      setTimeout(() => {
        // Gera número de senha aleatório
        const queueNumber = `A-${Math.floor(Math.random() * 900) + 100}`;
        router.push(`/kiosk/success?queue=${queueNumber}`);
      }, 2000);
    }
  };

  const handleBeginDrawing = () => {
    setIsEmpty(false);
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-12">
        <Loader2 className="w-24 h-24 text-blue-600 animate-spin mb-8" />
        <h2 className="text-4xl font-bold text-slate-800 mb-4">
          Finalizando seu check-in...
        </h2>
        <p className="text-2xl text-slate-600">Aguarde só mais um momento</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-12">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-blue-600">VISION ONE</h1>
      </div>

      {/* Título */}
      <h2 className="text-4xl font-bold text-slate-800 mb-4">
        Assine com o dedo na área abaixo
      </h2>

      <p className="text-2xl text-slate-600 mb-8">
        Use o dedo para assinar
      </p>

      {/* Canvas de Assinatura */}
      <Card className="border-4 border-slate-800 bg-white p-0 mb-8">
        <SignatureCanvas
          ref={signatureRef}
          canvasProps={{
            width: 700,
            height: 300,
            className: "signature-canvas",
          }}
          backgroundColor="white"
          onBegin={handleBeginDrawing}
        />
        {/* Linha tracejada para guiar */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-[600px] border-b-2 border-dashed border-slate-300 pointer-events-none" />
      </Card>

      {/* Botões */}
      <div className="flex gap-6 mb-8">
        <Button
          variant="outline"
          size="lg"
          onClick={handleClear}
          className="text-xl px-12 py-6"
        >
          LIMPAR
        </Button>
        <Button
          size="lg"
          onClick={handleConfirm}
          disabled={isEmpty}
          className="text-xl px-16 py-6 bg-green-600 hover:bg-green-700"
        >
          CONFIRMAR ASSINATURA
        </Button>
      </div>

      {/* Botão Voltar */}
      <Button
        variant="ghost"
        size="lg"
        onClick={() => router.push("/kiosk/patient-data")}
        className="text-lg px-8 py-4"
      >
        <ArrowLeft className="mr-2 h-5 w-5" />
        VOLTAR
      </Button>
    </div>
  );
}
