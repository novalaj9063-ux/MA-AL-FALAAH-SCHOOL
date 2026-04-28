
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";
import { ArrowRight, BookOpen, Users, Globe } from "lucide-react";

export default function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === "school-hero");

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={heroImg?.imageUrl || "https://picsum.photos/seed/school/1920/1080"}
          alt="MA AL-FALAAH Campus"
          fill
          priority
          className="object-cover brightness-[0.4]"
          data-ai-hint="modern school campus"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-3xl space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 rounded-full px-4 py-1 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase text-accent">Pendaftaran Tahun Ajaran 2024/2025 Telah Dibuka</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold font-headline leading-tight">
            Membangun Masa Depan Berlandaskan <span className="text-accent italic">Iman & Ilmu</span>
          </h1>

          <p className="text-lg md:text-xl text-blue-100/90 leading-relaxed font-body">
            MA AL-FALAAH adalah lembaga pendidikan menengah yang berkomitmen mencetak generasi unggul, berakhlak mulia, dan kompeten secara global melalui kurikulum terpadu.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-14 px-8 text-base">
              Daftar Sekarang <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white/30 bg-white/10 hover:bg-white/20 h-14 px-8 text-base">
              Jelajahi Profil Sekolah
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/20">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-accent">
                <BookOpen className="h-5 w-5" />
                <span className="text-2xl font-bold font-headline">25+</span>
              </div>
              <span className="text-xs text-blue-100 uppercase tracking-widest">Program Akademik</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-accent">
                <Users className="h-5 w-5" />
                <span className="text-2xl font-bold font-headline">1200+</span>
              </div>
              <span className="text-xs text-blue-100 uppercase tracking-widest">Siswa Aktif</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-accent">
                <Globe className="h-5 w-5" />
                <span className="text-2xl font-bold font-headline">50+</span>
              </div>
              <span className="text-xs text-blue-100 uppercase tracking-widest">Kemitraan Luar Negeri</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
