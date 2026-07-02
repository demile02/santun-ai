const API_ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

const allowedStatuses = ['Aman', 'Berisiko', 'Toxic'];

function buildPrompt(comment) {
  return `Anda adalah analis etika digital untuk mahasiswa Indonesia.
Tugas Anda adalah menganalisis komentar media sosial dalam bahasa Indonesia informal.

Analisis komentar pengguna berdasarkan 5 hal:

tentukan apakah komentar termasuk Aman, Berisiko, atau Toxic
berikan toxic score 0-100
tentukan kategori toxic jika ada, seperti:
Body Shaming
Ejekan Fisik/Penampilan
Sindiran Merendahkan
Penghinaan Personal
Sarkasme Menyakiti
Aman
jelaskan secara singkat alasan analisis
berikan 2-3 alternatif komentar yang lebih sopan, natural, dan tetap ekspresif
berikan empathy insight tentang dampak potensial komentar bagi penerima

Aturan penting:

Fokus pada konteks mahasiswa Indonesia dan bahasa media sosial.
Jangan terlalu kaku; bedakan komentar yang benar-benar toxic dengan komentar kritik biasa.
Jika komentar merupakan kritik yang sopan, status bisa Aman.
Jika komentar mengandung unsur merendahkan, body shaming, mempermalukan, atau penghinaan personal, tandai Berisiko atau Toxic sesuai tingkatannya.
Reframe harus tetap terdengar natural, bukan bahasa formal yang aneh.
Kembalikan output hanya dalam format JSON valid dengan struktur:
status
toxicScore
categories
reason
reframes
empathyInsight

Komentar pengguna:
"${comment}"`;
}

function extractJson(text) {
  const cleaned = text
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');

  if (start === -1 || end === -1) {
    throw new Error('AI tidak mengembalikan JSON valid.');
  }

  return JSON.parse(cleaned.slice(start, end + 1));
}

function normalizeAnalysis(data) {
  const status = allowedStatuses.includes(data.status) ? data.status : 'Berisiko';
  const toxicScore = Number.isFinite(Number(data.toxicScore))
    ? Math.min(100, Math.max(0, Math.round(Number(data.toxicScore))))
    : 50;

  return {
    status,
    toxicScore,
    categories: Array.isArray(data.categories) && data.categories.length ? data.categories : ['Aman'],
    reason:
      typeof data.reason === 'string' && data.reason.trim()
        ? data.reason.trim()
        : 'Analisis tidak memberikan alasan yang cukup jelas.',
    reframes: Array.isArray(data.reframes)
      ? data.reframes.filter(Boolean).slice(0, 3)
      : ['Coba sampaikan maksudmu dengan kalimat yang lebih spesifik dan menghargai penerima.'],
    empathyInsight:
      typeof data.empathyInsight === 'string' && data.empathyInsight.trim()
        ? data.empathyInsight.trim()
        : 'Pertimbangkan bagaimana komentar ini akan terasa jika dibaca di ruang publik.',
  };
}

export async function analyzeComment(comment) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error('VITE_GEMINI_API_KEY belum diisi di .env.local.');
  }

  const response = await fetch(`${API_ENDPOINT}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: buildPrompt(comment) }],
        },
      ],
      generationConfig: {
        temperature: 0.35,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini API gagal dengan status ${response.status}.`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error('Respons AI kosong.');
  }

  return normalizeAnalysis(extractJson(text));
}
