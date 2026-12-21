import { useState } from 'react';
import { Compass, Download, Menu, X } from 'lucide-react';

interface NavbarProps {
  onDownloadCV: () => void;
}

export function Navbar({ onDownloadCV }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white shadow-sm group-hover:bg-teal-700 transition-colors">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-slate-900">Derick Mauwa</span>
            <span className="ml-1.5 rounded bg-teal-50 px-1.5 py-0.5 text-xs font-semibold text-teal-700 border border-teal-200">
              GeoDev
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a href="#home" className="hover:text-teal-700 transition-colors">Home</a>
          <a href="#research-map" className="hover:text-teal-700 transition-colors">Research Map</a>
          <a href="#projects" className="hover:text-teal-700 transition-colors">Projects</a>
          <a href="#certifications" className="hover:text-teal-700 transition-colors">Certifications</a>
          <a href="#contact" className="hover:text-teal-700 transition-colors">Contact</a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onDownloadCV}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download CV
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <a href="#home" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-teal-700">Home</a>
          <a href="#research-map" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-teal-700">Research Map</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-teal-700">Projects</a>
          <a href="#certifications" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-teal-700">Certifications</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-teal-700">Contact</a>
          <button
            onClick={() => { onDownloadCV(); setMobileMenuOpen(false); }}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white"
          >
            <Download className="h-4 w-4" />
            Download CV
          </button>
        </div>
      )}
    </header>
  );
}