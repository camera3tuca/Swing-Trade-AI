import { US_SWING_TRADE_STOCKS } from '../data/usSwingTradeStocks';

export interface SectorDefinition {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  color: string;
  bgBadge: string;
  borderBadge: string;
  textBadge: string;
  description: string;
}

export const SECTORS: SectorDefinition[] = [
  {
    id: 'tech_ia',
    name: 'Tecnologia & Inteligência Artificial',
    shortName: 'Tech & IA',
    icon: '💻',
    color: '#06b6d4',
    bgBadge: 'bg-cyan-500/15',
    borderBadge: 'border-cyan-500/40',
    textBadge: 'text-cyan-300',
    description: 'Big Tech, Hardware avançado, IA Generativa, Quântica e Robótica',
  },
  {
    id: 'semiconductors',
    name: 'Semicondutores & Chips',
    shortName: 'Semicondutores',
    icon: '⚡',
    color: '#8b5cf6',
    bgBadge: 'bg-violet-500/15',
    borderBadge: 'border-violet-500/40',
    textBadge: 'text-violet-300',
    description: 'Processadores, Litografia EUV, Wafers, Equipamentos e Memórias HBM',
  },
  {
    id: 'software_cloud',
    name: 'Software, Nuvem & Cibersegurança',
    shortName: 'Software & Cloud',
    icon: '🛡️',
    color: '#3b82f6',
    bgBadge: 'bg-blue-500/15',
    borderBadge: 'border-blue-500/40',
    textBadge: 'text-blue-300',
    description: 'SaaS corporativo, Bancos de Dados, DevOps, EDA e Cibersegurança',
  },
  {
    id: 'fintech_crypto',
    name: 'Fintech, Pagamentos & Cripto EUA',
    shortName: 'Fintech & Cripto',
    icon: '🪙',
    color: '#f59e0b',
    bgBadge: 'bg-amber-500/15',
    borderBadge: 'border-amber-500/40',
    textBadge: 'text-amber-300',
    description: 'Fintechs americanas, corretoras digitais e mineradoras listadas na NYSE/NASDAQ',
  },
  {
    id: 'consumer_retail',
    name: 'Consumo, Varejo & Entretenimento',
    shortName: 'Consumo & Varejo',
    icon: '🛒',
    color: '#ec4899',
    bgBadge: 'bg-pink-500/15',
    borderBadge: 'border-pink-500/40',
    textBadge: 'text-pink-300',
    description: 'E-commerce, Redes de Varejo, Streaming, Turismo, Hotéis e Alimentação',
  },
  {
    id: 'financial_banks',
    name: 'Financeiro, Bancos & Gestão',
    shortName: 'Financeiro',
    icon: '🏦',
    color: '#10b981',
    bgBadge: 'bg-emerald-500/15',
    borderBadge: 'border-emerald-500/40',
    textBadge: 'text-emerald-300',
    description: 'Bancos comerciais e de investimento, Private Equity, Seguradoras e Bolsas EUA',
  },
  {
    id: 'health_pharma',
    name: 'Saúde, Farmacêutica & Biotecnologia',
    shortName: 'Saúde & Farma',
    icon: '🧬',
    color: '#14b8a6',
    bgBadge: 'bg-teal-500/15',
    borderBadge: 'border-teal-500/40',
    textBadge: 'text-teal-300',
    description: 'Biofarmacêutica, Medicamentos GLP-1, Robôs cirúrgicos, Hospitais e Genética',
  },
  {
    id: 'energy_nuclear',
    name: 'Energia, Petróleo, Nuclear & Utilities',
    shortName: 'Energia & Nuclear',
    icon: '🛢️',
    color: '#ea580c',
    bgBadge: 'bg-orange-500/15',
    borderBadge: 'border-orange-500/40',
    textBadge: 'text-orange-300',
    description: 'Petróleo & Gás, Reatores Nucleares (SMR), Urânio, Solar e Elétricas EUA',
  },
  {
    id: 'industry_defense',
    name: 'Indústria, Aeroespacial & Defesa',
    shortName: 'Indústria & Defesa',
    icon: '🚀',
    color: '#64748b',
    bgBadge: 'bg-slate-500/15',
    borderBadge: 'border-slate-500/40',
    textBadge: 'text-slate-300',
    description: 'Aeronaves, Foguetes, Defesa Militar, Ferrovias, Logística e Maquinário',
  },
  {
    id: 'materials_reits',
    name: 'Materiais, Telecom & Imobiliário (REITs)',
    shortName: 'Materiais & REITs',
    icon: '🏗️',
    color: '#eab308',
    bgBadge: 'bg-yellow-500/15',
    borderBadge: 'border-yellow-500/40',
    textBadge: 'text-yellow-300',
    description: 'Mineração, Ouro, Cobre, Aço, Químicos, Telecom 5G e REITs de Data Centers',
  },
  {
    id: 'etfs_indices',
    name: 'ETFs, Índices & Commodities (EUA)',
    shortName: 'ETFs & Índices',
    icon: '📊',
    color: '#a855f7',
    bgBadge: 'bg-purple-500/15',
    borderBadge: 'border-purple-500/40',
    textBadge: 'text-purple-300',
    description: 'ETFs de S&P 500, Nasdaq, Russell 2000, Setoriais, Alavancados e Spot Crypto ETFs',
  },
  {
    id: 'adrs_us',
    name: 'ADRs Globais & Latam (NYSE/NASDAQ)',
    shortName: 'ADRs EUA',
    icon: '🇺🇸',
    color: '#16a34a',
    bgBadge: 'bg-emerald-500/15',
    borderBadge: 'border-emerald-500/40',
    textBadge: 'text-emerald-300',
    description: 'Empresas internacionais e latino-americanas negociadas em dólar na NYSE/NASDAQ',
  },
  {
    id: 'other_sectors',
    name: 'Mercado Americano & Outros Setores',
    shortName: 'Mercado EUA',
    icon: '🌐',
    color: '#94a3b8',
    bgBadge: 'bg-slate-500/10',
    borderBadge: 'border-slate-700/50',
    textBadge: 'text-slate-400',
    description: 'Demais empresas listadas nas bolsas americanas NYSE e NASDAQ',
  },
];

