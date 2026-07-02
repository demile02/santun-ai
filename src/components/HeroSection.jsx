import { ArrowRight, HeartHandshake, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,0.16),transparent_28%),radial-gradient(circle_at_85%_10%,rgba(124,58,237,0.12),transparent_30%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-6 lg:grid-cols-[1fr_0.86fr] lg:px-8 lg:pb-24 lg:pt-20">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-100 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-800">
            <ShieldCheck size={16} />
            Cek komentarmu sebelum melukai orang lain.
          </div>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
            Saring komentarmu, jaga perasaan orang lain.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Website berbasis AI untuk membantu mahasiswa mengenali toxic comment, memahami
            dampaknya, dan menemukan cara berkomentar yang lebih sopan.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#checker"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Coba Sekarang
              <ArrowRight size={18} />
            </a>
            <a
              href="#fitur"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300"
            >
              Lihat Fitur
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-100 bg-white p-4 shadow-glow">
          <div className="rounded-[1.5rem] bg-slate-950 p-4 text-white">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-200">Preview Analisis</p>
                <h2 className="text-xl font-bold">Komentar terdeteksi</h2>
              </div>
              <span className="rounded-full bg-amber-400/15 px-3 py-1 text-sm font-semibold text-amber-200">
                Berisiko
              </span>
            </div>
            <div className="rounded-2xl bg-white/8 p-4">
              <p className="text-sm text-slate-300">Komentar</p>
              <p className="mt-2 text-lg font-semibold">“Gendutan ya sekarang wkwk”</p>
            </div>
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm text-slate-300">
                <span>Toxic Score</span>
                <span>74/100</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-amber-300 to-rose-400" />
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4 text-slate-900">
                <p className="text-sm font-semibold text-santun-blue">Reframe</p>
                <p className="mt-2 text-sm leading-6">
                  “Lama nggak lihat, semoga kamu sehat dan baik-baik aja ya.”
                </p>
              </div>
              <div className="rounded-2xl bg-cyan-50 p-4 text-slate-900">
                <div className="flex items-center gap-2 text-sm font-semibold text-cyan-700">
                  <HeartHandshake size={16} />
                  Empathy Insight
                </div>
                <p className="mt-2 text-sm leading-6">
                  Komentar fisik bisa membuat penerima merasa malu atau overthinking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
