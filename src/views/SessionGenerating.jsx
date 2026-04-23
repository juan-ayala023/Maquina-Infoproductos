import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, AlertCircle, RotateCcw, FileText, Image as ImageIcon, Check, Clock } from 'lucide-react';
import { usePollSession } from '../hooks/usePollSession';
import { STATUS, statusProgress } from '../lib/statusMap';
import Stepper from '../components/Stepper';

const AGENTS = [
  {
    key: 'producing',
    name: 'Agente 2 · Product Creator',
    desc: 'Generando estructura, módulos, bonos y PDF',
    icon: FileText,
    activeOn: STATUS.PRODUCING,
  },
  {
    key: 'ads',
    name: 'Agente 3 · Ad Generator',
    desc: 'Creando copies narrativos y 2 imágenes',
    icon: ImageIcon,
    activeOn: STATUS.GENERATING_ADS,
  },
];

const agentState = (agent, status) => {
  if (status === STATUS.DONE) return 'done';
  if (status === STATUS.FAILED) return 'failed';
  if (agent.activeOn === STATUS.PRODUCING) {
    if (status === STATUS.PRODUCING) return 'active';
    if (status === STATUS.GENERATING_ADS) return 'done';
    return 'pending';
  }
  if (agent.activeOn === STATUS.GENERATING_ADS) {
    if (status === STATUS.GENERATING_ADS) return 'active';
    return 'pending';
  }
  return 'pending';
};

const SessionGenerating = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { session, error, loading } = usePollSession(id);

  useEffect(() => {
    if (!session) return;
    if (session.status === STATUS.DONE) {
      navigate(`/session/${id}/resultado`, { replace: true });
    }
    if (session.status === STATUS.AWAITING_SELECTION) {
      navigate(`/session/${id}/seleccionar`, { replace: true });
    }
  }, [session, id, navigate]);

  if (loading && !session) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-6 h-6 text-zenix-purple animate-spin" />
      </div>
    );
  }

  if (session?.status === STATUS.FAILED) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8 max-w-2xl mx-auto"
      >
        <Stepper current={3} />
        <div className="glass-card p-10 border-red-500/30 bg-red-500/5">
          <div className="flex items-start gap-4 mb-8">
            <div className="p-3 bg-red-500/20 rounded-xl">
              <AlertCircle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-red-400 uppercase mb-2">Pipeline interrumpido</p>
              <p className="text-sm text-white/60 leading-relaxed">{session.errorMessage || 'Error desconocido en el procesamiento.'}</p>
            </div>
          </div>
          <button onClick={() => navigate('/')} className="btn-primary flex items-center gap-2">
            <RotateCcw className="w-4 h-4" /> Iniciar nueva sesión
          </button>
        </div>
      </motion.div>
    );
  }

  const status = session?.status || STATUS.PRODUCING;
  const progress = statusProgress[status] ?? 10;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 max-w-3xl mx-auto"
    >
      <Stepper current={3} />

      <div className="text-center mb-12">
        <div className="relative inline-block mb-8">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-zenix-purple/30 blur-2xl"
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="relative w-28 h-28 rounded-full bg-gradient-to-br from-zenix-purple via-[#D946EF] to-zenix-blue p-[2px]"
          >
            <div className="w-full h-full rounded-full bg-zenix-dark flex items-center justify-center">
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <Loader2 className="w-12 h-12 text-zenix-purple animate-spin" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        <p className="text-[10px] text-zenix-blue uppercase font-bold tracking-[0.3em] mb-3">{status}</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white uppercase mb-4">
          Construyendo tu producto
        </h2>
        <p className="text-white/50 max-w-md mx-auto text-sm leading-relaxed">
          La máquina está procesando — esto puede tardar 1-3 minutos. No cierres la pestaña.
        </p>
      </div>

      <div className="glass-card p-8 mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Progreso</span>
          <span className="text-[10px] text-zenix-purple font-bold">{progress}%</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-zenix-purple to-zenix-blue rounded-full relative overflow-hidden"
          >
            <motion.div
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />
          </motion.div>
        </div>
      </div>

      <div className="space-y-3">
        {AGENTS.map((agent, i) => {
          const state = agentState(agent, status);
          return (
            <motion.div
              key={agent.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-5 flex items-center gap-4 transition-all ${
                state === 'active' ? 'border-zenix-purple/50 shadow-[0_0_30px_rgba(192,38,211,0.2)]' : ''
              } ${state === 'pending' ? 'opacity-40' : ''}`}
            >
              <div className={`p-3 rounded-xl ${
                state === 'done' ? 'bg-green-500/20 text-green-400' :
                state === 'active' ? 'bg-zenix-purple/20 text-zenix-purple' :
                'bg-white/5 text-white/30'
              }`}>
                {state === 'done' ? (
                  <Check className="w-5 h-5" />
                ) : state === 'active' ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Clock className="w-5 h-5" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <agent.icon className="w-3.5 h-3.5 text-white/40" />
                  <p className="text-sm font-bold text-white">{agent.name}</p>
                </div>
                <p className="text-xs text-white/50">{agent.desc}</p>
              </div>

              <AnimatePresence>
                {state === 'active' && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full bg-zenix-purple/20 text-zenix-purple border border-zenix-purple/30"
                  >
                    En curso
                  </motion.span>
                )}
                {state === 'done' && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20"
                  >
                    Listo
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {error && (
        <p className="text-[10px] text-yellow-400/80 mt-6 uppercase tracking-wider text-center">
          Reconectando con el servidor…
        </p>
      )}
    </motion.div>
  );
};

export default SessionGenerating;
