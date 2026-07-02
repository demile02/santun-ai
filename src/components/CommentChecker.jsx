import { useState } from 'react';
import { ArrowRight, MessageSquareText, Sparkles } from 'lucide-react';
import ResultPanel from './ResultPanel.jsx';
import { analyzeComment } from '../lib/analyzeComment.js';
import { defaultAnalysis, quickExamples } from '../data/examples.js';

const defaultComment = 'Gendutan ya sekarang wkwk';

export default function CommentChecker() {
  const [comment, setComment] = useState(defaultComment);
  const [result, setResult] = useState(defaultAnalysis);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleAnalyze() {
    if (!comment.trim()) {
      setError('Komentar belum diisi. Tulis komentar yang ingin dicek terlebih dahulu.');
      setResult(null);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const analysis = await analyzeComment(comment.trim());
      setResult(analysis);
    } catch (err) {
      setResult(null);
      setError(err.message || 'Coba lagi beberapa saat lagi.');
    } finally {
      setIsLoading(false);
    }
  }

  function fillExample(example) {
    setComment(example);
    setError('');
  }

  return (
    <section id="checker" className="bg-slate-50 px-5 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2.25rem] border border-slate-100 bg-white p-4 shadow-glow sm:p-6 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="rounded-[2rem] bg-gradient-to-b from-slate-950 to-slate-900 p-5 text-white sm:p-7">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-cyan-200">
                  <MessageSquareText size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-cyan-200">Comment Checker</p>
                  <h2 className="text-2xl font-bold">Cek Komentarmu</h2>
                </div>
              </div>

              <p className="mt-5 leading-7 text-slate-300">
                Tidak semua candaan itu aman. Coba cek dulu sebelum komentar diposting.
              </p>

              <label htmlFor="comment" className="mt-7 block text-sm font-semibold text-slate-200">
                Komentar yang ingin dianalisis
              </label>
              <textarea
                id="comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                rows={8}
                className="mt-3 w-full resize-none rounded-3xl border border-white/10 bg-white px-4 py-4 text-base leading-7 text-slate-950 outline-none ring-cyan-300 transition placeholder:text-slate-400 focus:ring-4"
                placeholder="Contoh: Gendutan ya sekarang wkwk"
              />

              <div className="mt-5">
                <p className="mb-3 text-sm font-semibold text-slate-300">Contoh cepat</p>
                <div className="flex flex-wrap gap-2">
                  {quickExamples.map((example) => (
                    <button
                      key={example}
                      type="button"
                      onClick={() => fillExample(example)}
                      className="rounded-full border border-white/10 bg-white/8 px-3 py-2 text-left text-sm text-slate-200 transition hover:bg-white/14"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleAnalyze}
                disabled={isLoading}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-slate-950 shadow-soft transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isLoading ? (
                  <>
                    <Sparkles className="animate-pulse" size={18} />
                    Menganalisis komentar...
                  </>
                ) : (
                  <>
                    Analisis Komentar
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <p className="mt-4 text-sm leading-6 text-slate-400">
                Catatan: hasil AI bersifat edukatif untuk refleksi etika digital, bukan label
                permanen terhadap seseorang.
              </p>
            </div>

            <ResultPanel result={result} isLoading={isLoading} error={error} />
          </div>
        </div>
      </div>
    </section>
  );
}
