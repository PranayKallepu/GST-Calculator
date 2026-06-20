import Link from "next/link";
import { Calculator } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-100 transition-all duration-300 group-hover:scale-105 group-hover:bg-indigo-700">
            <Calculator className="h-5 w-5" />
          </div>
          <span className="font-heading text-xl font-bold tracking-tight text-slate-900">
            GST<span className="text-indigo-600">Calc</span>
          </span>
        </Link>

        <div className="flex items-center space-x-4">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-slate-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 transition-all duration-300 shadow-sm"
            style={{ margin: 0 }}
          >
            <span className="relative px-4 py-2 transition-all ease-in duration-700 bg-white rounded-md group-hover:bg-opacity-0 text-slate-800 group-hover:text-white font-semibold">
              Built for Digital Heroes
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
