"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Check, Sparkles, HelpCircle } from "lucide-react";

type Tab = "add" | "remove";

const GST_RATES = [5, 12, 18, 28];

export default function GSTCalculator() {
  const [activeTab, setActiveTab] = useState<Tab>("add");
  const [amount, setAmount] = useState<string>("1000");
  const [rate, setRate] = useState<number>(18);
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  // Calculation states
  const [results, setResults] = useState<{
    original: number;
    gstAmount: number;
    total: number;
  }>({ original: 1000, gstAmount: 180, total: 1180 });

  const calculate = (val: string, currentRate: number, mode: Tab) => {
    if (!val) {
      setError("Please enter an amount.");
      setResults({ original: 0, gstAmount: 0, total: 0 });
      return;
    }

    const numVal = parseFloat(val);
    if (isNaN(numVal)) {
      setError("Please enter a valid number.");
      setResults({ original: 0, gstAmount: 0, total: 0 });
      return;
    }

    if (numVal < 0) {
      setError("Amount cannot be negative.");
      setResults({ original: 0, gstAmount: 0, total: 0 });
      return;
    }

    setError("");

    if (mode === "add") {
      const gstAmt = numVal * (currentRate / 100);
      const totalAmt = numVal + gstAmt;
      setResults({
        original: numVal,
        gstAmount: gstAmt,
        total: totalAmt,
      });
    } else {
      const baseAmt = numVal / (1 + currentRate / 100);
      const gstAmt = numVal - baseAmt;
      setResults({
        original: baseAmt,
        gstAmount: gstAmt,
        total: numVal,
      });
    }
  };

  // Recalculate on input change
  useEffect(() => {
    calculate(amount, rate, activeTab);
  }, [amount, rate, activeTab]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setAmount(val);
  };

  const handleReset = () => {
    setAmount("");
    setRate(18);
    setError("");
    setResults({ original: 0, gstAmount: 0, total: 0 });
  };

  const handleCopy = async () => {
    if (error || !amount) return;

    const formatter = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    });

    const modeText = activeTab === "add" ? "GST Calculator (Add GST)" : "Reverse GST Calculator (Remove GST)";
    const textToCopy = `
=== GST Calculation Results ===
Type: ${modeText}
Rate: ${rate}%
-----------------------------
Base Amount: ${formatter.format(results.original)}
GST Amount: ${formatter.format(results.gstAmount)}
Total Amount: ${formatter.format(results.total)}
=============================
Calculated via GSTCalc
    `.trim();

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy results: ", err);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(val);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      {/* Tab Switcher */}
      <div className="flex p-1 space-x-1 bg-slate-100 rounded-xl mb-8 card-shadow">
        <button
          onClick={() => setActiveTab("add")}
          className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all duration-200 ${
            activeTab === "add"
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
          }`}
        >
          Add GST
        </button>
        <button
          onClick={() => setActiveTab("remove")}
          className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all duration-200 ${
            activeTab === "remove"
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
          }`}
        >
          Remove GST (Reverse)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Panel */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 card-shadow border border-slate-100 space-y-6">
          <div>
            <label
              htmlFor="amount"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              {activeTab === "add" ? "Original Amount" : "Total Amount (GST Inclusive)"}
            </label>
            <div className="relative rounded-xl shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                <span className="text-slate-500 font-medium sm:text-base">₹</span>
              </div>
              <input
                type="number"
                name="amount"
                id="amount"
                className={`block w-full rounded-xl border ${
                  error ? "border-red-300 focus:border-red-500 focus:ring-red-500" : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"
                } py-3 pl-8 pr-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-0 sm:text-base transition-colors`}
                placeholder="0.00"
                value={amount}
                onChange={handleAmountChange}
                min="0"
                step="any"
              />
            </div>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">
              GST Rate
            </label>
            <div className="grid grid-cols-4 gap-3">
              {GST_RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRate(r)}
                  className={`py-3 px-2 text-center rounded-xl font-semibold border transition-all duration-200 ${
                    rate === r
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100 scale-[1.02]"
                      : "bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-slate-50"
                  }`}
                >
                  {r}%
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t border-slate-100">
            <button
              onClick={handleReset}
              className="flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
            <button
              onClick={handleCopy}
              disabled={!!error || !amount}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                error || !amount
                  ? "bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-100"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Results</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl"></div>
          
          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-heading text-lg font-bold tracking-tight">
                Calculation Summary
              </h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {activeTab === "add" ? "Standard" : "Reverse"}
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-slate-300">
                <span className="text-sm font-medium">
                  {activeTab === "add" ? "Original Base Price" : "Calculated Base Price"}
                </span>
                <span className="font-semibold text-white">
                  {formatCurrency(results.original)}
                </span>
              </div>

              <div className="flex justify-between items-center text-slate-300">
                <span className="text-sm font-medium">GST ({rate}%)</span>
                <span className="font-semibold text-emerald-400">
                  + {formatCurrency(results.gstAmount)}
                </span>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between items-baseline">
                <span className="text-base font-bold text-white">Total Price</span>
                <span className="text-3xl font-bold font-heading text-white">
                  {formatCurrency(results.total)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 relative z-10 flex items-center space-x-3 text-xs text-indigo-200">
            <Sparkles className="h-4 w-4 text-indigo-400 shrink-0" />
            <p>
              Values are calculated based on GST tax rate of {rate}% in India.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
