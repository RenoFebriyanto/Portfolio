/* ============================================================
   CERTIFICATES DATA — single source of truth
   Tambah / edit / hapus sertifikat di sini.
   Jika jumlah sertifikat > 1 dan melebihi lebar layar,
   section Certificates otomatis mengaktifkan scroll-stop horizontal.
   ============================================================ */

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  category: string;
  date: string;
  credentialId?: string;
  description: string;
  previewImage?: string;
  pdfUrl?: string;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: 'Certificate of Appreciation — SpaceJam',
    issuer: 'UKM GameSpace',
    category: 'Game Jam · Finalist',
    date: '13 June 2026',
    credentialId: '153/SPACEJAM-I/UKM-GAMESPACE/VI/2026',
    description:
      'Awarded to Reno Febriyanto as Finalist at SpaceJam Game Jam competition.',
    pdfUrl: '/Assets/certificates/spacejam-finalist-2026.pdf',
  },
];
