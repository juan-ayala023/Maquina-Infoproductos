export const STATUS = {
  AWAITING_SELECTION: 'AWAITING_SELECTION',
  PRODUCING: 'PRODUCING',
  GENERATING_ADS: 'GENERATING_ADS',
  DONE: 'DONE',
  FAILED: 'FAILED',
};

export const statusLabel = {
  [STATUS.AWAITING_SELECTION]: 'Esperando selección',
  [STATUS.PRODUCING]: 'Generando tu infoproducto…',
  [STATUS.GENERATING_ADS]: 'Creando tus anuncios…',
  [STATUS.DONE]: 'Listo',
  [STATUS.FAILED]: 'Error',
};

export const statusProgress = {
  [STATUS.AWAITING_SELECTION]: 10,
  [STATUS.PRODUCING]: 33,
  [STATUS.GENERATING_ADS]: 66,
  [STATUS.DONE]: 100,
  [STATUS.FAILED]: 100,
};

export const isTerminal = (status) =>
  status === STATUS.DONE || status === STATUS.FAILED;
