/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  ShieldCheck, 
  Home, 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Phone, 
  Mail, 
  Scale,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

const WHATSAPP_LINK = "https://api.whatsapp.com/send?phone=5521993931759";
const INSTAGRAM_LINK = "https://www.instagram.com/dra.jessicanascimento?igsh=MTRhbnY4MGdwc3ZjYg%3D%3D&utm_source=qr";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Scale className={`w-8 h-8 ${isScrolled ? 'text-petrol' : 'text-white'}`} />
          <span className={`text-xl font-serif font-bold tracking-tight ${isScrolled ? 'text-petrol' : 'text-white'}`}>
            Jessica Nascimento <span className="font-light italic text-gold">Advocacia</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#processo" className={`text-sm font-medium hover:text-gold transition-colors ${isScrolled ? 'text-petrol' : 'text-white'}`}>O Processo</a>
          <a href="#sobre" className={`text-sm font-medium hover:text-gold transition-colors ${isScrolled ? 'text-petrol' : 'text-white'}`}>Sobre</a>
          <a href="#servicos" className={`text-sm font-medium hover:text-gold transition-colors ${isScrolled ? 'text-petrol' : 'text-white'}`}>Serviços</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp py-2 px-6 text-sm">
            <FaWhatsapp size={16} />
            Fale Agora
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className={isScrolled ? 'text-petrol' : 'text-white'} /> : <Menu className={isScrolled ? 'text-petrol' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#processo" onClick={() => setIsMenuOpen(false)} className="text-petrol font-medium">O Processo</a>
            <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="text-petrol font-medium">Sobre</a>
            <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="text-petrol font-medium">Serviços</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
              <FaWhatsapp size={20} />
              WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-petrol/85 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-paper"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl text-white font-bold leading-[1.1] mb-6">
            O seu imóvel merece <span className="italic text-gold">segurança jurídica.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-10 mx-auto max-w-2xl">
            Regularize sua propriedade através da Usucapião e garanta a valorização e a tranquilidade que sua família precisa. Atendimento humano, técnico e focado em resultados reais.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold text-lg px-10">
              <FaWhatsapp size={24} />
              Consultar Especialista
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      title: "Análise Documental",
      description: "Avaliamos toda a documentação e o histórico da posse para identificar a melhor estratégia de regularização.",
      icon: <FileText />
    },
    {
      number: "02",
      title: "Protocolo Estratégico",
      description: "Iniciamos o processo judicial ou extrajudicial com foco em agilidade e segurança jurídica total.",
      icon: <Home />
    },
    {
      number: "03",
      title: "Título de Propriedade",
      description: "Finalizamos com o registro no Cartório de Imóveis, transformando sua posse em propriedade definitiva.",
      icon: <ShieldCheck />
    }
  ];

  return (
    <section id="processo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold font-bold uppercase tracking-[0.2em] text-sm mb-4">O Caminho para a Propriedade</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-petrol mb-6">Regularização em 3 Passos</h3>
          <p className="text-petrol/60 max-w-2xl mx-auto text-lg">
            Descomplicamos o jurídico para que você entenda exatamente como transformaremos sua situação atual em um patrimônio seguro.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 md:p-10 rounded-3xl bg-paper border border-petrol/5 relative overflow-hidden group flex flex-col items-center text-center md:items-start md:text-left"
            >
              <div className="text-5xl md:text-6xl font-serif font-bold text-petrol/5 group-hover:text-gold/20 transition-colors mb-6 md:mb-0 md:absolute md:top-0 md:right-0 md:p-8">
                {step.number}
              </div>
              
              <div className="flex flex-row items-center justify-center gap-3 mb-4 md:flex-col md:items-start md:gap-8 md:mb-8">
                <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-petrol/5 flex items-center justify-center text-petrol group-hover:bg-gold group-hover:text-white transition-all duration-300 shrink-0">
                  {React.cloneElement(step.icon as React.ReactElement, { className: "w-5 h-5 md:w-8 md:h-8" })}
                </div>
                <h4 className="text-2xl md:text-3xl font-bold text-petrol text-center md:text-left">{step.title}</h4>
              </div>

              <p className="text-petrol/70 leading-relaxed text-sm md:text-base">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <FaWhatsapp size={20} />
            Quero iniciar minha regularização
          </a>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 bg-paper">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[45%_1fr] gap-16 items-center">
        <div className="relative max-w-md mx-auto lg:max-w-none">
          <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] md:aspect-[4/5] lg:aspect-auto lg:h-[600px]">
            <img 
              src="https://lh3.googleusercontent.com/d/1e1tRNOsv9CMw6FWKEZOGTQKtYVkvVAwA" 
              alt="Dra. Jessica Nascimento" 
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 p-8 bg-white rounded-2xl shadow-xl border border-petrol/5 hidden md:block">
            <p className="text-gold font-serif italic text-2xl mb-1">"Compromisso com o seu patrimônio."</p>
            <p className="text-petrol/60 text-sm font-medium">— Dra. Jessica Nascimento</p>
          </div>
        </div>

        <div className="text-center lg:text-left">
          <h2 className="text-gold font-bold uppercase tracking-[0.2em] text-sm mb-4">A Especialista</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-petrol mb-8">Dra. Jessica Nascimento</h3>
          <div className="space-y-6 text-petrol/80 text-lg leading-relaxed">
            <p>
              Com mais de 10 anos de atuação no Direito Imobiliário, desenvolvi uma prática sólida e estratégica na solução de demandas relacionadas a imóveis, com foco especial em usucapião e regularização imobiliária.
            </p>
            <p>
              Sou pós-graduada em Direito Imobiliário e Notarial e concentro grande parte da minha atuação profissional nesse segmento, oferecendo orientação técnica segura e personalizada para cada caso.
            </p>
            <p>
              Nosso objetivo é proporcionar soluções rápidas, eficazes e juridicamente seguras para conflitos imobiliários, sempre com uma abordagem estratégica e transparente.
            </p>
            <p>
              Questões envolvendo imóveis fazem parte da realidade de milhares de pessoas — e ao longo dos anos já auxiliamos e solucionamos centenas de situações nessa área, garantindo segurança jurídica e tranquilidade aos nossos clientes.
            </p>
            <ul className="space-y-4 pt-4">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-gold w-6 h-6" />
                <span>Pós-graduada em Direito Imobiliário e Notarial</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-gold w-6 h-6" />
                <span>Membro da Comissão de Direito Imobiliário</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-gold w-6 h-6" />
                <span>Especialista em Usucapião Extrajudicial</span>
              </li>
            </ul>
          </div>
          <div className="mt-10">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-gold">
              Falar diretamente com a Dra. Jessica
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    { title: "Usucapião Judicial e Extrajudicial", desc: "Regularização da posse através do tempo de ocupação." },
    { title: "Inventários e Partilhas", desc: "Resolução de heranças com foco em imóveis e agilidade." },
    { title: "Contratos Imobiliários", desc: "Elaboração e análise de contratos de compra, venda e locação." },
    { title: "Regularização de Loteamentos", desc: "Soluções para áreas urbanas e rurais sem registro individual." },
    { title: "Assessoria em Leilões", desc: "Segurança total na arrematação de imóveis em leilão." },
    { title: "Distratos Imobiliários", desc: "Recuperação de valores em rescisões de contratos com construtoras." }
  ];

  return (
    <section id="servicos" className="py-24 bg-petrol text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
          <div className="max-w-2xl mx-auto md:mx-0">
            <h2 className="text-gold font-bold uppercase tracking-[0.2em] text-sm mb-4">Nossas Soluções</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Especialidade em cada detalhe do Direito Imobiliário</h3>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-default text-center md:text-left">
              <h4 className="text-xl font-bold mb-3 text-gold">{s.title}</h4>
              <p className="text-white/60 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onPrivacyClick, onTermsClick }: { onPrivacyClick?: () => void, onTermsClick?: () => void }) => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-petrol/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Scale className="w-8 h-8 text-petrol" />
              <span className="text-2xl font-serif font-bold tracking-tight text-petrol">
                Jessica Nascimento <span className="font-light italic text-gold">Advocacia</span>
              </span>
            </div>
            <div className="text-petrol/60 max-w-md mb-8 text-lg space-y-4">
              <p>
                Escritório jurídico com atuação focada em Direito Imobiliário e processos de regularização de bens imóveis, oferecendo suporte estratégico e soluções eficientes para cada caso.
              </p>
              <p>
                Sob a responsabilidade da Dra. Jessica Nascimento, pós-graduada em Direito Imobiliário e Notarial, o escritório presta assessoria completa na análise, prevenção e resolução de questões imobiliárias, sempre com atendimento personalizado e segurança jurídica.
              </p>
              <p>
                Atendimento em todo o Brasil, de forma digital e presencial, garantindo praticidade, agilidade e excelência no acompanhamento das demandas.
              </p>
            </div>
            <div className="flex gap-4">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-petrol/5 flex items-center justify-center text-petrol hover:bg-gold hover:text-white transition-all">
                <FaWhatsapp size={20} />
              </a>
              <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-petrol/5 flex items-center justify-center text-petrol hover:bg-gold hover:text-white transition-all">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-petrol/5 flex items-center justify-center text-petrol hover:bg-gold hover:text-white transition-all">
                <ShieldCheck className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-bold text-petrol mb-6 uppercase tracking-widest text-sm text-center md:text-left">Links Rápidos</h5>
            <ul className="space-y-4 text-petrol/60">
              <li><a href="#processo" className="hover:text-gold transition-colors">O Processo</a></li>
              <li><a href="#sobre" className="hover:text-gold transition-colors">Sobre a Dra. Jessica Nascimento</a></li>
              <li><a href="#servicos" className="hover:text-gold transition-colors">Serviços</a></li>
              <li><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Consultoria Online</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-petrol mb-6 uppercase tracking-widest text-sm text-center md:text-left">Contato</h5>
            <ul className="space-y-4 text-petrol/60">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                <span>R. Dr. Borman, 6 - Sala 102 - Centro, Niterói - RJ, 24020-320</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>(21) 99393-1759</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span>jessica.nascimentoadv@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-petrol/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-petrol/40">
          <p>© {new Date().getFullYear()} Jessica Nascimento Advocacia. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <button onClick={onPrivacyClick} className="hover:text-gold transition-colors">Privacidade</button>
            <button onClick={onTermsClick} className="hover:text-gold transition-colors">Termos de Uso</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  useEffect(() => {
    if (showPrivacy || showTerms) {
      window.scrollTo(0, 0);
    }
  }, [showPrivacy, showTerms]);

  if (showPrivacy) {
    return (
      <div className="min-h-screen selection:bg-gold/30 selection:text-petrol">
        <Navbar />
        <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="prose prose-petrol max-w-none"
          >
            <h1 className="text-4xl font-bold mb-8 text-petrol">Política de Privacidade</h1>
            <div className="space-y-6 text-petrol/80 leading-relaxed">
              <p>
                A sua privacidade é importante para nós. É política da Dra. Jessica Nascimento Advocacia respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site.
              </p>
              
              <h2 className="text-2xl font-bold mt-8 text-petrol">1. Coleta de Informações</h2>
              <p>
                Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
              </p>

              <h2 className="text-2xl font-bold mt-8 text-petrol">2. Uso das Informações</h2>
              <p>
                Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei. As informações coletadas são utilizadas exclusivamente para o contato profissional e prestação dos serviços jurídicos solicitados.
              </p>

              <h2 className="text-2xl font-bold mt-8 text-petrol">3. Retenção de Dados</h2>
              <p>
                Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, os protegemos dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.
              </p>

              <h2 className="text-2xl font-bold mt-8 text-petrol">4. Seus Direitos</h2>
              <p>
                Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados. O uso continuado de nosso site será considerado como aceitação de nossas práticas em torno de privacidade e informações pessoais.
              </p>

              <h2 className="text-2xl font-bold mt-8 text-petrol">5. Contato</h2>
              <p>
                Se você tiver alguma dúvida sobre como lidamos com dados do usuário e informações pessoais, entre em contato conosco através do e-mail: jessica.nascimentoadv@gmail.com.
              </p>
            </div>
            <button 
              onClick={() => setShowPrivacy(false)}
              className="mt-12 inline-flex items-center gap-2 text-gold font-bold hover:underline"
            >
              <ArrowRight className="rotate-180" /> Voltar para a página inicial
            </button>
          </motion.div>
        </main>
        <Footer onPrivacyClick={() => setShowPrivacy(true)} onTermsClick={() => { setShowPrivacy(false); setShowTerms(true); }} />
      </div>
    );
  }

  if (showTerms) {
    return (
      <div className="min-h-screen selection:bg-gold/30 selection:text-petrol">
        <Navbar />
        <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="prose prose-petrol max-w-none"
          >
            <h1 className="text-4xl font-bold mb-8 text-petrol">Termos de Uso</h1>
            <div className="space-y-6 text-petrol/80 leading-relaxed">
              <p>
                Ao acessar o site da Dra. Jessica Nascimento Advocacia, você concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis.
              </p>
              
              <h2 className="text-2xl font-bold mt-8 text-petrol">1. Uso de Licença</h2>
              <p>
                É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site, apenas para visualização transitória pessoal e não comercial. Esta é a concessão de uma licença, não uma transferência de título.
              </p>

              <h2 className="text-2xl font-bold mt-8 text-petrol">2. Isenção de Responsabilidade</h2>
              <p>
                Os materiais no site são fornecidos 'como estão'. A Dra. Jessica Nascimento Advocacia não oferece garantias, expressas ou implícitas, e, por este meio, isenta e nega todas as outras garantias, incluindo, sem limitação, garantias implícitas ou condições de comercialização, adequação a um fim específico ou não violação de propriedade intelectual ou outra violação de direitos.
              </p>

              <h2 className="text-2xl font-bold mt-8 text-petrol">3. Limitações</h2>
              <p>
                Em nenhum caso a Dra. Jessica Nascimento Advocacia ou seus fornecedores serão responsáveis por quaisquer danos (incluindo, sem limitação, danos por perda de dados ou lucro ou devido a interrupção dos negócios) decorrentes do uso ou da incapacidade de usar os materiais no site.
              </p>

              <h2 className="text-2xl font-bold mt-8 text-petrol">4. Precisão dos Materiais</h2>
              <p>
                Os materiais exibidos no site podem incluir erros técnicos, tipográficos ou fotográficos. Não garantimos que qualquer material em seu site seja preciso, completo ou atual. Podemos fazer alterações nos materiais contidos em seu site a qualquer momento, sem aviso prévio.
              </p>

              <h2 className="text-2xl font-bold mt-8 text-petrol">5. Links</h2>
              <p>
                O escritório não analisou todos os sites vinculados ao seu site e não é responsável pelo conteúdo de nenhum site vinculado. A inclusão de qualquer link não implica endosso pelo escritório do site. O uso de qualquer site vinculado é por conta e risco do usuário.
              </p>
            </div>
            <button 
              onClick={() => setShowTerms(false)}
              className="mt-12 inline-flex items-center gap-2 text-gold font-bold hover:underline"
            >
              <ArrowRight className="rotate-180" /> Voltar para a página inicial
            </button>
          </motion.div>
        </main>
        <Footer onPrivacyClick={() => { setShowTerms(false); setShowPrivacy(true); }} onTermsClick={() => setShowTerms(true)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen selection:bg-gold/30 selection:text-petrol">
      <Navbar />
      <main>
        <Hero />
        <ProcessSection />
        <AboutSection />
        <ServicesSection />
        
        {/* Final CTA Section */}
        <section className="py-24 bg-paper relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-4xl md:text-5xl font-bold text-petrol mb-8">
                Não deixe a insegurança jurídica ameaçar o seu <span className="italic text-gold">patrimônio.</span>
              </h3>
              <p className="text-xl text-petrol/60 mb-12">
                Clique no botão abaixo e fale agora mesmo com uma especialista para entender a situação do seu imóvel.
              </p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-lg py-4 px-8 md:text-xl md:py-5 md:px-12">
                <span className="text-[24px] md:text-[28px] leading-none flex items-center justify-center">
                  <FaWhatsapp />
                </span>
                Falar com Especialista no WhatsApp
              </a>
            </motion.div>
          </div>
          
          {/* Background Decorative */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none">
            <Scale className="w-full h-full text-petrol" />
          </div>
        </section>
      </main>
      <Footer onPrivacyClick={() => setShowPrivacy(true)} onTermsClick={() => setShowTerms(true)} />
    </div>
  );
}
