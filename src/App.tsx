import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ResearchMap } from './components/ResearchMap';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const handleDownloadCV = () => {
    const pdfContent = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count cl1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 612 792] /Contents 5 0 R >> endobj
4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
5 0 obj << /Length 140 >> stream
BT /F1 20 Tf 50 700 Td (DERICK OMONDI MAUWA - CURRICULUM VITAE) Tj 0 -35 Td /F1 12 Tf (Geomatics & GIS Specialist) Tj 0 -25 Td (Connect GET /api/cv for production PDF.) Tj ET
endstream endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000309 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
499
%%EOF`;
    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Derick_Omondi_Mauwa_CV.pdf';
    a.click();
    URL.revokeObjectURL(url);
    showToast('CV download started (Ready to wire to GET /api/cv in Node.js backend).');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-sans antialiased">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl border border-slate-700">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <Navbar onDownloadCV={handleDownloadCV} />
      <Hero onDownloadCV={handleDownloadCV} />
      <ResearchMap />
      <Projects />
      <Certifications onShowToast={showToast} />
      <Contact onShowToast={showToast} />
      <Footer />
    </div>
  );
}