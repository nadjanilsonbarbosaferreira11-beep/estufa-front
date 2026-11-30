import Link from "next/link"

export default function Sensores(){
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
        Sensores da estufa
      </h1>

      <p className="text-gray-500 mt-2">
        Sensores utilizados no projeto.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-green-900">
            Sensor de temperatura e umidade
          </h2>
          <p className="text-gray-500 mt-2">
            O DHT11 é um sensor digital responsável por medir a temperatura e a umidade do ar no interior da estufa. No VerdeScanner, 
            ele é utilizado para monitorar as condições climáticas em tempo real, permitindo acompanhar as variações ambientais e identificar condições favoráveis ao desenvolvimento saudável das plantas.
           As informações coletadas são enviadas ao sistema de monitoramento, facilitando a análise e o controle do ambiente de cultivo.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-green-900">
            Sensor de luminosidade
          </h2>
          <p className="text-gray-500 mt-2">
            O LDR (Light Dependent Resistor) é um componente eletrônico sensível à luz, cuja resistência elétrica varia de acordo com a intensidade luminosa recebida.
             No VerdeScanner, ele é utilizado para monitorar os níveis de luminosidade no interior da estufa, permitindo identificar variações na iluminação ao longo do dia.
              Essas informações auxiliam na avaliação das condições de luz necessárias para a fotossíntese e o desenvolvimento das plantas, contribuindo para um cultivo mais eficiente e sustentável.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-bold text-green-900">
            Módulo relé
          </h2>
          <p className="text-gray-500 mt-2">
            O módulo relé é um componente eletrônico que funciona como um interruptor controlado eletricamente, permitindo ligar e desligar equipamentos de forma automatizada. No VerdeScanner, 
            ele é utilizado para auxiliar no controle dos dispositivos da estufa, podendo acionar sistemas de irrigação, ventilação ou iluminação de acordo com as condições ambientais identificadas pelos sensores DHT11 e LDR. 
            Sua utilização contribui para a automação do ambiente de cultivo, proporcionando maior eficiência, praticidade e economia de recursos.
          </p>
        </div>
      </div>  
  </div>

    </main>
    )
}
