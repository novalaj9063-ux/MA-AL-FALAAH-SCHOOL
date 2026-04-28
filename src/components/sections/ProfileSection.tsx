
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";
import { Target, Eye, Landmark, Award } from "lucide-react";

export default function ProfileSection() {
  const historyImg = PlaceHolderImages.find(img => img.id === "academic-program-science");

  return (
    <section id="about" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <span className="text-primary font-semibold tracking-widest uppercase text-sm">Profil Sekolah</span>
              <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary leading-tight">Tradisi Keunggulan Sejak 1995</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                MA AL-FALAAH berkomitmen untuk menciptakan lingkungan pendidikan yang dinamis, di mana nilai-nilai spiritual bertemu dengan kemajuan intelektual.
              </p>
            </div>

            <Tabs defaultValue="mission" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-muted h-12">
                <TabsTrigger value="mission" className="font-bold">Misi</TabsTrigger>
                <TabsTrigger value="vision" className="font-bold">Visi</TabsTrigger>
                <TabsTrigger value="history" className="font-bold">Sejarah</TabsTrigger>
              </TabsList>
              
              <TabsContent value="mission" className="mt-6 space-y-4 animate-in fade-in duration-500">
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-muted-foreground">Menyelenggarakan pendidikan menengah yang berkualitas tinggi berbasis nilai-nilai Islam yang moderat dan universal.</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-muted-foreground">Mendorong pencapaian akademik dan non-akademik siswa melalui pengembangan minat dan bakat yang terarah.</p>
                </div>
              </TabsContent>

              <TabsContent value="vision" className="mt-6 animate-in fade-in duration-500">
                <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                  <div className="flex items-center gap-3 mb-4">
                    <Eye className="h-6 w-6 text-primary" />
                    <h4 className="text-xl font-headline font-bold text-primary">Visi Utama</h4>
                  </div>
                  <p className="text-lg font-medium text-primary/80 italic">
                    "Menjadi pusat unggulan pendidikan Islam yang menghasilkan pemimpin masa depan yang cerdas, berintegritas, dan berwawasan global."
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="history" className="mt-6 animate-in fade-in duration-500">
                <div className="flex items-start gap-4">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Landmark className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Berdiri di atas lahan seluas 2 hektar, MA AL-FALAAH bermula dari sebuah yayasan sederhana dengan 50 siswa. Kini, kami telah meluluskan ribuan alumni yang berkiprah di berbagai bidang profesional baik nasional maupun internasional.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={historyImg?.imageUrl || "https://picsum.photos/seed/history/800/600"}
              alt="School Profile"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-8">
              <div className="text-white space-y-2">
                <p className="text-accent font-bold uppercase tracking-widest text-xs">Kampus Utama</p>
                <p className="text-2xl font-headline font-bold">Fasilitas Modern untuk Generasi Penerus</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
