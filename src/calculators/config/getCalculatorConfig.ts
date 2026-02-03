import { getCalculatorConfig } from '@/calculators/config/getCalculatorConfig';
import CalculatorShell from '@/components/calculators/CalculatorShell';

interface PageProps {
  params: {
    slug: string;
  };
}

export default function CalculatorPage({ params }: PageProps) {
  const config = getCalculatorConfig(params.slug);

  return <CalculatorShell config={config} />;
}
