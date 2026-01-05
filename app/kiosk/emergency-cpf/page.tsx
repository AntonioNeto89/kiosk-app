"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, Delete, AlertCircle, HelpCircle } from "lucide-react";
import { Suspense } from "react";

function EmergencyCPFContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [cpf, setCpf] = useState("");
  const [showError, setShowError] = useState(false);
  const hospital = searchParams.get("hospital");
  const unit = searchParams.get("unit");

  const hospitalName = hospital === "hope" ? "Hospital Hope" : "Hospital Santa Luzia";
  const unitName = unit === "olinda" ? "Olinda" : "Recife";

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 11) {
      return numbers
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }
    return value;
  };

  const handleNumberClick = (num: string) => {
    if (cpf.replace(/\D/g, "").length < 11) {
      setCpf(formatCPF(cpf.replace(/\D/g, "") + num));
      setShowError(false);
    }
  };

  const handleDelete = () => {
    const numbers = cpf.replace(/\D/g, "");
    setCpf(formatCPF(numbers.slice(0, -1)));
    setShowError(false);
  };

  const handleClear = () => {
    setCpf("");
    setShowError(false);
  };

  const handleConfirm = () => {
    const numbers = cpf.replace(/\D/g, "");
    
    // Simula erro para CPFs que começam com 111 ou 000
    if (numbers.startsWith("111") || numbers.startsWith("000")) {
      setShowError(true);
      return;
    }

    // Sucesso - navega para dados do paciente em emergência
    router.push(`/kiosk/emergency-patient-data?cpf=${numbers}&hospital=${hospital}&unit=${unit}`);
  };

  const numbersGrid = [
    ["7", "8", "9"],
    ["4", "5", "6"],
    ["1", "2", "3"],
  ];

  return (
    <div className="h-screen w-full flex flex-col bg-white">
      {/* Header Fixo */}
      <div className="bg-red-600 text-white px-12 py-8 flex justify-between items-center shadow-lg">
        <button
          onClick={() => router.push(`/kiosk/emergency?hospital=${hospital}&unit=${unit}`)}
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
        <h2 className="text-[72px] font-black text-red-600 mb-12">
          Digite seu CPF
        </h2>

      {/* Input do CPF */}
      <Card className="border-4 border-red-400 bg-white p-8 mb-8">
        <input
          type="text"
          value={cpf}
          readOnly
          placeholder="000.000.000-00"
          className="w-[500px] h-[80px] text-center text-4xl font-mono border-none outline-none bg-transparent"
        />
      </Card>

      {/* Erro */}
      {showError && (
        <Alert variant="destructive" className="mb-8 max-w-2xl">
          <AlertCircle className="h-6 w-6" />
          <AlertDescription className="text-xl">
            <p className="font-bold mb-2">CPF não encontrado</p>
            <p className="mb-4">Deseja imprimir uma senha de urgência?</p>
            <div className="flex gap-4">
              <Button
                variant="default"
                onClick={() => router.push(`/kiosk/print-ticket?hospital=${hospital}&unit=${unit}&type=emergency`)}
                className="text-lg px-8 bg-red-600 hover:bg-red-700"
              >
                SIM
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowError(false);
                  handleClear();
                }}
                className="text-lg px-8"
              >
                TENTAR NOVAMENTE
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Teclado Virtual - Padrão Calculadora */}
      {numbersGrid.map((row, rowIndex) => (
        <div key={rowIndex} className="grid grid-cols-3 gap-4 mb-4">
          {row.map((num) => (
            <Button
              key={num}
              onClick={() => handleNumberClick(num)}
              className="w-24 h-24 text-3xl font-bold"
              variant="outline"
              size="lg"
            >
              {num}
            </Button>
          ))}
        </div>
      ))}

      {/* Última linha com 0 e botões de controle */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        <Button
          onClick={handleClear}
          className="w-24 h-24 text-lg font-bold"
          variant="outline"
          size="lg"
        >
          LIMPAR
        </Button>
        <Button
          onClick={() => handleNumberClick("0")}
          className="w-24 h-24 text-3xl font-bold"
          variant="outline"
          size="lg"
        >
          0
        </Button>
        <Button
          onClick={handleDelete}
          className="w-24 h-24"
          variant="outline"
          size="lg"
        >
          <Delete className="h-8 w-8" />
        </Button>
      </div>

      {/* Botões de Ação */}
      <div className="flex gap-6">
        <Button
          variant="outline"
          size="lg"
          onClick={() => router.push(`/kiosk/emergency?hospital=${hospital}&unit=${unit}`)}
          className="text-xl px-12 py-6"
        >
          <ArrowLeft className="mr-2 h-6 w-6" />
          CANCELAR
        </Button>
        <Button
          size="lg"
          onClick={handleConfirm}
          disabled={cpf.replace(/\D/g, "").length !== 11}
          className="text-xl px-16 py-6 bg-red-600 hover:bg-red-700"
        >
          CONFIRMAR
        </Button>
      </div>
      </div>
    </div>
  );
}

export default function EmergencyCPFPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <EmergencyCPFContent />
    </Suspense>
  );
}
