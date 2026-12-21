import { useState } from 'react';
import { Award, FileText, ExternalLink, Download, X } from 'lucide-react';
import { CERTIFICATES, type CertificateItem } from '../data/portfolioData';

interface CertificationsProps {
  onShowToast: (msg: string) => void;
}

export function Certifications({ onShowToast }: CertificationsProps) {
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);

  // Creates a valid minimal downloadable PDF Blob (swap with real /certificates/:filename later)
  const createMockPdfBlob = (title: string, subtitle: string): Blob => {
    const safeTitle = title.replace(/[()\\]/g, '');
    const safeSub = subtitle.replace(/[()\\]/g, '');
    const pdfContent = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 612 792] /Contents 5 0 R >> endobj
4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
5 0 obj << /Length 140 >> stream
BT /F1 20 Tf 50 700 Td (${safeTitle}) Tj 0 -35 Td /F1 12 Tf (${safeSub}) Tj 0 -25 Td (Connect GET /api/certificates/:filename for production PDF.) Tj ET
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
    return new Blob([pdfContent], { type: 'application/pdf' });
  };

  const handleViewCertificate = (cert: CertificateItem) => {
    const blob = createMockPdfBlob(cert.title, `${cert.issuer} - ${cert.date} | ID: ${cert.credentialId}`);
    const url = URL.createObjectURL(blob);
    setPdfPreviewUrl(url);
    setActiveCertificate(cert);
  };

  const handleCloseCertificate = () => {
    if (pdfPreviewUrl) URL.revokeObjectURL(pdfPreviewUrl);
    setPdfPreviewUrl(null);
    setActiveCertificate(null);
  };

  const handleDownloadCertificate = (cert: CertificateItem) => {
    const blob = createMockPdfBlob(cert.title, `${cert.issuer} - ${cert.date}`);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = cert.filename;
    a.click();
    URL.revokeObjectURL(url);
    onShowToast(`Downloading ${cert.filename} (API: GET /api/certificates/${cert.filename}).`);
  };

  return (
    <section id="certifications" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-200">
            <Award className="h-3.5 w-3.5" />
            Verified Credentials
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Certifications</h2>
          <p className="mt-2 text-slate-600">Preview or download official PDF certificates across Geomatics, GIS, ML, and Web Development.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CERTIFICATES.map((cert) => (
          <div key={cert.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-teal-300 transition-colors">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
                  <FileText className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  {cert.date}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{cert.title}</h3>
              <p className="mt-1 text-sm font-medium text-teal-700">{cert.issuer}</p>
              <p className="mt-2 text-sm text-slate-600">{cert.summary}</p>
              <div className="mt-3 text-xs text-slate-400">Credential ID: {cert.credentialId}</div>
            </div>

            <div className="mt-5 flex items-center gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => handleViewCertificate(cert)}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View PDF
              </button>
              <button
                onClick={() => handleDownloadCertificate(cert)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PDF Preview Modal */}
      {activeCertificate && pdfPreviewUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm">
          <div className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 bg-slate-50">
              <div>
                <h3 className="text-sm font-bold text-slate-900">{activeCertificate.title}</h3>
                <p className="text-xs text-slate-500">{activeCertificate.issuer} • ID: {activeCertificate.credentialId}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownloadCertificate(activeCertificate)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
                <button
                  onClick={handleCloseCertificate}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <iframe
              src={pdfPreviewUrl}
              title={activeCertificate.title}
              className="h-full w-full flex-1 bg-slate-100"
            />
          </div>
        </div>
      )}
    </section>
  );
}