const BASE_URL = import.meta.env.VITE_API_URL;

class ApiError extends Error {
  constructor(message, status, body) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const text = await res.text();
  const body = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const message = body?.message || body?.error || `Request failed with ${res.status}`;
    throw new ApiError(message, res.status, body);
  }

  return body;
}

export const api = {
  marketResearch: {
    listAds: () => request('/market-research/ads'),
  },

  productCreator: {
    generate: (body) =>
      request('/product-creator/generate', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
  },

  adGenerator: {
    generate: ({
      productName,
      niche,
      subniche,
      promise,
      targetAudience,
      mainPain,
      mainBenefit,
      price,
      bonuses,
      whatsappUrl,
      language,
    }) =>
      request('/ad-generator/generate', {
        method: 'POST',
        body: JSON.stringify({
          productName,
          niche,
          subniche,
          promise,
          targetAudience,
          mainPain,
          mainBenefit,
          price,
          bonuses,
          whatsappUrl,
          language,
        }),
      }),
  },

  sessions: {
    create: ({ niche, country, adLimit }) =>
      request('/sessions', {
        method: 'POST',
        body: JSON.stringify({ niche, country, adLimit }),
      }),

    get: (id) => request(`/sessions/${id}`),

    selectAd: (id, { adCandidateId, promise, price }) =>
      request(`/sessions/${id}/select-ad`, {
        method: 'POST',
        body: JSON.stringify({ adCandidateId, promise, price }),
      }),
  },
};

export { ApiError };
