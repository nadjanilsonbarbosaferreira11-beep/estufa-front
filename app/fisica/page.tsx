import Link from "next/link"

export default function fisica(){
    return(
    <main className="flex min-h-screen bg-gray-50">
            <aside className="w-56 bg-green-900 text-white p-6 ">
        <h1 className="text-xl font-bold mb-10">
          🌿 VerdeScanner
        </h1>

        <nav className="space-y-4">
          <Link href="/"
          className="block p-3 rounded-lg hover:bg-green-800">Início</Link>

          <Link href="/sensores"
          className="block p-3 rounded-lg hover:bg-green-800">Sensores</Link>

          <Link href="/fisica"
          className="block p-3 rounded-lg hover:bg-green-800">Física</Link>
         
        </nav>
      </aside>

       <div className="flex flex-col mt-3 ml-3">

       <h1 className="text-3xl font-bold text-green-900 mt-8">
        Nosso projeto X Física
      </h1>

      <p className="text-gray-500 mt-2">
        Como a física pode ser relacionada com o nosso projeto.
      </p>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-green-900">
            Termologia — Temperatura e umidade
          </h2>
          <p className="text-gray-500 mt-2">
            A termologia está presente no monitoramento das condições térmicas da estufa por meio do sensor DHT11. 
            Conceitos como temperatura, transferência de calor e evaporação permitem compreender as variações climáticas
             do ambiente e sua influência no desenvolvimento das plantas.
        </p>

        <p className="text-gray-500 mt-3">
            Conceitos físicos envolvidos: temperatura, calor, equilíbrio térmico e evaporação.
        </p>

        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-green-900">
            Óptica — Monitoramento da luminosidade
          </h2>
          <p className="text-gray-500 mt-2">
            A óptica está relacionada ao funcionamento do sensor LDR, responsável por detectar variações na intensidade luminosa.
             Sua resistência elétrica diminui conforme a quantidade de luz recebida aumenta, permitindo monitorar a iluminação da estufa e avaliar as condições 
             luminosas importantes para a fotossíntese.
          </p>

          <p className="text-gray-500 mt-3">
            Conceitos físicos envolvidos: intensidade luminosa, radiação eletromagnética e fotocondutividade.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-green-900">
            Eletricidade e eletromagnetismo — Automação da estufa
          </h2>
          <p className="text-gray-500 mt-2">
            A eletricidade está presente na alimentação e no funcionamento dos componentes eletrônicos do VerdeScanner.
             O módulo relé eletromecânico utiliza o princípio do eletromagnetismo para acionar seus contatos elétricos,
              possibilitando o controle automatizado de equipamentos da estufa.
          </p>

          <p className="text-gray-500 mt-3">
            Conceitos físicos envolvidos: corrente elétrica, tensão, resistência elétrica e campo magnético.
          </p>
        </div>
      </div>
    </div>
    </main>
    )
}