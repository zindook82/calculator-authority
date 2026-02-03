/*import { calculateMortgage } from '@/calculators/engine/mortgage';*/
import { CalculatorConfig } from '@/calculators/config';
import CalculatorHero from '@/components/sections/calculator-hero';
import CalculatorInputs from '@/components/sections/calculator-inputs';
import CalculatorExplanation from '@/components/sections/calculator-explanation';

/*import mortgageConfig from '@/config/calculators/mortgage';*/

interface CalculatorShellProps {
  config: CalculatorConfig<any>;
}

export default function CalculatorShell({ config }: CalculatorShellProps) {
  return (
    <>
      <CalculatorHero title={config.meta.title} />
      <CalculatorInputs defaults={config.defaults} />

      <section className="calculator-graph-zone" aria-hidden="true" />
      <section className="calculator-table-zone" aria-hidden="true" />

      {config.features?.explanation && <CalculatorExplanation />}
    </>
  );
}

