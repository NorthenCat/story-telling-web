export type CaseStudy = {
  name: string;
  before: string;
  after: string;
  metric: string;
};

export type StoryContent = {
  /* Hero */
  headline: string;
  subline: string;

  /* Tension */
  tensionOpener: string;
  tensionParagraphs: string[];
  tensionPunch: string;

  /* Quote */
  quote: string;
  quoteAuthor: string;

  /* Method */
  methodIntro: string[];
  pillars: Array<{ title: string; body: string }>;

  /* Proof */
  proofNarrative: string[];
  metrics: Array<{ value: string; label: string; countTo?: number; suffix?: string }>;

  /* Invitation */
  closingHeadline: string;
  closingBody: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryCtaHref: string;
};

export const story: StoryContent = {
  /* ── Hero ── */
  headline: "Cerita yang tepat tidak perlu berteriak untuk didengar.",
  subline:
    "Chapter Studio membantu brand menemukan narasi yang membuat orang berhenti scrolling — dan mulai percaya.",

  /* ── Tension ── */
  tensionOpener: "Kamu sudah coba segalanya.",
  tensionParagraphs: [
    "Desain yang bersih. Copywriting yang dipoles berminggu-minggu. Campaign yang direncanakan matang. Budget iklan yang tidak sedikit.",
    "Semuanya terasa benar — sampai kamu buka dashboard dan angkanya tetap diam di tempat.",
    "Bukan produkmu yang kurang. Bukan timmu yang salah. Tapi ada satu hal yang sering terlewat di antara semua checklist itu:",
  ],
  tensionPunch:
    "Belum ada alasan emosional bagi orang untuk berhenti scrolling.",

  /* ── Quote ── */
  quote:
    "People don\u2019t buy products. They buy better versions of themselves.",
  quoteAuthor: "",

  /* ── Method ── */
  methodIntro: [
    "Ada satu pola yang kami temukan setelah bertahun-tahun membantu brand bercerita.",
    "Yang membuat orang bertahan bukan visual yang sempurna — tapi narasi yang terasa personal. Yang membuat mereka klik bukan diskon, tapi rasa \u201cini tentang aku.\u201d",
  ],
  pillars: [
    {
      title: "Temukan konflik",
      body: "Setiap cerita bagus dimulai dari ketegangan. Apa yang audiensmu takutkan kalau mereka tidak berubah?",
    },
    {
      title: "Bangun alur",
      body: "Struktur before \u2192 after yang membuat solusimu terasa seperti jawaban alami, bukan jualan paksa.",
    },
    {
      title: "Tutup dengan undangan",
      body: "Bukan tekanan. Bukan countdown timer. Hanya satu langkah kecil yang masuk akal.",
    },
  ],

  /* ── Proof ── */
  proofNarrative: [
    "Tiga bulan lalu, sebuah studio kreatif di Jakarta menghubungi kami. Mereka punya portofolio kuat dan klien repeat — tapi website mereka tidak pernah menghasilkan lead baru.",
    "Setelah audit, kami menemukan masalahnya bukan di traffic. Orang datang, tapi pergi sebelum sampai ke halaman kontak. Kontennya informatif, tapi tidak membuat orang merasa apa-apa.",
    "Kami mengganti struktur halaman menjadi alur naratif. Bukan mengubah apa yang mereka tawarkan — hanya cara mereka menceritakannya.",
  ],
  metrics: [
    {
      value: "42%",
      label: "Kenaikan lead berkualitas",
      countTo: 42,
      suffix: "%",
    },
    {
      value: "3.8%",
      label: "CTA click rate",
      countTo: 3.8,
      suffix: "%",
    },
    {
      value: "2.4\u00d7",
      label: "Waktu di halaman lebih lama",
      countTo: 2.4,
      suffix: "\u00d7",
    },
  ],

  /* ── Invitation ── */
  closingHeadline: "Setiap cerita besar dimulai dari chapter pertama.",
  closingBody:
    "Kalau kamu merasa ini tentang brand-mu, kita bisa mulai dari percakapan 20 menit. Tanpa pitch deck, tanpa komitmen — hanya obrolan jujur tentang ke mana arah ceritamu.",
  primaryCta: "Mulai chapter pertama",
  secondaryCta: "hello@chapter.studio",
  secondaryCtaHref: "mailto:hello@chapter.studio",
};