// Map category names from usSwingTradeStocks.ts to canonical sector IDs
const CATEGORY_NAME_TO_SECTOR_ID: Record<string, string> = {
  'Tech & IA': 'tech_ia',
  'Semicondutores': 'semiconductors',
  'Software & Cloud': 'software_cloud',
  'Fintech & Cripto': 'fintech_crypto',
  'Consumo & Varejo': 'consumer_retail',
  'Financeiro': 'financial_banks',
  'Saúde & Farma': 'health_pharma',
  'Energia & Nuclear': 'energy_nuclear',
  'Indústria & Defesa': 'industry_defense',
  'Materiais & Imobiliário': 'materials_reits',
  'ETFs & Índices': 'etfs_indices',
  'ADRs EUA (NYSE/NASDAQ)': 'adrs_us',
};

// Auto-populated ticker map from the complete 600+ US NYSE/NASDAQ catalog + extra aliases
const TICKER_TO_SECTOR_ID: Record<string, string> = {
  SQ: 'fintech_crypto',
  SPLK: 'software_cloud',
  CAN: 'fintech_crypto',
  BULL: 'fintech_crypto',
  SNEX: 'financial_banks',
  MTRN: 'materials_reits',
  CGNX: 'tech_ia',
  INFQ: 'tech_ia',
  BB: 'software_cloud',
  COCO: 'consumer_retail',
  CELC: 'health_pharma',
  FMS: 'health_pharma',
  HESM: 'energy_nuclear',
  IESC: 'industry_defense',
  CW: 'industry_defense',
  HRI: 'industry_defense',
  REZI: 'industry_defense',
  FSM: 'materials_reits',
  ALM: 'materials_reits',
  'PBR.A': 'adrs_us',
};

