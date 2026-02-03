import { CalculatorConfig } from '@/calculators/config';
import type { MortgageInputs } from '@/calculators/engine/mortgage';

const currentDate = new Date();
const currentMonthISO = `${currentDate.getFullYear()}-${String(
  currentDate.getMonth() + 1
).padStart(2, '0')}`;

const mortgageConfig: CalculatorConfig<MortgageInputs> = {
  slug: 'mortgage',

  meta: {
    title: 'Mortgage Calculator',
    description:
      'Estimate your monthly mortgage payment and total loan cost',
  },

  defaults: {
    homePrice: 400000,
    downPayment: 60000,
    interestRate: 6.5,
    termYears: 30,

    propertyTaxRate: 1.1,
    homeInsuranceMonthly: 125,
    hoaMonthly: 0,
    pmiMonthly: 0,

    // ✅ NEW — extra payments
    loanStartMonth: currentMonthISO, // YYYY-MM
    extraMonthlyPayment: 0,
    extraYearlyPayment: 0,
    oneTimeExtraPayment: 0,
    oneTimeExtraPaymentMonth: currentMonthISO,
  },

  features: {
    graph: true,
    table: true,
    explanation: true,
  },
};

export default mortgageConfig;
