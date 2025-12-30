import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
  const checkoutUrl = "https://pay.kiwify.com.br/NbBrmHA"

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section without Video Background */}
      <section className="relative bg-black text-white min-h-screen flex items-center">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-4xl">
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">THEPACE</h1>
              <p className="text-2xl md:text-3xl font-light tracking-wide">PLANNING CLUB</p>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-balance leading-tight max-w-3xl">
              Domine o seu pace e transforme seus resultados em 2026
            </h2>

            <p className="text-xl md:text-2xl mb-12 text-white/90 text-pretty max-w-2xl font-light">
              O método definitivo para organizar seus treinos, bater metas e planejar suas provas em um só lugar.
            </p>

            <Button
              asChild
              size="lg"
              className="text-lg h-16 px-12 bg-white hover:bg-white/90 text-black font-medium group"
            >
              <Link href={checkoutUrl} target="_blank" rel="noreferrer">
                Quero começar agora
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-balance">
              Planejador Thepace: A sua Central de Alta Performance
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              É o ecossistema definitivo para o atleta que busca consistência, seja amador ou profissional. Criado pela
              Thepace, este planejador foi desenhado especificamente para funcionar no seu celular ou computador,
              garantindo que a sua organização seja tão ágil quanto o seu treino.
            </p>
          </div>

          {/* Video added here as a demonstration element */}
          <div className="max-w-2xl mx-auto mb-20">
            <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-gray-900 shadow-2xl">
              <video controls className="w-full h-full">
                <source src="/videos/whatsapp-video-2025-12-30-151900.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="text-center text-gray-600 mt-4 text-lg">Veja como funciona o The Pace Planner na prática</p>
          </div>

          {/* Screenshots Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="relative w-full rounded-lg overflow-hidden border border-gray-200">
              <Image
                src="/images/whatsapp-20image-202025-12-29-20at-2001.jpeg"
                alt="Interface mobile do planejador mostrando provas cadastradas"
                width={500}
                height={1000}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="relative w-full rounded-lg overflow-hidden border border-gray-200">
              <Image
                src="/images/whatsapp-20image-202025-12-29-20at-2001.jpeg"
                alt="Interface mobile mostrando metas pessoais"
                width={500}
                height={1000}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Screenshots */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Mais que uma agenda, o seu parceiro de performance
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Desenvolvido para atletas que não aceitam menos que o topo
            </p>
          </div>

          {/* Feature: Planejamento */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Planejamento Anual Completo</h3>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Tenha a visão de águia sobre todo o seu ano esportivo. Ajuste semanal e mensal para que sua rotina de
                treinos se encaixe na sua vida real.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Ajuste semanal e mensal</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Calendário de provas integrado</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Gestão de metas pessoais</span>
                </li>
              </ul>
            </div>
            <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-gray-200">
              <Image
                src="/images/whatsapp-20image-202025-12-29-20at-2001.jpeg"
                alt="Vista do calendário mensal com treinos planejados"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Feature: Provas */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-gray-200 order-2 md:order-1">
              <Image
                src="/images/captura-20de-20tela-202025-12-29-20015349.png"
                alt="Vista do calendário de provas e viagens"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Calendário de Provas</h3>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Nunca mais perca uma competição por falta de aviso. Organize todas as suas provas e viagens em um só
                lugar com datas, categorias e valores.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Visualização em galeria ou lista</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Controle de investimentos</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Organização por modalidade</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Feature: Metas */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Gestão de Metas Pessoais</h3>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Transforme "sonhos" em metas reais com prazos definidos. Acompanhe seu progresso e alcance seus
                objetivos esportivos e pessoais.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Status de progresso visual</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Categorização de metas</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Sistema de priorização</span>
                </li>
              </ul>
            </div>
            <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-gray-200">
              <Image
                src="/images/captura-20de-20tela-202025-12-29-20015400.png"
                alt="Vista das metas pessoais com status"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Feature: Hábitos */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div className="relative aspect-[9/16] md:aspect-[16/10] rounded-lg overflow-hidden border border-gray-200 order-2 md:order-1">
              <Image
                src="/images/whatsapp-20image-202025-12-29-20at-2001.jpeg"
                alt="Lista de hábitos diários no mobile"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Checklist de Hábitos</h3>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Acompanhe e construa os hábitos que te levam ao próximo nível. Controle diário de rotinas essenciais
                para o sucesso do atleta.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Visualização diária, semanal e mensal</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Percentual de conclusão</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Hábitos customizáveis</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Feature: Treinos */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">Registro de Treinos</h3>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Espaço de análise e feedbacks sobre como seu corpo reagiu a cada ciclo. Anote seus treinos com detalhes,
                modalidade e comentários.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Anotações detalhadas do treino</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Registro de sensações</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg">Controle de modalidades</span>
                </li>
              </ul>
            </div>
            <div className="relative aspect-[9/16] md:aspect-[16/10] rounded-lg overflow-hidden border border-gray-200">
              <Image
                src="/images/whatsapp-20image-202025-12-29-20at-2001.jpeg"
                alt="Tela de registro de treino com detalhes"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Habits Calendar Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Controle total dos seus hábitos</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Visualize seu progresso em diferentes períodos e mantenha a consistência
            </p>
          </div>

          <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-gray-200">
            <Image
              src="/images/captura-20de-20tela-202025-12-29-20015333.png"
              alt="Calendário de hábitos com visualização semanal"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-balance">
            Pronto para transformar seus treinos em resultados?
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/90 text-pretty font-light">
            Junte-se a centenas de atletas que já estão usando o The Pace Planner para alcançar suas metas.
          </p>

          <Button
            asChild
            size="lg"
            className="text-lg h-16 px-12 bg-white hover:bg-white/90 text-black font-medium group"
          >
            <Link href={checkoutUrl} target="_blank" rel="noreferrer">
              Começar agora
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>

          <p className="text-sm text-white/60 mt-8">
            Acesso imediato • Notion template • Funciona no celular e desktop
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-gray-600">© 2026 The Pace Planning Club. Todos os direitos reservados.</div>
            {/* <div className="flex gap-8 text-sm text-gray-600">
              <a href="#" className="hover:text-black transition-colors">
                Termos
              </a>
              <a href="#" className="hover:text-black transition-colors">
                Privacidade
              </a>
              <a href="#" className="hover:text-black transition-colors">
                Contato
              </a>
            </div> */}
          </div>
        </div>
      </footer>
    </main>
  )
}
