import { MessageCircleWarning, SmilePlus, UserRoundX } from 'lucide-react';

const problems = [
  {
    icon: SmilePlus,
    title: 'Toxic comment sering dianggap candaan',
    text: 'Kalimat yang terlihat lucu di grup atau kolom komentar bisa tetap menyakiti orang yang menerimanya.',
  },
  {
    icon: UserRoundX,
    title: 'Korban sering diam',
    text: 'Banyak orang memilih diam karena takut dicap terlalu sensitif atau tidak bisa bercanda.',
  },
  {
    icon: MessageCircleWarning,
    title: 'Ejekan fisik dinormalisasi',
    text: 'Body shaming dan sindiran penampilan sering dibungkus dengan “cuma bercanda”.',
  },
];

export default function ProblemSection() {
  return (
    <section id="tentang" className="bg-slate-50 px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="font-semibold text-santun-blue">Kenapa ini penting?</p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
            Tidak semua candaan itu aman.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Komentar yang terasa lucu bagi pengirim bisa terasa menyakitkan bagi penerima.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {problems.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-soft"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-50 text-cyan-700">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
