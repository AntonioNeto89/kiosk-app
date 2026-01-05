"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, ArrowLeft, HelpCircle, AlertCircle } from "lucide-react";
import { Suspense } from "react";

function EmergencyPatientDataContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hospital = searchParams.get("hospital");
  const unit = searchParams.get("unit");
  const cpf = searchParams.get("cpf");

  const hospitalName = hospital === "hope" ? "Hospital Hope" : "Hospital Santa Luzia";
  const unitName = unit === "olinda" ? "Olinda" : "Recife";

  // Mock de dados básicos do paciente
  const patientData = {
    nome: "João da Silva Santos",
    cpf: cpf ? cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4") : "123.456.789-00",
    dataNascimento: "15/03/1965",
    convenio: "Unimed Nacional",
  };

  const handleSolicitarAtendimento = () => {
    // Redireciona para impressão de senha de urgência
    router.push(`/kiosk/print-ticket?hospital=${hospital}&unit=${unit}&type=emergency&cpf=${cpf}`);
  };

  return (
    <div className="h-screen w-full flex flex-col bg-white">
      {/* Header Fixo */}
      <div className="bg-red-600 text-white px-12 py-8 flex justify-between items-center shadow-lg">
        <button
          onClick={() => router.back()}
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
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-red-50 to-orange-50 px-12 py-12 overflow-y-auto">
        <div className="flex items-center gap-6 mb-8">
          <AlertCircle className="w-20 h-20 text-red-600" strokeWidth={3} />
          <h2 className="text-[72px] font-black text-red-600 text-center leading-tight">
            Atendimento de Urgência
          </h2>
        </div>

        <p className="text-3xl text-slate-700 mb-12 text-center">
          Confirme seus dados básicos
        </p>

        {/* Card com dados básicos do paciente */}
        <div className="bg-white border-4 border-red-500 rounded-2xl shadow-xl max-w-4xl mb-10 p-8">
          <h3 className="text-4xl font-black text-red-600 mb-8">Dados do Paciente</h3>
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
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-10 h-10 text-green-600 flex-shrink-0 mt-1" strokeWidth={3} />
              <div>
                <p className="text-2xl text-slate-600 mb-1">Convênio</p>
                <p className="text-3xl font-bold text-slate-800">{patientData.convenio}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Botão de Solicitar Atendimento */}
        <button
          onClick={handleSolicitarAtendimento}
          className="group bg-red-600 hover:bg-red-700 text-white text-4xl px-20 py-8 rounded-2xl shadow-xl hover:shadow-red-500/40 font-black transition-all duration-200 hover:scale-105 active:scale-95 flex items-center gap-5 mb-6"
        >
          <AlertCircle className="w-12 h-12" strokeWidth={3} />
          <span>SOLICITAR ATENDIMENTO</span>
        </button>

        <p className="text-2xl text-slate-600 text-center">
          Uma senha de urgência será impressa
        </p>
      </div>
    </div>
  );
}

export default function EmergencyPatientDataPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <EmergencyPatientDataContent />
    </Suspense>
  );
}
