import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, FileText, Gift, Image as ImageIcon, Loader2, AlertCircle, Plus, Tag, Code2, CheckCircle2 } from 'lucide-react';
import { api } from '../lib/api';
import { STATUS } from '../lib/statusMap';
import Stepper from '../components/Stepper';

const stageColor = {
  problem: 'text-red-400 bg-red-400/10 border-red-400/20',
  agitation: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  solution: 'text-zenix-blue bg-zenix-blue/10 border-zenix-blue/20',
  'happy-end': 'text-green-400 bg-green-400/10 border-green-400/20',
};

// Normaliza productOutput aceptando ambos shapes: detallado (con .structure) y plano
const normalizeProduct = (product) => {
  if (!product) return null;
  const s = product.structure || {};
  return {
    productName: s.productName || product.title || product.productName,
    mainOffer: s.mainOffer || product.mainOffer,
    introduction: s.introduction || product.introduction,
    audienceProfile: s.audienceProfile || product.audienceProfile,
    modules: s.modules || product.modules || [],
    bonusesStructured: s.bonuses || (Array.isArray(product.bonuses) && product.bonuses[0]?.title ? product.bonuses : null),
    bonusesSimple: Array.isArray(product.bonuses) && typeof product.bonuses[0] !== 'object' ? product.bonuses : null,
    price: product.price,
    pdfUrl: product.pdfUrl,
    bonusPdfUrls: product.bonusPdfUrls || [],
    language: s.language || product.language,
  };
};

// Normaliza adOutput aceptando ambos shapes
const normalizeAd = (ad) => {
  if (!ad) return null;
  const set = ad.adSet || ad;
  return {
    copies: set.copies || [],
    images: set.images || [],
    hooks: set.hooks || [],
    productName: set.productName,
    niche: set.niche,
  };
};