US_SWING_TRADE_STOCKS.forEach((stock) => {
  const mappedId = CATEGORY_NAME_TO_SECTOR_ID[stock.category];
  if (mappedId) {
    TICKER_TO_SECTOR_ID[stock.symbol.toUpperCase()] = mappedId;
  }
});

export function getSectorById(id: string): SectorDefinition {
  return SECTORS.find((s) => s.id === id) || SECTORS[SECTORS.length - 1];
}

/**
 * Classifies a US stock into a canonical sector with high accuracy
 */
export function classifyStockSector(
  symbol: string,
  companyName: string = '',
  categoryOrRawSector: string = ''
): SectorDefinition {
  const sym = (symbol || '').toUpperCase().trim();

  // 1. Direct symbol dictionary lookup (covers 600+ US NYSE/NASDAQ tickers)
  if (TICKER_TO_SECTOR_ID[sym]) {
    return getSectorById(TICKER_TO_SECTOR_ID[sym]);
  }

  // 2. Check existing category mapping
  if (categoryOrRawSector && CATEGORY_NAME_TO_SECTOR_ID[categoryOrRawSector]) {
    return getSectorById(CATEGORY_NAME_TO_SECTOR_ID[categoryOrRawSector]);
  }

  const nameUpper = (companyName || '').toUpperCase();
  const rawUpper = (categoryOrRawSector || '').toUpperCase();

  // 3. Keyword heuristics on Company Name & raw Sector string from Yahoo Finance Screener
  if (
    nameUpper.includes('ETF') ||
    nameUpper.includes('INDEX') ||
    nameUpper.includes('TRUST') ||
    nameUpper.includes('ISHARES') ||
    nameUpper.includes('VANGUARD') ||
    nameUpper.includes('SPDR') ||
    rawUpper.includes('ETF')
  ) {
    return getSectorById('etfs_indices');
  }

  if (
    nameUpper.includes('SEMICONDUCTOR') ||
    nameUpper.includes('CHIP') ||
    nameUpper.includes('WAFER') ||
    rawUpper.includes('SEMICONDUCTOR')
  ) {
    return getSectorById('semiconductors');
  }

  if (
    nameUpper.includes('BITCOIN') ||
    nameUpper.includes('CRYPTO') ||
    nameUpper.includes('BLOCKCHAIN') ||
    nameUpper.includes('FINTECH') ||
    nameUpper.includes('PAYMENT')
  ) {
    return getSectorById('fintech_crypto');
  }

  if (
    nameUpper.includes('ENERGY') ||
    nameUpper.includes('OIL') ||
    nameUpper.includes('PETROLEUM') ||
    nameUpper.includes('GAS') ||
    nameUpper.includes('NUCLEAR') ||
    nameUpper.includes('POWER') ||
    nameUpper.includes('URANIUM') ||
    nameUpper.includes('SOLAR') ||
    nameUpper.includes('ELECTRIC') ||
    rawUpper.includes('ENERGY') ||
    rawUpper.includes('UTILITIES')
  ) {
    return getSectorById('energy_nuclear');
  }

  if (
    nameUpper.includes('PHARMA') ||
    nameUpper.includes('THERAPEUTIC') ||
    nameUpper.includes('BIOTECH') ||
    nameUpper.includes('HEALTH') ||
    nameUpper.includes('MEDICAL') ||
    nameUpper.includes('SURGICAL') ||
    nameUpper.includes('VACCINE') ||
    nameUpper.includes('BIOSCIENCE') ||
    rawUpper.includes('HEALTH')
  ) {
    return getSectorById('health_pharma');
  }

  if (
    nameUpper.includes('REIT') ||
    nameUpper.includes('REALTY') ||
    nameUpper.includes('PROPERTIES') ||
    nameUpper.includes('MINING') ||
    nameUpper.includes('GOLD') ||
    nameUpper.includes('SILVER') ||
    nameUpper.includes('COPPER') ||
    nameUpper.includes('STEEL') ||
    nameUpper.includes('CHEMICAL') ||
    nameUpper.includes('MATERIALS') ||
    nameUpper.includes('TELECOM') ||
    rawUpper.includes('REAL ESTATE') ||
    rawUpper.includes('BASIC MATERIALS')
  ) {
    return getSectorById('materials_reits');
  }

  if (
    nameUpper.includes('BANK') ||
    nameUpper.includes('FINANCIAL') ||
    nameUpper.includes('CAPITAL') ||
    nameUpper.includes('INSURANCE') ||
    nameUpper.includes('BANCORP') ||
    rawUpper.includes('FINANCIAL')
  ) {
    return getSectorById('financial_banks');
  }

  if (
    nameUpper.includes('SOFTWARE') ||
    nameUpper.includes('CLOUD') ||
    nameUpper.includes('SECURITY') ||
    nameUpper.includes('CYBER') ||
    nameUpper.includes('DATA') ||
    nameUpper.includes('NETWORK') ||
    rawUpper.includes('SOFTWARE')
  ) {
    return getSectorById('software_cloud');
  }

  if (
    nameUpper.includes('AEROSPACE') ||
    nameUpper.includes('DEFENSE') ||
    nameUpper.includes('DEFENCE') ||
    nameUpper.includes('MISSILE') ||
    nameUpper.includes('AVIATION') ||
    nameUpper.includes('MACHINERY') ||
    nameUpper.includes('RAIL') ||
    nameUpper.includes('FREIGHT') ||
    rawUpper.includes('INDUSTRIALS')
  ) {
    return getSectorById('industry_defense');
  }

  if (
    nameUpper.includes('RETAIL') ||
    nameUpper.includes('STORE') ||
    nameUpper.includes('COMMERCE') ||
    nameUpper.includes('RESTAURANT') ||
    nameUpper.includes('BEVERAGE') ||
    nameUpper.includes('FOOD') ||
    nameUpper.includes('APPAREL') ||
    nameUpper.includes('AIRLINE') ||
    nameUpper.includes('HOTEL') ||
    rawUpper.includes('CONSUMER')
  ) {
    return getSectorById('consumer_retail');
  }

  if (
    nameUpper.includes('TECH') ||
    nameUpper.includes('DIGITAL') ||
    nameUpper.includes('INTELLIGENCE') ||
    nameUpper.includes('ROBOT') ||
    nameUpper.includes('QUANTUM') ||
    rawUpper.includes('TECHNOLOGY')
  ) {
    return getSectorById('tech_ia');
  }

  // Fallback
  return getSectorById('other_sectors');
}

