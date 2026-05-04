import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200 pt-24 pb-12 mt-auto">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-8">
          
          {/* Left: Editorial Statement */}
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-[40px] font-black text-gray-900 tracking-tight mb-6 leading-tight">
              Concept Demonstration.
            </h2>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              This interface is a high-fidelity prototype designed to showcase the structural and visual direction of the platform. Data and interactions are conceptual.
            </p>
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-gray-300"></div>
              <div className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                Engineered by Webmatic
              </div>
            </div>
          </div>

          {/* Right: Clean Contact Links */}
          <div className="flex flex-col sm:flex-row gap-12 md:gap-24 w-full lg:w-auto">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Inquiries</span>
              <div className="flex flex-col gap-4">
                <a 
                  href="https://wa.me/919205665853" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group flex items-center gap-2 text-gray-900 text-lg font-semibold hover:text-[var(--color-primary)] transition-colors"
                >
                  WhatsApp
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[var(--color-primary)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a 
                  href="mailto:yashnandanshrivastava@gmail.com" 
                  className="group flex items-center gap-2 text-gray-900 text-lg font-semibold hover:text-[var(--color-primary)] transition-colors"
                >
                  Email
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[var(--color-primary)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Agency</span>
              <div className="flex flex-col gap-4">
                <a 
                  href="https://webmatic.tech" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group flex items-center gap-2 text-gray-900 text-lg font-semibold hover:text-[var(--color-primary)] transition-colors"
                >
                  webmatic.tech
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[var(--color-primary)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} Webmatic. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <span className="hover:text-gray-900 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-gray-900 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
