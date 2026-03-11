import { AlertCircle, TrendingUp, CheckCircle, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const Index = () => {
  const ctaLink = "https://metodo-anti-divida30d.netlify.app/";

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="border-b border-gray-200"
      >
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <span className="text-sm font-bold tracking-widest text-gray-900 uppercase">
            Investigação Financeira
          </span>
          <span className="text-sm text-gray-500">08 de março de 2026</span>
        </div>
      </motion.header>

      <article className="max-w-4xl mx-auto px-4 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-8"
        >
          <span className="inline-block px-3 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-full mb-4">
            REPORTAGEM ESPECIAL
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Você faz tudo certo com o dinheiro… então por que nunca sobra?
          </h1>
          <img
            src="/images/hero-financial.jpg"
            alt="Pessoa preocupada analisando contas e finanças pessoais em uma mesa"
            className="w-full rounded-lg mb-6"
            loading="eager"
            width="800"
            height="450"
          />
          <p className="text-gray-600 text-lg">
            Uma análise recente revelou o padrão financeiro invisível que mantém milhares de pessoas presas no mesmo ciclo — mesmo trabalhando, economizando e tentando se organizar...
          </p>
        </motion.div>

        <div className="w-full h-1 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 mb-12" />

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <AnimatedSection>
            <p className="text-xl leading-relaxed text-gray-800 mb-6">
              Se você já acordou de madrugada pensando nas contas que vencem amanhã...
            </p>
            <p className="text-xl leading-relaxed text-gray-800 mb-6">
              Se já evitou abrir o app do banco por medo do que poderia encontrar...
            </p>
            <p className="text-xl leading-relaxed text-gray-800 mb-8">
              <strong>Isso não acontece porque você é ruim com dinheiro.</strong>
            </p>
          </AnimatedSection>

          {/* Callout */}
          <AnimatedSection>
            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 my-8">
              <p className="text-gray-800 font-medium">
                Ninguém nunca te ensinou que o verdadeiro problema não é quanto você ganha — é a ausência de um sistema financeiro pessoal funcionando no seu dia a dia.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <p className="text-gray-700 leading-relaxed mb-6">
              Durante meses, nossa equipe investigou dezenas de casos de pessoas que viviam no ciclo interminável de dívidas, contas atrasadas e ansiedade financeira constante.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">O que descobrimos foi surpreendente.</p>
          </AnimatedSection>

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">O erro que você não consegue ver</h2>
            <p className="text-gray-700 leading-relaxed mb-6">Você fez tudo certo. Tentou:</p>
          </AnimatedSection>

          <AnimatedSection>
            <ul className="space-y-3 mb-8 list-none pl-0">
              {[
                "Cortar gastos e economizar (mas a dívida não diminuiu)",
                "Ganhar mais dinheiro (e mesmo assim continuar no vermelho)",
                "Fazer planilhas e acompanhar gastos (que nunca funcionaram de verdade)",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                  className="flex items-start"
                >
                  <AlertCircle className="w-5 h-5 text-red-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </motion.li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection>
            <p className="text-gray-700 leading-relaxed mb-6">E ainda assim, você continua preso no mesmo lugar.</p>
            <p className="text-gray-700 leading-relaxed mb-8">
              <strong>O problema não é sua força de vontade. O erro está em um lugar que você nunca olhou.</strong>
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">A descoberta que Carla fez por acidente</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Carla é como você: 34 anos, trabalha em escritório, ganha um salário mediano.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Mas tinha um problema que ninguém conseguia resolver. Cada mês era a mesma luta: contas acumulando, cartão de crédito estourado, aquele pânico quando notificação do banco aparecia no celular.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              "Eu fazia tudo certo," ela confessa. "Cortei gastos, tentei economizar... mas algo estava errado que eu não conseguia ver."
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Ela passou anos assim. Envergonhada. Sentindo-se incompetente. Vendo amigos e familiares conseguirem manter as contas em dia enquanto ela afundava.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              <strong>Até que descobriu o erro que estava cometendo.</strong>
            </p>
          </AnimatedSection>

          {/* Quote */}
          <AnimatedSection>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-8">
              <p className="text-gray-800 font-medium mb-3">
                "No momento que entendi o erro, tudo fez sentido. Eu estava cometendo o mesmo erro que a maioria dos brasileiros comete sem nem saber."
              </p>
              <p className="text-gray-600 text-sm">— Carla M., 34 anos</p>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">O erro que está te mantendo preso</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Depois de investigar dezenas de casos como o de Carla, descobrimos algo alarmante:
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>A maioria das pessoas está cometendo um erro estrutural na forma como organiza seu dinheiro.</strong>
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Esse erro não está em quanto você gasta. Está em como você gasta. E mais importante: está na ordem errada em que você paga suas contas.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Uma vez que você identifica e corrige esse erro, tudo muda. Pessoas que estavam desesperadas começam a respirar. Aquele aperto no peito quando abre o app do banco desaparece. A sensação de controle volta.
            </p>
          </AnimatedSection>

          {/* Method Steps */}
          <AnimatedSection>
            <div className="bg-gray-50 rounded-lg p-8 my-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <TrendingUp className="w-6 h-6 mr-3 text-green-600" />
                Como o Método Anti-Dívida 30D corrige o erro
              </h3>
              <div className="space-y-6">
                {[
                  { num: "1", title: "Identificar o Erro", desc: "Descubra exatamente qual é o erro estrutural que está mantendo você preso (dica: está na ordem de pagamento)" },
                  { num: "2", title: "Reordenar suas contas", desc: "Reorganize o que você paga primeiro, segundo, terceiro — a sequência certa que muda tudo" },
                  { num: "3", title: "Recuperar o controle", desc: "Nos primeiros 30 dias, você sentirá a diferença no fluxo do seu dinheiro" },
                  { num: "4", title: "Manter o padrão", desc: "Depois de 30 dias, o novo padrão se torna automático. Você nunca mais volta ao caos." },
                ].map((step, i) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.12 }}
                    className="flex items-start"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-700 font-bold">{step.num}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{step.title}</h4>
                      <p className="text-gray-600">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">
              "Eu finalmente entendi para onde meu dinheiro ia"
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              O que chamou nossa atenção não foram resultados mirabolantes ou promessas impossíveis.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Foi algo muito mais profundo: <strong>a sensação de alívio e controle que as pessoas relataram já nos primeiros dias.</strong>
            </p>
          </AnimatedSection>

          {/* Testimonials */}
          <div className="space-y-6 my-10">
            {[
              { text: "Foi a primeira vez que consegui respirar financeiramente. Não foi mágica. Foi clareza.", author: "Roberto S." },
              { text: "Entendi finalmente para onde meu dinheiro ia. Parece óbvio, mas ninguém nunca me mostrou isso de forma tão simples.", author: "Ana Paula L." },
              { text: "Passei anos achando que era incompetente. Na verdade, eu só não tinha um sistema.", author: "Marcelo T." },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="border-l-4 border-green-500 pl-6 py-2"
              >
                <p className="text-gray-700 italic mb-2">"{t.text}"</p>
                <p className="text-gray-500 text-sm">— {t.author}</p>
              </motion.div>
            ))}
          </div>

          {/* Before x After */}
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Antes × Depois</h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8 my-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-red-50 rounded-lg p-6"
            >
              <h3 className="font-bold text-red-900 mb-4">Antes do Método</h3>
              <ul className="space-y-3 text-gray-700 list-none pl-0">
                {[
                  "Ansiedade ao abrir o app do banco",
                  "Dinheiro sumindo sem explicação",
                  "Sempre no vermelho antes do fim do mês",
                  "Sensação de estar sempre atrasado",
                  "Vergonha e culpa constantes",
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-green-50 rounded-lg p-6"
            >
              <h3 className="font-bold text-green-900 mb-4">Depois do Método</h3>
              <ul className="space-y-3 text-gray-700 list-none pl-0">
                {[
                  "Clareza total sobre seu dinheiro",
                  "Controle real do fluxo de caixa",
                  "Contas pagas em dia sem aperto",
                  "Sensação de tranquilidade financeira",
                  "Confiança para tomar decisões",
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">
              Por que isso não é divulgado amplamente?
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">Essa foi nossa primeira pergunta.</p>
            <p className="text-gray-700 leading-relaxed mb-6">
              A resposta é simples e desconfortável: <strong>não é lucrativo para bancos e financeiras que você tenha controle financeiro real.</strong>
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Quanto mais perdido você está, mais taxas paga. Mais juros. Mais refinanciamentos.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              O sistema financeiro foi desenhado para te manter exatamente onde você está.
            </p>
          </AnimatedSection>

          {/* Dark CTA block */}
          <AnimatedSection>
            <div className="bg-gray-900 text-white rounded-lg p-8 my-12">
              <h3 className="text-2xl font-bold mb-4">E se você pudesse mudar isso nos próximos 30 dias?</h3>
              <p className="text-gray-300 mb-6">
                Não estamos falando de ficar rico. Estamos falando de algo muito mais valioso:{" "}
                <strong className="text-white">ter controle, clareza e tranquilidade financeira.</strong>
              </p>
              <p className="text-gray-300">
                Acordar sem aquele aperto no peito. Abrir o app do banco sem medo. Saber exatamente para onde seu dinheiro vai.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">
              O material foi disponibilizado online
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Depois de meses documentando como o Método Anti-Dívida 30D funciona na prática, o material completo foi estruturado e disponibilizado para acesso imediato.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Não é teoria acadêmica. É um passo a passo prático, direto, que qualquer pessoa pode começar a aplicar hoje — mesmo sem conhecimento financeiro prévio.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="flex items-start bg-blue-50 rounded-lg p-6 my-8">
              <Clock className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
              <div>
                <p className="text-gray-800 font-medium mb-2">O acesso está disponível de forma imediata</p>
                <p className="text-gray-600">
                  Você pode começar a aplicar o protocolo ainda hoje e ver os primeiros sinais de controle já nos próximos dias.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <p className="text-gray-700 leading-relaxed mb-8">
              A questão agora é simples:{" "}
              <strong>você quer continuar vivendo no caos financeiro ou quer finalmente ter controle sobre seu dinheiro?</strong>
            </p>
          </AnimatedSection>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 mb-12"
        >
          <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-10 text-center text-white shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              🔥 Descubra como sair das dívidas em 30 dias
            </h2>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Você só precisa entender isso antes de tentar economizar novamente
            </p>
            <a
              href={ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white text-green-700 font-bold px-8 py-4 rounded-full text-lg hover:bg-green-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Quero ver o Método Anti-Dívida agora →
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <p className="text-green-100 text-sm mt-6">Acesso imediato • Comece hoje</p>
          </div>

          <a
            href={ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-8 rounded-lg overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105 max-w-sm mx-auto"
          >
            <img
              src="/images/metodo-anti-divida.png"
              alt="Método Anti-Dívida 30D - Material completo para organização financeira"
              className="w-full h-auto"
              loading="lazy"
              width="800"
              height="450"
            />
          </a>
        </motion.div>

        {/* Footer */}
        <div className="border-t border-gray-200 pt-8 mt-12 text-center">
          <p className="text-gray-500 text-sm">© 2026 Investigação Financeira. Reportagem especial.</p>
        </div>
      </article>

      {/* Floating CTA */}
      <motion.a
        href={ctaLink}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="fixed bottom-8 right-8 bg-green-600 text-white p-4 rounded-full shadow-2xl hover:bg-green-700 transition-all transform hover:scale-110 z-40 flex items-center justify-center"
        aria-label="Acessar método"
      >
        <ArrowRight className="w-6 h-6" />
      </motion.a>
    </div>
  );
};

export default Index;
