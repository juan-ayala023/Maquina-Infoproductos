import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, AlertCircle, Loader2, ArrowRight, Check, Target } from 'lucide-react';
import { api } from '../lib/api';
import { STATUS } from '../lib/statusMap';
import Stepper from '../components/Stepper';

const PROMISE_MAX = 300;

const activityColor = (level) => {
  switch ((level || '').toLowerCase()) {
    case 'high': return 'text-green-400 bg-green-400/10 border-green-400/20';
    case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    case 'low': return 'text-white/40 bg-white/5 border-white/10';
    default: return 'text-zenix-blue bg-zenix-blue/10 border-zenix-blue/20';
  }
};

const SessionSelect = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedAdId, setSelectedAdId] = useState(null);
  const [promise, setPromise] = useState('');
  const [price, setPrice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const s = await api.sessions.get(id);
        if (cancelled) return;
        setSession(s);
        if (s.status !== STATUS.AWAITING_SELECTION) {
          if (s.status === STATUS.DONE) navigate(`/session/${id}/resultado`, { replace: true });
          else navigate(`/session/${id}/generando`, { replace: true });
          return;
        }
      } catch (e) {
        if (!cancelled) setError(e.message || 'No se pudo cargar la sesión');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id, navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAdId) {
      setSubmitError('Seleccioná un anuncio');
      return;
    }
    if (!promise.trim()) {
      setSubmitError('Escribí tu promesa');
      return;
    }
    setSubmitError(null);
    setSubmitting(true);
    try {
      await api.sessions.selectAd(id, {
        adCandidateId: selectedAdId,
        promise: promise.trim(),
        price: price.trim() || undefined,
      });
      navigate(`/session/${id}/generando`);
    } catch (err) {
      setSubmitError(err.message || 'No se pudo enviar la selección');
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-6 h-6 text-zenix-purple animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-8 max-w-2xl mx-auto"
      >
        <Stepper current={2} />
        <div className="glass-card p-6 border-red-500/30 bg-red-500/5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-red-400 uppercase tracking-wider">Error</p>
            <p className="text-xs text-white/60 mt-1">{error}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  const ads = session?.adCandidates || [];

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={onSubmit}
      className="p-8 max-w-6xl mx-auto"
    >
      <Stepper current={2} />

      <div className="text-center mb-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-zenix-purple/10 border border-zenix-purple/30 rounded-full mb-4"
        >
          <Target className="w-3 h-3 text-zenix-purple" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zenix-purple">
            {ads.length} {ads.length === 1 ? 'candidato detectado' : 'candidatos detectados'}
          </span>
        </motion.div>
        <h2 className="text-3xl md:text-4xl font-display font-bold uppercase text-white mb-3">
          Elegí tu anuncio base
        </h2>
        <p className="text-white/50 text-sm max-w-xl mx-auto">
          Estos anuncios están funcionando ahora en <span className="text-zenix-purple font-bold">{session?.niche}</span>. Elegí uno como referencia para tu producto.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {ads.map((ad, i) => {
          const selected = selectedAdId === ad.id;
          return (
            <motion.button
              key={ad.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedAdId(ad.id)}
              className={`glass-card p-6 text-left transition-all relative ${
                selected ? 'border-zenix-purple/60 bg-zenix-purple/[0.08] shadow-[0_0_40px_rgba(192,38,211,0.4)]' : ''
              }`}
            >
              {selected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-zenix-purple flex items-center justify-center shadow-[0_0_20px_rgba(192,38,211,0.6)]"
                >
                  <Check className="w-3.5 h-3.5 text-white" />
                </motion.div>
              )}

              <div className="flex items-start justify-between gap-3 mb-4">
                <h3 className="text-sm font-bold text-white leading-tight">{ad.estimatedProductName}</h3>
                {ad.activityLevel && (
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border whitespace-nowrap ${activityColor(ad.activityLevel)}`}>
                    {ad.activityLevel}
                  </span>
                )}
              </div>

              {ad.primaryCopy && (
                <p className="text-xs text-white/50 leading-relaxed line-clamp-5 mb-4">{ad.primaryCopy}</p>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-wider">
                  {ad.adFormat && <span>{ad.adFormat}</span>}
                  {ad.capturedAt && (
                    <>
                      <span>·</span>
                      <span>{new Date(ad.capturedAt).toLocaleDateString()}</span>
                    </>
                  )}
                </div>
                {ad.whatsappUrl && (
                  <a
                    href={ad.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-[10px] font-bold text-zenix-purple uppercase tracking-wider hover:text-zenix-blue transition-colors"
                  >
                    Ver <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-8 md:p-10 space-y-6 max-w-2xl mx-auto"
      >
        <div className="pb-6 border-b border-white/5">
          <h3 className="text-sm font-display font-bold uppercase tracking-widest text-white">Definí tu oferta</h3>
          <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mt-1">Esto guía la generación del producto</p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Promesa</label>
            <span className={`text-[10px] font-bold ${promise.length > PROMISE_MAX - 30 ? 'text-yellow-400' : 'text-white/30'}`}>
              {promise.length}/{PROMISE_MAX}
            </span>
          </div>
          <textarea
            value={promise}
            onChange={(e) => setPromise(e.target.value)}
            maxLength={PROMISE_MAX}
            rows={3}
            placeholder="Ej: Controla tu glucosa en 7 días con recetas simples y aprobadas por nutricionistas"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:border-zenix-purple/60 focus:outline-none focus:bg-white/[0.07] transition-all resize-none"
            disabled={submitting}
          />
        </div>

        <div>
          <label className="text-[10px] text-white/40 uppercase font-bold tracking-widest block mb-3">
            Precio <span className="text-white/20 normal-case tracking-normal">· opcional</span>
          </label>
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="R$ 99,00 · $47 USD"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:border-zenix-purple/60 focus:outline-none focus:bg-white/[0.07] transition-all"
            disabled={submitting}
          />
          <p className="text-[10px] text-white/30 mt-2">Si lo dejás vacío, se usa el default del país</p>
        </div>

        {submitError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 p-4 rounded-xl bg-red-500/5 border border-red-500/20"
          >
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-red-400">{submitError}</p>
          </motion.div>
        )}

        <button
          type="submit"
          disabled={submitting || !selectedAdId}
          className="btn-primary w-full disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {submitting ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Encolando pipeline</>
          ) : (
            <>Generar infoproducto <ArrowRight className="w-4 h-4" /></>
          )}
        </button>
      </motion.div>
    </motion.form>
  );
};

export default SessionSelect;
