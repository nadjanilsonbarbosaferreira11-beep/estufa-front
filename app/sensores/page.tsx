
import Link from "next/link";

export default function Sensores() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">

      <Link
        href="/"
        className="text-green-700 hover:underline"
      >
        ← Voltar ao dashboard
      </Link>

      <h1 className="text-3xl font-bold text-green-900 mt-8">
        Sensores da estufa
      </h1>

      <p className="text-gray-500 mt-2">
        Acompanhe os dispositivos do VerdeScanner.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-green-900">
            🌡️ Sensor de temperatura
          </h2>
          <p className="text-gray-500 mt-2">
            Aguardando leitura...
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-green-900">
            💧 Sensor de umidade
          </h2>
          <p className="text-gray-500 mt-2">
            Aguardando leitura...
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-green-900">
            ⚡ Módulo relé
          </h2>
          <p className="text-gray-500 mt-2">
            Estado não disponível
          </p>
        </div>

      </div>
    </main>
  );
}
