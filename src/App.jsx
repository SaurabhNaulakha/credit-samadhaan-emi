import { EmiProvider, useEmi } from "./context/EmiContext";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import EmiForm from "./components/EmiForm";
import EmiSummary from "./components/EmiSummary";
import CreditTips from "./components/CreditTips";

function CalculatorLayout() {
  const { result } = useEmi();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors">
      <Header />
      <HeroBanner />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 -mt-6 pb-16">
        <div
          className={
            result ? "grid grid-cols-1 lg:grid-cols-12 gap-6" : "block"
          }
        >
          <EmiForm />
          {result && <EmiSummary />}
        </div>

        <CreditTips />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <EmiProvider>
      <CalculatorLayout />
    </EmiProvider>
  );
}