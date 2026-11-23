"use client"
import Link from "next/link";


export default function Sensores() {
  return (
    <main className="flex min-h-screen bg-gray-50">

      <aside className="w-56 bg-green-900 text-white p-6 rounded-2xl">
        <h1 className="text-xl font-bold mb-10">
          🌿 VerdeScanner
        </h1>

        <nav className="space-y-4">
          <p className="bg-green-900 p-3 rounded-lg hover:bg-green-800">
            Início
          </p>

          <Link href="/sensores"
          className="block p-3 rounded-lg hover:bg-green-800">Sensores</Link>
         
        </nav>
      </aside>

      <section className="flex-1 p-8">

        <section className="mt-12">

          <h2 className="text-4xl font-bold text-green-900 mb-2">
             Conheça o VerdeScanner
          </h2>

        <p className="text-gray-500 mb-6">
           Tecnologia, inovação e sustentabilidade.
        </p>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    <div className="bg-white p-7 rounded-2xl border border-green-100 mb-8">
      <div className="text-3xl mb-4">👥</div>

      <h3 className="text-xl font-bold text-green-900 mb-3">
        Sobre nós
      </h3>

      <p className="text-gray-600 leading-7">
        Somos a NovaTech, uma equipe de estudantes
        apaixonados por tecnologia, inovação e
        desenvolvimento de soluções inteligentes.

        Buscamos transformar nossos conhecimentos
        de programação, eletrônica e robótica em
        projetos que contribuam para resolver
        problemas do cotidiano.
      </p>
    </div>

    <div className="bg-white p-7 rounded-2xl border border-green-100">
      <div className="text-3xl mb-4">🌱</div>

      <h3 className="text-xl font-bold text-green-900 mb-3">
        Nosso projeto
      </h3>

      <p className="text-gray-600 leading-7">
        O VerdeScanner é um projeto desenvolvido
        pela NovaTech para tornar o monitoramento
        de estufas mais inteligente e acessível.

        Utilizando sensores e uma plataforma web,
        buscamos acompanhar temperatura, umidade
        e luminosidade, demonstrando como a
        tecnologia pode contribuir para uma
        agricultura mais eficiente e sustentável.
      </p>
    </div>

  </div>
</section>

        <h1 className="text-3xl font-bold text-green-900 ">
          Minha estufa
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Acompanhe os dados dos sensores.
        </p>

        <div className="bg-green-100 p-6 rounded-xl mb-8">
          <h2 className="text-green-900 font-bold">
            Monitoramento ambiental
          </h2>
          <p className="text-green-700">
            Dados de demonstração
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">🌡️ Temperatura</p>
            <h2 className="text-3xl font-bold text-green-900">
              26 °C
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">🌱 Umidade do solo</p>
            <h2 className="text-3xl font-bold text-green-900">
              54%
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-500">☀️ Luminosidade</p>
            <h2 className="text-3xl font-bold text-green-900">
              720 lx
            </h2>
          </div>

        </div>
      </section>
    </main>
  );
}
