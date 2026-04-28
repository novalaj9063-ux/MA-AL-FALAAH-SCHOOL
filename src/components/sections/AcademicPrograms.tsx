
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";
import { Microscope, Languages, BrainCircuit, Music } from "lucide-react";

const programs = [
  {
    title: "MIPA (Matematika & Ilmu Pengetahuan Alam)",
    description: "Fokus pada penguasaan sains dan teknologi dengan fasilitas laboratorium modern.",
    icon: Microscope,
    image: PlaceHolderImages.find(img => img.id === "academic-program-science"),
    color: "border-blue-500"
  },
  {
    title: "IPS (Ilmu Pengetahuan Sosial)",
    description: "Membentuk pemahaman kritis tentang dinamika sosial, ekonomi, dan sejarah bangsa.",
    icon: Languages,
    image: PlaceHolderImages.find(img => img.id === "academic-program-humanities"),
    color: "border-cyan-500"
  },
  {
    title: "Bahasa & Budaya",
    description: "Penguasaan bahasa asing (Arab, Inggris, Jepang) dan pelestarian nilai budaya Islami.",
    icon: BrainCircuit,
    image: PlaceHolderImages.find(img => img.id === "faculty-member-1"),
    color: "border-purple-500"
  },
  {
    title: "Program Tahfidz",
    description: "Program unggulan penghafal Al-Qur'an dengan metode talaqqi yang teruji.",
    icon: Music,
    image: PlaceHolderImages.find(img => img.id === "faculty-member-2"),
    color: "border-amber-500"
  }
];

export default function AcademicPrograms() {
  return (
    <section id="programs" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-semibold tracking-widest uppercase text-sm">Kurikulum Unggulan</span>
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Program Akademik</h2>
          <p className="text-muted-foreground">
            Kami menyediakan beragam pilihan peminatan yang dirancang untuk membekali siswa dengan keahlian yang relevan dengan tantangan abad ke-21.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, idx) => (
            <Card key={idx} className={`group overflow-hidden border-t-4 ${program.color} shadow-sm hover:shadow-xl transition-all duration-300`}>
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={program.image?.imageUrl || "https://placehold.co/600x400"}
                  alt={program.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300" />
              </div>
              <CardHeader className="relative -mt-8 bg-white mx-4 rounded-lg shadow-sm border p-4">
                <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center mb-2 group-hover:rotate-12 transition-transform">
                  <program.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-lg font-headline font-bold text-primary">{program.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {program.description}
                </p>
                <button className="mt-4 text-primary font-bold text-sm inline-flex items-center gap-2 hover:translate-x-1 transition-transform">
                  Detail Program <span>&rarr;</span>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
