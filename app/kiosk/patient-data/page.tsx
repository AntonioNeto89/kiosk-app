"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, CheckCircle2, Loader2, AlertCircle, HelpCircle, ArrowRight } from "lucide-react";

function PatientDataContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isValidating, setIsValidating] = useState(false);
  const [validationError, setValidationError] = useState(false);

  const hospital = searchParams.get("hospital");
  const unit = searchParams.get("unit");
  const hospitalName = hospital === "hope" ? "Hospital Hope" : "Hospital Santa Luzia";
  const unitName = unit === "olinda" ? "Olinda" : "Recife";

  // Mock de dados do paciente
  const patientData = {
    nome: "João da Silva Santos",
    cpf: "123.456.789-00",
    dataNascimento: "15/03/1965",
    convenio: "Unimed Nacional",
    tipoConsulta: "Cardiologia - Dr. Pedro Alves",
    dataHora: "23/12/2025 às 14:30",
  };

  const handleConfirm = () => {
    setIsValidating(true);

    // Simula validação de elegibilidade
    setTimeout(() => {
      const success = Math.random() > 0.4;

      if (success) {
        // Redireciona para tela de sucesso do check-in
        router.push(`/kiosk/check-in-success?hospital=${hospital}&unit=${unit}`);
      } else {
        // Em caso de erro, redireciona direto para impressão de senha
        router.push(`/kiosk/print-ticket?hospital=${hospital}&unit=${unit}`);
      }
    }, 2000);
  };

  if (isValidating) {
    return (
      <div className="h-screen w-full flex flex-col bg-white">
        <div className="bg-blue-600 text-white px-12 py-8 flex justify-center items-center shadow-lg">
          <h1 className="text-4xl font-black">{hospitalName} - {unitName}</h1>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white px-12">
          <Loader2 className="w-40 h-40 text-blue-600 animate-spin mb-12" />
          <h2 className="text-[64px] font-black text-slate-800 mb-8 text-center leading-tight">
            Validando suas<br />informações...
          </h2>
          <p className="text-4xl text-slate-600 text-center">
            Aguarde enquanto consultamos o convênio
          </p>
        </div>
      </div>
    );
  }

  if (validationError) {
    return (
      <div className="h-screen w-full flex flex-col bg-white">
        <div className="bg-red-600 text-white px-12 py-8 flex justify-between items-center shadow-lg">
          <button
            onClick={() => router.push("/kiosk")}
            className="flex items-center gap-4 text-white hover:bg-red-700 transition-colors px-8 py-4 rounded-xl"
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

        <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-red-50 to-orange-50 px-12">
          <Alert variant="destructive" className="max-w-5xl mb-12 border-8 border-red-500 p-12">
            <AlertCircle className="h-16 w-16" />
            <AlertDescription className="text-3xl">
              <p className="font-black text-5xl mb-8">
                Não foi possível validar suas informações automaticamente
              </p>
              <p className="mb-10 text-4xl">
                Por favor, dirija-se ao atendimento presencial para que possamos auxiliá-lo.
              </p>
              <Button
                size="lg"
                onClick={() => router.push(`/kiosk/print-ticket?hospital=${hospital}&unit=${unit}`)}
                className="text-3xl px-20 py-10 h-auto bg-red-600 hover:bg-red-700"
              >
                IMPRIMIR SENHA
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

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
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-green-50 to-blue-50 px-12 py-12 overflow-y-auto">
        <h2 className="text-[72px] font-black text-slate-800 mb-12 text-center leading-tight">
          Confirme seus dados
        </h2>

        {/* Card com dados do paciente */}
        <div className="bg-white border-4 border-blue-500 rounded-2xl shadow-xl max-w-4xl mb-10 p-8">
          <h3 className="text-4xl font-black text-blue-600 mb-8">Dados do Paciente</h3>
          <div className="space-y-5">
            {/* Nome */}
            <div className="flex items-start gap-4 pb-4 border-b-2 border-slate-200">
              <CheckCircle2 className="w-10 h-10 text-green-600 flex-shrink-0 mt-1" strokeWidth={3} />
              <div>
                <p className="text-2xl text-slate-600 mb-1">Nome</p>
                <p className="text-3xl font-bold text-slate-800">{patientData.nome}</p>
              </div>
            </div>

            {/* CPF */}
            <div className="flex items-start gap-4 pb-4 border-b-2 border-slate-200">
              <CheckCircle2 className="w-10 h-10 text-green-600 flex-shrink-0 mt-1" strokeWidth={3} />
              <div>
                <p className="text-2xl text-slate-600 mb-1">CPF</p>
                <p className="text-3xl font-bold text-slate-800">{patientData.cpf}</p>
              </div>
            </div>

            {/* Data de Nascimento */}
            <div className="flex items-start gap-4 pb-4 border-b-2 border-slate-200">
              <CheckCircle2 className="w-10 h-10 text-green-600 flex-shrink-0 mt-1" strokeWidth={3} />
              <div>
                <p className="text-2xl text-slate-600 mb-1">Data de Nascimento</p>
                <p className="text-3xl font-bold text-slate-800">{patientData.dataNascimento}</p>
              </div>
            </div>

            {/* Convênio */}
            <div className="flex items-start gap-4 pb-4 border-b-2 border-slate-200">
              <CheckCircle2 className="w-10 h-10 text-green-600 flex-shrink-0 mt-1" strokeWidth={3} />
              <div>
                <p className="text-2xl text-slate-600 mb-1">Convênio</p>
                <p className="text-3xl font-bold text-slate-800">{patientData.convenio}</p>
              </div>
            </div>

            {/* Tipo de Consulta */}
            <div className="flex items-start gap-4 pb-4 border-b-2 border-slate-200">
              <CheckCircle2 className="w-10 h-10 text-green-600 flex-shrink-0 mt-1" strokeWidth={3} />
              <div>
                <p className="text-2xl text-slate-600 mb-1">Consulta</p>
                <p className="text-3xl font-bold text-slate-800">{patientData.tipoConsulta}</p>
              </div>
            </div>

            {/* Data e Hora */}
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-10 h-10 text-green-600 flex-shrink-0 mt-1" strokeWidth={3} />
              <div>
                <p className="text-2xl text-slate-600 mb-1">Data e Horário</p>
                <p className="text-3xl font-bold text-slate-800">{patientData.dataHora}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="flex gap-8 items-center">
          <button
            onClick={handleConfirm}
            className="group relative bg-green-600 hover:bg-green-700 text-white text-4xl px-20 py-8 rounded-2xl shadow-xl hover:shadow-green-500/40 font-black transition-all duration-200 hover:scale-105 active:scale-95 flex items-center gap-5"
          >
            <CheckCircle2 className="w-12 h-12" strokeWidth={3} />
            <span>CONFIRMAR E CONTINUAR</span>
            <ArrowRight className="w-12 h-12 group-hover:translate-x-2 transition-transform" strokeWidth={3} />
          </button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => router.push(`/kiosk/print-ticket?hospital=${hospital}&unit=${unit}`)}
            className="text-2xl px-12 py-8 h-auto border-4 border-orange-500 text-orange-600 hover:bg-orange-50 rounded-2xl"
          >
            DADOS INCORRETOS?<br />Imprima uma senha
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function PatientDataPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <PatientDataContent />
    </Suspense>
  );
}