const SessionResult = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showRaw, setShowRaw] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const s = await api.sessions.get(id);
        if (cancelled) return;
        if (s.status !== STATUS.DONE) {
          navigate(`/session/${id}/generando`, { replace: true });
          return;
        }
        setSession(s);
      } catch (e) {
        if (!cancelled) setError(e.message || 'No se pudo cargar la sesión');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-6 h-6 text-zenix-purple animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 max-w-2xl mx-auto">
        <div className="glass-card p-6 border-red-500/30 bg-red-500/5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-white/60">{error}</p>
        </div>
      </div>
    );
  }

  const product = normalizeProduct(session?.productOutput);
  const ad = normalizeAd(session?.adOutput);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8 max-w-6xl mx-auto"
    >
      <Stepper current={4} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full mb-4"
        >
          <CheckCircle2 className="w-3 h-3 text-green-400" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-green-400">Pipeline completado</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl md:text-4xl font-display font-bold uppercase text-white mb-3 max-w-3xl mx-auto leading-tight"
        >
          {product?.productName || ad?.productName || 'Tu infoproducto está listo'}
        </motion.h2>
        <p className="text-white/40 text-sm">Descargá el PDF, las creatividades y los copies abajo</p>
      </motion.div>

      <div className="flex items-center justify-end gap-3">
        <button
          onClick={() => setShowRaw((v) => !v)}
          className="flex items-center gap-2 px-4 py-2 glass-card text-[10px] font-bold text-white/60 uppercase hover:text-white transition-all"
        >
          <Code2 className="w-3 h-3" /> {showRaw ? 'Ocultar' : 'Ver'} JSON
        </button>
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-4 py-2 glass-card text-[10px] font-bold text-white/60 uppercase hover:text-white transition-all"
        >
          <Plus className="w-3 h-3" /> Nueva sesión
        </button>
      </div>

      {product && (
        <section className="glass-card p-8 space-y-6">
          <div className="flex items-center gap-3 pb-6 border-b border-white/5">
            <div className="p-2 bg-zenix-purple/20 text-zenix-purple rounded-lg">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-display font-bold uppercase tracking-widest text-white">Producto</h3>
          </div>

          {product.mainOffer && (
            <div>
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-2">Oferta principal</p>
              <p className="text-white/80 leading-relaxed">{product.mainOffer}</p>
            </div>
          )}

          {product.introduction && (
            <div>
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-2">Introducción</p>
              <p className="text-white/70 leading-relaxed text-sm whitespace-pre-wrap">{product.introduction}</p>
            </div>
          )}

          {product.price && (
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-zenix-purple" />
              <span className="text-2xl font-display font-bold text-white">{product.price}</span>
            </div>
          )}

          {product.audienceProfile && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white/3 rounded-xl border border-white/5">
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-2">Audiencia</p>
                <p className="text-xs text-white/80">{product.audienceProfile.targetAudience}</p>
              </div>
              <div className="p-4 bg-white/3 rounded-xl border border-white/5">
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-2">Dolor</p>
                <p className="text-xs text-white/80">{product.audienceProfile.mainPain}</p>
              </div>
              <div className="p-4 bg-white/3 rounded-xl border border-white/5">
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-2">Beneficio</p>
                <p className="text-xs text-white/80">{product.audienceProfile.mainBenefit}</p>
              </div>
            </div>
          )}

          {product.modules.length > 0 && (
            <div>
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-3">Módulos</p>
              <div className="space-y-2">
                {product.modules.map((m, i) => (
                  <details key={i} className="group bg-white/3 rounded-xl border border-white/5 overflow-hidden">
                    <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-bold text-white">{i + 1}. {m.title}</span>
                      {m.items?.length > 0 && (
                        <span className="text-[10px] text-white/30">{m.items.length} temas</span>
                      )}
                    </summary>
                    <div className="p-4 pt-0 border-t border-white/5 space-y-3">
                      {m.description && <p className="text-xs text-white/50 leading-relaxed">{m.description}</p>}
                      {m.items?.map((item, j) => (
                        <div key={j} className="pl-3 border-l border-zenix-purple/30">
                          <p className="text-xs font-bold text-white/80">{item.title}</p>
                          {item.content && <p className="text-[11px] text-white/50 mt-1 whitespace-pre-wrap">{item.content}</p>}
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}

          {product.bonusesStructured?.length > 0 && (
            <div>
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-3">Bonos</p>
              <div className="space-y-2">
                {product.bonusesStructured.map((b, i) => (
                  <details key={i} className="bg-white/3 rounded-xl border border-white/5 overflow-hidden">
                    <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-all">
                      <span className="text-sm font-bold text-white flex items-center gap-2">
                        <Gift className="w-4 h-4 text-zenix-purple" /> {b.title}
                      </span>
                    </summary>
                    <div className="p-4 pt-0 border-t border-white/5 space-y-3">
                      {b.description && <p className="text-xs text-white/50 leading-relaxed">{b.description}</p>}
                      {b.items?.map((item, j) => (
                        <div key={j} className="pl-3 border-l border-zenix-purple/30">
                          <p className="text-xs font-bold text-white/80">{item.title}</p>
                          {item.content && <p className="text-[11px] text-white/50 mt-1 whitespace-pre-wrap">{item.content}</p>}
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}

          {product.bonusesSimple?.length > 0 && (
            <div>
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-3">Bonos</p>
              <div className="flex flex-wrap gap-2">
                {product.bonusesSimple.map((b, i) => (
                  <span key={i} className="text-xs px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-white/70 flex items-center gap-2">
                    <Gift className="w-3 h-3 text-zenix-purple" /> {b}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-4 border-t border-white/5">
            {product.pdfUrl && (
              <a
                href={product.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="btn-primary flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Descargar PDF
              </a>
            )}
            {product.bonusPdfUrls.map((url, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="flex items-center gap-2 px-4 py-2 glass-card text-[10px] font-bold text-white uppercase tracking-widest hover:bg-white/10 transition-all"
              >
                <Gift className="w-3 h-3" /> Bono PDF {i + 1}
              </a>
            ))}
          </div>
        </section>
      )}

      {ad && (ad.copies.length > 0 || ad.images.length > 0 || ad.hooks.length > 0) && (
        <section className="glass-card p-8 space-y-6">
          <div className="flex items-center gap-3 pb-6 border-b border-white/5">
            <div className="p-2 bg-zenix-blue/20 text-zenix-blue rounded-lg">
              <ImageIcon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-display font-bold uppercase tracking-widest text-white">Anuncios</h3>
          </div>

          {ad.images.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ad.images.map((img, i) => {
                const hasUrl = !!img.url;
                return (
                  <div key={i} className="rounded-xl overflow-hidden border border-white/10 bg-black/20">
                    {hasUrl ? (
                      <a href={img.url} target="_blank" rel="noopener noreferrer">
                        <img
                          src={img.url}
                          alt={img.format || `Anuncio ${i + 1}`}
                          className="w-full h-auto block"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement.insertAdjacentHTML(
                              'beforeend',
                              '<div class="p-12 text-center text-xs text-red-400/60 uppercase tracking-widest">Imagen no disponible</div>'
                            );
                          }}
                        />
                      </a>
                    ) : (
                      <div className="p-12 text-center text-xs text-white/30 uppercase tracking-widest">
                        Sin URL de imagen
                      </div>
                    )}
                    <div className="p-3 flex items-center justify-between text-[10px] uppercase tracking-widest">
                      <span className="text-zenix-blue font-bold">{img.format || `Imagen ${i + 1}`}</span>
                      {img.width && img.height && (
                        <span className="text-white/30">{img.width}×{img.height}</span>
                      )}
                      {hasUrl && (
                        <a
                          href={img.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="flex items-center gap-1 text-zenix-purple hover:text-white transition-colors"
                        >
                          <Download className="w-3 h-3" /> Descargar
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {ad.copies.length > 0 && (
            <div>
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-3">Copies narrativos</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ad.copies.map((copy, i) => (
                  <div key={i} className="p-5 bg-white/3 rounded-xl border border-white/5">
                    {copy.stage && (
                      <span className={`inline-block text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border mb-3 ${stageColor[copy.stage] || 'text-white/40 border-white/10'}`}>
                        {copy.stage}
                      </span>
                    )}
                    {copy.hook && <p className="text-sm font-bold text-white leading-tight mb-2">{copy.hook}</p>}
                    {copy.subtext && <p className="text-xs text-white/60 leading-relaxed whitespace-pre-wrap">{copy.subtext}</p>}
                    {!copy.hook && !copy.subtext && typeof copy === 'string' && (
                      <p className="text-xs text-white/60 leading-relaxed">{copy}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {ad.hooks.length > 0 && (
            <div>
              <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-3">Hooks adicionales</p>
              <div className="flex flex-wrap gap-2">
                {ad.hooks.map((h, i) => (
                  <span key={i} className="text-xs px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-white/70">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {showRaw && (
        <motion.section
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass-card p-6 bg-black/40"
        >
          <div className="flex items-center gap-3 mb-4">
            <Code2 className="w-4 h-4 text-zenix-purple" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">JSON crudo de la sesión</h3>
          </div>
          <pre className="text-[11px] text-white/70 font-mono overflow-auto max-h-[500px] whitespace-pre-wrap">
            {JSON.stringify(session, null, 2)}
          </pre>
        </motion.section>
      )}
    </motion.div>
  );
};

export default SessionResult;
