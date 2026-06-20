import { Github, Mail, User } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200 bg-white py-8 sm:py-12 mt-auto">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Column */}
          <div className="flex flex-col space-y-3">
            <span className="font-heading text-lg font-bold text-slate-900">
              GST<span className="text-indigo-600">Calc</span>
            </span>
            <p className="text-sm text-slate-500 max-w-xs">
              Fast, reliable, and user-friendly GST calculation tool designed for businesses, freelancers, and professionals.
            </p>
          </div>

          {/* Contact Details Column */}
          <div className="flex flex-col space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-400">
              Developer Info
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-center space-x-2">
                <User className="h-4 w-4 text-slate-400" />
                <span className="font-medium text-slate-900">Pranay Kallepu</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-slate-400" />
                <a
                  href="mailto:pranaykallepu@gmail.com"
                  className="hover:text-indigo-600 hover:underline transition-colors"
                >
                  pranaykallepu@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Links / GitHub Column */}
          <div className="flex flex-col space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-400">
              Resources
            </h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-center space-x-2">
                <Github className="h-4 w-4 text-slate-400" />
                <a
                  href="https://github.com/pranaykallepu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-600 hover:underline transition-colors"
                >
                  GitHub Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>&copy; {currentYear} GSTCalc. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            Made with Next.js, Tailwind CSS &amp; TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
}
