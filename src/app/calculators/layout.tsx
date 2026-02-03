import '@/styles/calculators.css';

export default function CalculatorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="calculator-scope">
      {children}
    </section>
  );
}