export interface SectorGroupStats {
  sector: SectorDefinition;
  stocks: any[];
  avgChangePercent: number;
  totalVolume: number;
  dropCount: number;
  gainCount: number;
}

/**
 * Groups an array of stock items by sector and computes aggregate metrics
 */
export function groupStocksBySector(stocks: any[]): SectorGroupStats[] {
  const map = new Map<string, any[]>();

  SECTORS.forEach((s) => map.set(s.id, []));

  stocks.forEach((stock) => {
    const sectorDef = classifyStockSector(
      stock.symbol,
      stock.name,
      stock.category || stock.sector
    );
    const list = map.get(sectorDef.id) || [];
    list.push({ ...stock, resolvedSector: sectorDef });
    map.set(sectorDef.id, list);
  });

  const result: SectorGroupStats[] = [];

  SECTORS.forEach((sec) => {
    const list = map.get(sec.id) || [];
    if (list.length > 0) {
      const avgChange =
        list.reduce((acc, curr) => acc + (curr.changePercent || 0), 0) / list.length;
      const totalVol = list.reduce((acc, curr) => acc + (curr.volume || 0), 0);
      const drops = list.filter((s) => (s.changePercent || 0) < 0).length;
      const gains = list.filter((s) => (s.changePercent || 0) >= 0).length;

      result.push({
        sector: sec,
        stocks: list,
        avgChangePercent: Number(avgChange.toFixed(2)),
        totalVolume: totalVol,
        dropCount: drops,
        gainCount: gains,
      });
    }
  });

  return result;
}
