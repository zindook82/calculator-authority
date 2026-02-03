
export interface MortgageInputs {
  homePrice: number;
  downPayment: number;
  interestRate: number; // %
  termYears: number;

  propertyTaxRate: number; // % annually
  homeInsuranceMonthly: number;
  hoaMonthly: number;
  pmiMonthly: number;

  // ✅ NEW — extra payment inputs
  loanStartMonth: string; // YYYY-MM
  extraMonthlyPayment: number;
  extraYearlyPayment: number;
  oneTimeExtraPayment: number;
  oneTimeExtraPaymentMonth: string; // YYYY-MM
}


// helper (not exported unless you want it)
function getCurrentMonthISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

function isValidMonth(value?: string): boolean {
  if (!value) return false;

  const match = /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
  return match;
}


export function getDefaultMortgageInputs(): MortgageInputs {
  const currentMonth = getCurrentMonthISO();
  return {
    homePrice: 400000,
    downPayment: 60000,
    interestRate: 6.5,
    termYears: 30,

    propertyTaxRate: 1.2,
    homeInsuranceMonthly: 120,
    hoaMonthly: 0,
    pmiMonthly: 0,

    
    extraMonthlyPayment: 0,
    extraYearlyPayment: 0,
    oneTimeExtraPayment: 0,
    loanStartMonth: currentMonth,
    oneTimeExtraPaymentMonth: currentMonth,
  };
}

export interface MortgageResult {
  monthlyPrincipalAndInterest: number;
  monthlyTaxes: number;
  monthlyInsurance: number;
  monthlyHOA: number;
  monthlyPMI: number;
  totalMonthlyPayment: number;
}

function sanitizeMortgageInputs(inputs: MortgageInputs): MortgageInputs {
  const currentMonth = getCurrentMonthISO();

  // ----- Basic numeric safety -----
  const homePrice = Math.max(0, number(inputs.homePrice) || 0);
  const downPayment = Math.max(0, inputs.downPayment || 0);

  const interestRate = Math.max(0, inputs.interestRate || 0);
  const termYears = Math.max(1, inputs.termYears || 1);

  // ----- Clamp down payment to home price -----
  const safeDownPayment = Math.min(downPayment, homePrice);

  // ----- Monthly costs -----
  const propertyTaxRate = Math.max(0, inputs.propertyTaxRate || 0);
  const homeInsuranceMonthly = Math.max(0, inputs.homeInsuranceMonthly || 0);
  const hoaMonthly = Math.max(0, inputs.hoaMonthly || 0);
  const pmiMonthly = Math.max(0, inputs.pmiMonthly || 0);

  // ----- Extra payments -----
  const extraMonthlyPayment = Math.max(0, inputs.extraMonthlyPayment || 0);
  const extraYearlyPayment = Math.max(0, inputs.extraYearlyPayment || 0);
  const oneTimeExtraPayment = Math.max(0, inputs.oneTimeExtraPayment || 0);

  // ----- Month validation -----
  const loanStartMonth = isValidMonth(inputs.loanStartMonth)
    ? inputs.loanStartMonth
    : currentMonth;

  const oneTimeExtraPaymentMonth = isValidMonth(
    inputs.oneTimeExtraPaymentMonth
  )
    ? inputs.oneTimeExtraPaymentMonth
    : currentMonth;

  return {
    homePrice,
    downPayment: safeDownPayment,
    interestRate,
    termYears,
    propertyTaxRate,
    homeInsuranceMonthly,
    hoaMonthly,
    pmiMonthly,
    loanStartMonth,
    extraMonthlyPayment,
    extraYearlyPayment,
    oneTimeExtraPayment,
    oneTimeExtraPaymentMonth,
  };
}


export function calculateMortgage(
  inputs: MortgageInputs
): MortgageResult {

  const safeInputs = sanitizeMortgageInputs(inputs);

  const {
    homePrice,
    downPayment,
    interestRate,
    termYears,
    propertyTaxRate,
    homeInsuranceMonthly,
    hoaMonthly,
    pmiMonthly,
    extraMonthlyPayment,
    extraYearlyPayment,
    oneTimeExtraPayment,
  } = safeInputs;

  const loanAmount = homePrice - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const totalPayments = termYears * 12;

  let monthlyPI: number;

  if (monthlyRate === 0) {
    monthlyPI = loanAmount / totalPayments;
  } else {
    monthlyPI =
      loanAmount *
      (monthlyRate *
        Math.pow(1 + monthlyRate, totalPayments)) /
      (Math.pow(1 + monthlyRate, totalPayments) - 1);
  }

  const monthlyTaxes =
    (homePrice * (propertyTaxRate / 100)) / 12;

  const totalMonthlyPayment =
    monthlyPI +
    monthlyTaxes +
    homeInsuranceMonthly +
    hoaMonthly +
    pmiMonthly +
    extraMonthlyPayment +
    extraYearlyPayment / 12 +
    oneTimeExtraPayment / totalPayments;

  return {
    monthlyPrincipalAndInterest: round(monthlyPI),
    monthlyTaxes: round(monthlyTaxes),
    monthlyInsurance: homeInsuranceMonthly,
    monthlyHOA: hoaMonthly,
    monthlyPMI: pmiMonthly,
    totalMonthlyPayment: round(totalMonthlyPayment),
  };
}


function round(value: number) {
  return Math.round(value * 100) / 100;
}
