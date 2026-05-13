import { motion } from 'framer-motion';
import { ArrowRight, Zap, Code, Rocket } from 'lucide-react';

export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-czanix-secondary">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-czanix-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-white/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
            <Zap className="w-4 h-4 text-czanix-primary" />
            <span className="text-sm font-medium tracking-wide text-gray-300">Astro 5.0 + Tailwind V4 + React</span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight"
          >
            A velocidade do Astro.<br />
            A precisão da <span className="text-transparent bg-clip-text bg-gradient-to-r from-czanix-primary to-blue-400">Czanix.</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Zero Virtual DOM no first load. Hidratação parcial apenas quando necessário.
            O boilerplate definitivo para Landing Pages que cravam 100/100 no Lighthouse.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-100 transition-all duration-300">
              Começar agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center gap-2 px-8 py-4 bg-transparent border border-white/20 rounded-full font-semibold hover:bg-white/5 transition-all duration-300">
              <Code className="w-5 h-5" />
              Ler Documentação
            </button>
          </motion.div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {[
            { title: 'Zero JS Default', desc: 'Componentes renderizam HTML estático por padrão, garantindo performance extrema.' },
            { title: 'Island Architecture', desc: 'Hidrate componentes React isolados apenas quando eles entram em tela (visible).' },
            { title: 'Tailwind V4', desc: 'A nova engine de CSS, sem arquivos de config complexos, nativa e absurdamente rápida.' },
          ].map((feature, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-czanix-accent/50 border border-white/5 hover:border-white/10 transition-colors">
              <Rocket className="w-6 h-6 text-czanix-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
