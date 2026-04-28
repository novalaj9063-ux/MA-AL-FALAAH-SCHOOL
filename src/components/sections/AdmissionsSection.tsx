
"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, FileText, UserPlus, HelpCircle } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Pendaftaran Online",
    desc: "Isi formulir pendaftaran melalui portal PPDB resmi kami."
  },
  {
    icon: FileText,
    title: "Verifikasi Berkas",
    desc: "Unggah dokumen pendukung (Ijazah, Akta Kelahiran, Kartu Keluarga)."
  },
  {
    icon: CheckCircle2,
    title: "Tes Seleksi",
    desc: "Ikuti ujian masuk akademik dan wawancara peminatan."
  }
];

const faqs = [
  {
    q: "Kapan pendaftaran siswa baru dimulai?",
    a: "Pendaftaran Gelombang 1 dibuka dari Januari hingga Maret, sedangkan Gelombang 2 pada April hingga Juni setiap tahunnya."
  },
  {
    q: "Apa saja dokumen yang diperlukan untuk mendaftar?",
    a: "Dokumen wajib meliputi FC Ijazah/SKL, FC Akta Kelahiran, FC Kartu Keluarga, dan Pas Foto terbaru ukuran 3x4."
  },
  {
    q: "Apakah ada program beasiswa?",
    a: "Ya, kami menyediakan beasiswa Prestasi Akademik, Beasiswa Tahfidz Al-Qur'an, dan Beasiswa Bantuan Pendidikan bagi keluarga kurang mampu."
  },
  {
    q: "Apakah sekolah menyediakan asrama (Boarding)?",
    a: "Ya, MA AL-FALAAH memiliki fasilitas asrama putra dan putri dengan program pembinaan keagamaan intensif."
  }
];

export default function AdmissionsSection() {
  return (
    <section id="admissions" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-primary font-semibold tracking-widest uppercase text-sm">Informasi Pendaftaran</span>
              <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary leading-tight">Mulai Perjalanan Akademik Anda di Sini</h2>
              <p className="text-muted-foreground text-lg">
                Jadilah bagian dari komunitas pembelajar yang dinamis. Kami menyambut siswa yang memiliki semangat untuk berkembang dan berkontribusi.
              </p>
            </div>

            <div className="space-y-6">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl bg-background border border-transparent hover:border-primary/20 transition-all">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary font-headline">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90">Panduan Pendaftaran Lengkap</Button>
              <Button size="lg" variant="outline">Unduh Brosur (PDF)</Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            
            <Card className="relative z-10 glass-morphism shadow-2xl overflow-hidden border-white/40">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <HelpCircle className="h-6 w-6 text-accent" />
                  <h3 className="text-2xl font-bold font-headline text-primary">Pertanyaan Umum (FAQ)</h3>
                </div>
                
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem key={idx} value={`item-${idx}`} className="border-b-primary/10">
                      <AccordionTrigger className="text-left font-semibold text-primary/80 hover:text-primary transition-colors py-4">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                <div className="mt-8 p-4 bg-primary/5 rounded-lg border border-primary/10 text-center">
                  <p className="text-sm text-primary font-medium mb-3">Punya pertanyaan lain? Gunakan asisten AI kami.</p>
                  <Button variant="link" className="text-accent hover:text-accent/80 font-bold p-0">
                    Coba AI Chat Assistant &rarr;
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
