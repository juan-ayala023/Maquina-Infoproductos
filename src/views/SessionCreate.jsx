import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, AlertCircle, Loader2, ArrowRight, Brain, Zap, Target, FileText } from 'lucide-react';
import { api } from '../lib/api';
import Stepper from '../components/Stepper';

const COUNTRIES = [
  { code: 'BR', label: 'Brasil', flag: '🇧🇷' },
  { code: 'US', label: 'Estados Unidos', flag: '🇺🇸' },
];

const FEATURES = [
  { icon: Brain, title: 'Investigación profunda', text: 'Agente 1 escanea anuncios virales en tu nicho' },
  { icon: FileText, title: 'Producto generado', text: 'Agente 2 crea el infoproducto en PDF listo para vender' },
  { icon: Target, title: 'Anuncios para Meta', text: 'Agente 3 produce copies narrativos + creatividades' },
];

const SessionCreate = () => {
  const navigate = useNavigate();
  const [niche, setNiche] = useState('');
  const [country, setCountry] = useState('BR');
  const [adLimit, setAdLimit] = useState(3);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!niche.trim()) {
      setError('Ingresá un nicho');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const session = await api.sessions.create({
        niche: niche.trim(),
        country,
        adLimit,
      });
      sessionStorage.setItem('zenix:lastSessionId', session.id);
      navigate(`/session/${session.id}/seleccionar`);
    } catch (err) {
      setError(err.message || 'No se pudo crear la sesión');
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-8 max-w-5xl mx-auto"
    >
      <Stepper current={1} />

      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-zenix-purple/10 border border-zenix-purple/30 rounded-full mb-6"
        >
          <Zap className="w-3 h-3 text-zenix-purple" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zenix-purple">Pipeline · 3 agentes IA</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-6xl font-display font-extrabold mb-4"
        >
          <span className="neon-text">Lanzá tu infoproducto</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-white/50 max-w-xl mx-auto leading-relaxed"
        >
          De idea a producto vendible en minutos — sin escribir, sin diseñar, sin frenarte.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
      >
        {FEATURES.map((f, i) => (
          <div key={i} className="glass-card p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-zenix-purple/10 text-zenix-purple rounded-lg">
                <f.icon className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-white">{f.title}</p>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">{f.text}</p>
          </div>
        ))}
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onSubmit={onSubmit}
        className="glass-card p-8 md:p-10 space-y-8 max-w-2xl mx-auto"
      >
        <div className="flex items-center gap-3 pb-6 border-b border-white/5">
          <div className="p-2 bg-zenix-purple/20 text-zenix-purple rounded-lg">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-display font-bold uppercase tracking-widest text-white">Configurá el lanzamiento</h2>
            <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mt-1">Tarda ~2 min en completarse</p>
          </div>
        </div>

        <div>
          <label className="text-[10px] text-white/40 uppercase font-bold tracking-widest block mb-3">Nicho</label>
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="diabetes · fitness · marketing digital · finanzas personales"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/20 focus:border-zenix-purple/60 focus:outline-none focus:bg-white/[0.07] transition-all"
            disabled={submitting}
          />
        </div>

        <div>
          <label className="text-[10px] text-white/40 uppercase font-bold tracking-widest block mb-3">Mercado</label>
          <div className="grid grid-cols-2 gap-3">
            {COUNTRIES.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => setCountry(c.code)}
                disabled={submitting}
                className={`flex items-center justify-center gap-3 px-4 py-4 rounded-xl border transition-all ${
                  country === c.code
                    ? 'bg-zenix-purple/15 border-zenix-purple/60 text-white shadow-[0_0_20px_rgba(192,38,211,0.2)]'
                    : 'bg-white/5 border-white/10 text-white/50 hover:border-white/30 hover:bg-white/[0.07]'
                }`}
              >
                <span className="text-xl">{c.flag}</span>
                <span className="text-xs font-bold uppercase tracking-widest">{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Anuncios candidatos a explorar</label>
            <span className="text-3xl font-display font-bold neon-text">{adLimit}</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={adLimit}
            onChange={(e) => setAdLimit(Number(e.target.value))}
            disabled={submitting}
            className="w-full accent-zenix-purple"
          />
          <div className="flex justify-between text-[9px] text-white/30 uppercase tracking-widest mt-2">
            <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 p-4 rounded-xl bg-red-500/5 border border-red-500/20"
          >
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-red-400">{error}</p>
          </motion.div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {submitting ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Iniciando pipeline</>
          ) : (
            <>Lanzar pipeline <ArrowRight className="w-4 h-4" /></>
          )}
        </button>

        <p className="text-[10px] text-white/30 text-center uppercase tracking-widest">
          Síncrono · bloquea hasta tener candidatos
        </p>
      </motion.form>
    </motion.div>
  );
};

export default SessionCreate;
