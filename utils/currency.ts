export type CurrencyCode = 'COP' | 'USD' | 'EUR' | 'MXN' | 'BRL';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  locale: string;
  minimumFractionDigits: number;
  maximumFractionDigits: number;
}

const CURRENCY_CONFIGS: Record<CurrencyCode, CurrencyConfig> = {
  COP: {
    code: 'COP',
    symbol: '$',
    locale: 'es-CO',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  },
  USD: {
    code: 'USD',
    symbol: '$',
    locale: 'en-US',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    locale: 'es-ES',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  },
  MXN: {
    code: 'MXN',
    symbol: '$',
    locale: 'es-MX',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  },
  BRL: {
    code: 'BRL',
    symbol: 'R$',
    locale: 'pt-BR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  },
};

/**
 * Formats a number as currency according to the specified country/currency
 * @param amount - The amount to format
 * @param currencyCode - The currency code (default: 'COP')
 * @param options - Additional formatting options
 * @returns Formatted currency string
 */
export function formatCurrency(
  amount: number,
  currencyCode: CurrencyCode = 'COP',
  options: {
    showSymbol?: boolean;
    compact?: boolean;
    customLocale?: string;
  } = {}
): string {
  const { showSymbol = true, compact = false, customLocale } = options;
  const config = CURRENCY_CONFIGS[currencyCode];
  
  if (!config) {
    throw new Error(`Unsupported currency code: ${currencyCode}`);
  }

  const locale = customLocale || config.locale;
  
  try {
    if (currencyCode === 'COP') {
      if (compact) {
        return formatCompactCurrency(amount, config);
      }
      
      const formatter = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: config.code,
        minimumFractionDigits: config.minimumFractionDigits,
        maximumFractionDigits: config.maximumFractionDigits,
      });
      
      return formatter.format(amount);
    }
    
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: config.code,
      minimumFractionDigits: config.minimumFractionDigits,
      maximumFractionDigits: config.maximumFractionDigits,
    });
    
    return formatter.format(amount);
  } catch (error) {
    console.warn(`Currency formatting failed for ${currencyCode}:`, error);
    return fallbackFormat(amount, config, showSymbol);
  }
}

/**
 * Formats currency in compact notation (e.g., $1.2M, $500K)
 */
function formatCompactCurrency(amount: number, config: CurrencyConfig): string {
  const absAmount = Math.abs(amount);
  
  if (absAmount >= 1_000_000) {
    const millions = amount / 1_000_000;
    return `${config.symbol}${millions.toFixed(1)}M`;
  } else if (absAmount >= 1_000) {
    const thousands = amount / 1_000;
    return `${config.symbol}${thousands.toFixed(0)}K`;
  } else {
    return `${config.symbol}${amount.toLocaleString()}`;
  }
}

/**
 * Fallback formatting when Intl.NumberFormat is not available
 */
function fallbackFormat(amount: number, config: CurrencyConfig, showSymbol: boolean): string {
  const formattedNumber = amount.toLocaleString();
  return showSymbol ? `${config.symbol}${formattedNumber}` : formattedNumber;
}

/**
 * Parses a currency string back to a number
 * @param currencyString - The formatted currency string
 * @param currencyCode - The currency code to parse
 * @returns The numeric value
 */
export function parseCurrency(currencyString: string, currencyCode: CurrencyCode = 'COP'): number {
  // Remove currency symbols and spaces
  const cleanString = currencyString
    .replace(/[^\d.,-]/g, '')
    .replace(',', '.');
  
  const number = parseFloat(cleanString);
  return isNaN(number) ? 0 : number;
}

/**
 * Converts currency from one to another (simplified conversion)
 * Note: In a real application, you would use a currency conversion API
 * @param amount - The amount to convert
 * @param fromCurrency - Source currency
 * @param toCurrency - Target currency
 * @param exchangeRate - Exchange rate (default rates provided)
 * @returns Converted amount
 */
export function convertCurrency(
  amount: number,
  fromCurrency: CurrencyCode,
  toCurrency: CurrencyCode,
  exchangeRate?: number
): number {
  if (fromCurrency === toCurrency) {
    return amount;
  }
  
  // Default exchange rates (these should come from an API in production)
  const defaultRates: Record<string, number> = {
    'COP_USD': 0.00025, // 1 COP = 0.00025 USD (approximate)
    'USD_COP': 4000,    // 1 USD = 4000 COP (approximate)
    'COP_EUR': 0.00023, // 1 COP = 0.00023 EUR (approximate)
    'EUR_COP': 4300,    // 1 EUR = 4300 COP (approximate)
  };
  
  const rateKey = `${fromCurrency}_${toCurrency}`;
  const rate = exchangeRate || defaultRates[rateKey];
  
  if (!rate) {
    throw new Error(`Exchange rate not available for ${fromCurrency} to ${toCurrency}`);
  }
  
  return amount * rate;
}

/**
 * Gets the currency configuration for a given currency code
 */
export function getCurrencyConfig(currencyCode: CurrencyCode): CurrencyConfig {
  const config = CURRENCY_CONFIGS[currencyCode];
  if (!config) {
    throw new Error(`Unsupported currency code: ${currencyCode}`);
  }
  return config;
}

/**
 * Gets all available currency codes
 */
export function getAvailableCurrencies(): CurrencyCode[] {
  return Object.keys(CURRENCY_CONFIGS) as CurrencyCode[];
}
