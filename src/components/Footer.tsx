export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#f8fafc] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8 text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Derick Omondi Mauwa. All rights reserved.</p>
        <p>Built with React, TypeScript &amp; Leaflet</p>
      </div>
    </footer>
  );
}