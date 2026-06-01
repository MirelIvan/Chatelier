'use client';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0d0d0d] text-white gap-4">
      <span className="text-6xl">💃</span>
      <h1 className="text-4xl font-black">404</h1>
      <p className="text-white/50">Pagina nu a fost găsită</p>
      <a href="/ro" className="text-[#c5a05f] text-sm hover:underline">← Înapoi Acasă</a>
    </div>
  );
}
