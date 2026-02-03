import { MortgageInputs } from '@/calculators/engine/mortgage';

import { getDefaultMortgageInputs } from '@/calculators/engine/mortgage';
const defaults = getDefaultMortgageInputs();
<CalculatorInputs defaults={defaults} />

type Props = {
  defaults: MortgageInputs;
};

interface CalculatorInputsProps {
  /*defaults: Record<string, number>;*/
  homePrice: number;
  downPayment: number;
  interestRate: number;
  loanTerm: number;
  propertyTax: number;
  homeInsurance: number;
  hoa: number;
  pmi: number;
  startDate: string;
  extraMonthly: number;
  extraYearly: number;
  extraOneTime: number;
  extraOneTimeDate: string;
}

<section className="mt-6 rounded-xl bg-muted/40 p-6">
  <h3 className="text-sm font-semibold">
    Optional: Make extra payments
  </h3>

  <p className="mt-1 text-xs text-muted-foreground">
    By making extra payments, you can pay off your loan faster and save on interest.
  </p>

  <div className="mt-4 grid gap-4 md:grid-cols-2">
    <div>
      <label className="text-xs">Loan start month</label>
      <input
        type="month"
        defaultValue={defaults.loanStartMonth}
        className="mt-1 w-full rounded border px-3 py-2"
      />
    </div>

    <div>
      <label className="text-xs">Extra monthly payment</label>
      <input
        type="number"
        defaultValue={defaults.extraMonthlyPayment}
        className="mt-1 w-full rounded border px-3 py-2"
      />
    </div>

    <div>
      <label className="text-xs">Extra yearly payment</label>
      <input
        type="number"
        defaultValue={defaults.extraYearlyPayment}
        className="mt-1 w-full rounded border px-3 py-2"
      />
    </div>

    <div>
      <label className="text-xs">One-time extra payment</label>
      <input
        type="number"
        defaultValue={defaults.oneTimeExtraPayment}
        className="mt-1 w-full rounded border px-3 py-2"
      />
    </div>

    <div>
      <label className="text-xs">One-time payment month</label>
      <input
        type="month"
        defaultValue={defaults.oneTimeExtraPaymentMonth}
        className="mt-1 w-full rounded border px-3 py-2"
      />
    </div>
  </div>
</section>

export default function CalculatorInputs({ defaults, }: Props) {
  return (
    
    <div>
      <input defaultValue={defaults.homePrice} />
      <input defaultValue={defaults.downPayment} />
      <input defaultValue={defaults.interestRate} />
      {Object.entries(defaults).map(([key, value]) => (
        <div key={key}>
          <label className="block text-sm">{key}</label>
          <input
            type="number"
            defaultValue={value}
            className="w-full rounded border px-3 py-2"
          />
        </div>
      ))}
    </div>
    
  );
}
