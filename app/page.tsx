import GSTCalculator from "@/components/GSTCalculator";
import { CheckCircle2, ShieldCheck, Zap, HelpCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background decoration */}
      <div className="absolute inset-0 gradient-bg -z-10" />

      {/* Hero Section */}
      <section className="pt-20 pb-16 text-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-700/10 mb-4 animate-pulse">
          Updated for FY 2026-27
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
          Calculate GST Instantly with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
            Absolute Precision
          </span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto font-normal">
          Add or remove Goods and Services Tax (GST) in seconds. Fast, reliable, and optimized for businesses, freelancers, and accounting pros.
        </p>
      </section>

      {/* Calculator Section */}
      <section className="pb-24">
        <GSTCalculator />
      </section>

      {/* Features Grid */}
      <section className="bg-white border-t border-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Why use GSTCalc?
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Designed to be the fastest tax tool in your bookmarks bar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-start p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:bg-slate-50/50 transition-all duration-300">
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 mb-4">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">
                Instant calculations
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                No refresh, no submit buttons. Results update instantly in real-time as you type your amounts.
              </p>
            </div>

            <div className="flex flex-col items-start p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:bg-slate-50/50 transition-all duration-300">
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">
                100% Client-Side
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Your financial data never leaves your browser. All calculations run strictly on your machine.
              </p>
            </div>

            <div className="flex flex-col items-start p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:bg-slate-50/50 transition-all duration-300">
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 mb-4">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">
                Accurate Tax Slab Rates
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Presets for standard GST slabs (5%, 12%, 18%, 28%) are kept up to date with the latest taxation standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Section / FAQ */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900">
              Understanding GST Calculation
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Frequently asked questions about calculating Goods and Services Tax.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h3 className="font-heading text-base font-bold text-slate-900 flex items-start space-x-2">
                <HelpCircle className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                <span>How is GST added?</span>
              </h3>
              <p className="mt-2 text-sm text-slate-600 pl-7 leading-relaxed">
                GST is added to the base price of goods or services. The formula is:
                <br />
                <code className="inline-block bg-slate-50 px-2 py-1 rounded border text-xs text-indigo-600 font-mono mt-2">
                  GST Amount = Base Value × (GST Rate % / 100)
                </code>
                <br />
                <code className="inline-block bg-slate-50 px-2 py-1 rounded border text-xs text-indigo-600 font-mono mt-1">
                  Total Value = Base Value + GST Amount
                </code>
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h3 className="font-heading text-base font-bold text-slate-900 flex items-start space-x-2">
                <HelpCircle className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                <span>How do you calculate reverse GST?</span>
              </h3>
              <p className="mt-2 text-sm text-slate-600 pl-7 leading-relaxed">
                To extract the original base price from a GST-inclusive total, use the formula:
                <br />
                <code className="inline-block bg-slate-50 px-2 py-1 rounded border text-xs text-indigo-600 font-mono mt-2">
                  Base Value = GST Inclusive Total / (1 + (GST Rate % / 100))
                </code>
                <br />
                <code className="inline-block bg-slate-50 px-2 py-1 rounded border text-xs text-indigo-600 font-mono mt-1">
                  GST Amount = GST Inclusive Total - Base Value
                </code>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
