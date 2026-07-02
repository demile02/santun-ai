import { Bot, HeartPulse, WandSparkles } from 'lucide-react';

const features = [
  {
    icon: Bot,
    title: 'Toxic Comment Detector',
    text: 'Mendeteksi status komentar, toxic score, dan kategori masalah dengan konteks bahasa mahasiswa Indonesia.',
  },
  {
    icon: WandSparkles,
    title: 'Reframe Assistant',
    text: 'Mengubah komentar menjadi lebih sopan, tetap natural, dan tidak kehilangan maksud utama.',
  },
  {
    icon: HeartPulse,
    title: 'Empathy Insight',
    text: 'Menjelaskan dampak potensial komentar agar pengguna lebih sadar etika digital.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="fitur" className="bg-white px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold text-santun-purple">Fitur utama</p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
            Dari deteksi sampai kalimat pengganti.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="rounded-3xl border border-slate-100 bg-gradient-to-b from-white to-slate-50 p-6 shadow-soft"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-950">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{feature.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
