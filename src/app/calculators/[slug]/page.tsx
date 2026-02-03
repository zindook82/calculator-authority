import { notFound } from 'next/navigation';
import { calculators } from '@/calculators/config';
import CalculatorShell from '@/components/calculators/CalculatorShell';

interface PageProps {
  params: { slug: string };
}

export default function CalculatorPage({ params }: PageProps) {
  const config = calculators[params.slug];

  if (!config) {
    notFound();
  }

  return (
    <CalculatorShell
      showTable={config.features.table}
    >
      {/* Explanation will be rendered here later */}
    </CalculatorShell>
  );
}
