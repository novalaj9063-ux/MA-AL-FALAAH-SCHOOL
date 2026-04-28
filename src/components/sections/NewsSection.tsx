
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDays, Clock } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

const newsItems = [
  {
    title: "Pelepasan Wisudawan Angkatan ke-XXVIII: Menuju Perguruan Tinggi Impian",
    date: "12 Mei 2024",
    category: "Akademik",
    image: PlaceHolderImages.find(img => img.id === "news-graduation"),
    excerpt: "Sebanyak 350 siswa MA AL-FALAAH resmi dinyatakan lulus dan siap melanjutkan pendidikan ke PTN ternama..."
  },
  {
    title: "Juara Umum Olimpiade Sains Nasional Tingkat Provinsi",
    date: "5 Mei 2024",
    category: "Prestasi",
    image: PlaceHolderImages.find(img => img.id === "academic-program-science"),
    excerpt: "Tim Sains Al-Falaah berhasil memboyong 5 medali emas dalam ajang OSN-P tahun ini, melampaui target awal..."
  },
  {
    title: "Kunjungan Industri & Studi Banding ke Universitas Gadjah Mada",
    date: "28 April 2024",
    category: "Kegiatan",
    image: PlaceHolderImages.find(img => img.id === "news-sports"),
    excerpt: "Siswa kelas XI melakukan perjalanan edukasi ke Yogyakarta untuk mengenal lebih dekat lingkungan kampus UGM..."
  }
];

export default function NewsSection() {
  return (
    <section id="news" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="max-w-2xl space-y-4">
            <span className="text-primary font-semibold tracking-widest uppercase text-sm">Pembaruan Terkini</span>
            <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Berita & Pengumuman</h2>
            <p className="text-muted-foreground">Ikuti perkembangan terbaru mengenai kegiatan, prestasi, dan informasi penting dari lingkungan sekolah.</p>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
            Lihat Semua Berita
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {newsItems.map((news, idx) => (
            <article key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative h-56">
                <Image
                  src={news.image?.imageUrl || "https://placehold.co/800x500"}
                  alt={news.title}
                  fill
                  className="object-cover"
                />
                <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground font-bold">{news.category}</Badge>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="h-3.5 w-3.5" />
                    <span>{news.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>5 Menit Baca</span>
                  </div>
                </div>
                <h3 className="text-xl font-headline font-bold text-primary leading-tight hover:text-accent cursor-pointer transition-colors">
                  {news.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {news.excerpt}
                </p>
                <Link href="#" className="inline-flex items-center text-primary font-bold text-sm gap-2 group">
                  Baca Selengkapnya <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
import Link from "next/link";
