import { AlertCircle, CheckCircle2, HeartHandshake, Loader2, ShieldAlert } from 'lucide-react';

const statusStyles = {
  Aman: {
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    bar: 'from-emerald-400 to-cyan-400',
    icon: CheckCircle2,
  },
  Berisiko: {
    badge: 'bg-amber-50 text-amber-700 ring-amber-200',
    bar: 'from-amber-300 to-orange-400',
    icon: AlertCircle,
  },
  Toxic: {
    badge: 'bg-rose-50 text-rose-700 ring-rose-200',
    bar: 'from-rose-400 to-red-500',
    icon: ShieldAlert,
  },
};

export default function ResultPanel({ result, isLoading, error }) {
  if (isLoading) {
    return (
      <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-soft">
        <div className="flex items-center gap-3 text-slate-700">
          <Loader2 className="animate-spin text-santun-blue" size={22} />
          <span className="font-semibold">Menganalisis komentar...</span>
        </div>
        <div className="mt-6 space-y-4">
          <div className="h-24 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-16 animate-pulse rounded-2xl bg-slate-100" />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
            <div className="h-20 animate-pulse rounded-2xl bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-[2rem] border border-rose-100 bg-rose-50 p-6 text-rose-800 shadow-soft">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5" size={22} />
          <div>
            <h3 className="font-bold">Terjadi kesalahan saat menganalisis komentar.</h3>
            <p className="mt-2 text-sm leading-6">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex min-h-[420px] items-center justify-center rounded-[2rem] border border-dashed border-slate-200 bg-white p-8 text-center shadow-soft">
        <div>
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-cyan-50 text-cyan-700">
            <HeartHandshake size={26} />
          </div>
          <h3 className="mt-5 text-xl font-bold text-slate-950">Hasil analisis akan muncul di sini.</h3>
          <p className="mt-3 max-w-sm leading-7 text-slate-600">
            Masukkan komentar atau pilih contoh cepat untuk melihat status, score, kategori, dan
            alternatif kalimat yang lebih santun.
          </p>
        </div>
      </div>
    );
  }

  const styles = statusStyles[result.status] ?? statusStyles.Berisiko;
  const StatusIcon = styles.icon;

  return (
    <div className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-soft sm:p-6">
      <div className="rounded-3xl bg-slate-950 p-5 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-200">Status & Toxic Score</p>
            <div className="mt-2 flex items-center gap-3">
              <StatusIcon size={24} />
              <h3 className="text-2xl font-bold">{result.status}</h3>
            </div>
          </div>
          <span className={`w-fit rounded-full px-4 py-2 text-sm font-bold ring-1 ${styles.badge}`}>
            {result.toxicScore}/100
          </span>
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/12">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${styles.bar}`}
            style={{ width: `${result.toxicScore}%` }}
          />
        </div>
      </div>

      <div className="mt-5">
        <p className="text-sm font-bold uppercase tracking-wide text-slate-500">Kategori</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {result.categories.map((category) => (
            <span
              key={category}
              className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      <section className="mt-5 rounded-3xl bg-slate-50 p-5">
        <h4 className="font-bold text-slate-950">Alasan</h4>
        <p className="mt-2 leading-7 text-slate-600">{result.reason}</p>
      </section>

      <section className="mt-5">
        <h4 className="font-bold text-slate-950">Alternatif Komentar</h4>
        <div className="mt-3 grid gap-3">
          {result.reframes.map((reframe, index) => (
            <div key={`${reframe}-${index}`} className="rounded-2xl border border-cyan-100 bg-cyan-50 p-4">
              <p className="text-sm font-semibold text-cyan-800">Versi {index + 1}</p>
              <p className="mt-2 leading-7 text-slate-700">{reframe}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5 rounded-3xl border border-violet-100 bg-violet-50 p-5">
        <div className="flex items-center gap-2 font-bold text-violet-800">
          <HeartHandshake size={20} />
          Empathy Insight
        </div>
        <p className="mt-2 leading-7 text-slate-700">{result.empathyInsight}</p>
      </section>
    </div>
  );
}
