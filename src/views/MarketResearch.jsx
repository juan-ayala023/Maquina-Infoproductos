import React, { useEffect, useState } from 'react';
import { Search, RefreshCw, ExternalLink, Zap, AlertCircle } from 'lucide-react';
import { api } from '../lib/api';

const activityColor = (level) => {
  switch ((level || '').toLowerCase()) {
    case 'high': return 'text-green-400 bg-green-400/10 border-green-400/20';
    case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    case 'low': return 'text-white/40 bg-white/5 border-white/10';
    default: return 'text-zenix-blue bg-zenix-blue/10 border-zenix-blue/20';
  }
};

const MarketResearch = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.marketResearch.listAds();
      setAds(Array.isArray(data) ? data : data?.ads || data?.items || []);
    } catch (e) {
      setError(e.message || 'Error al cargar anuncios');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-zenix-purple/20 text-zenix-purple rounded-lg">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-display font-bold uppercase tracking-widest text-white">Inteligencia de mercado</h2>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.3em] mt-1">Anuncios capturados en tiempo real</p>
          </div>
        </div>

        <button
          onClick={load}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 glass-card text-[10px] font-bold text-zenix-purple uppercase hover:bg-zenix-purple/10 transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Escaneando' : 'Actualizar'}
        </button>
      </div>

      {error && (
        <div className="glass-card p-6 border-red-500/30 bg-red-500/5 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-red-400 uppercase tracking-wider">Error de conexión</p>
            <p className="text-xs text-white/60 mt-1">{error}</p>
          </div>
        </div>
      )}

      {loading && ads.length === 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="glass-card p-6 animate-pulse">
              <div className="h-4 bg-white/5 rounded w-3/4 mb-3" />
              <div className="h-3 bg-white/5 rounded w-1/2 mb-6" />
              <div className="h-20 bg-white/5 rounded" />
            </div>
          ))}
        </div>
      )}

      {!loading && !error && ads.length === 0 && (
        <div className="glass-card p-20 text-center">
          <Zap className="w-10 h-10 text-white/20 mx-auto mb-4" />
          <p className="text-white/40 uppercase tracking-[0.3em] text-sm">Sin datos disponibles</p>
        </div>
      )}

      {ads.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ads.map((ad, i) => (
            <div key={ad.id || i} className="glass-card p-6 group">
              <div className="flex items-start justify-between mb-4 gap-3">
                <h3 className="text-sm font-bold text-white leading-tight">{ad.estimatedProductName || 'Sin título'}</h3>
                {ad.activityLevel && (
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${activityColor(ad.activityLevel)}`}>
                    {ad.activityLevel}
                  </span>
                )}
              </div>

              {ad.primaryCopy && (
                <p className="text-xs text-white/50 leading-relaxed line-clamp-4 mb-4">{ad.primaryCopy}</p>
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
                    className="flex items-center gap-1 text-[10px] font-bold text-zenix-purple uppercase tracking-wider hover:text-zenix-blue transition-colors"
                  >
                    Ver <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MarketResearch;
