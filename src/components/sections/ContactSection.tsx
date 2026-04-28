
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Send, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Pesan Terkirim!",
        description: "Kami akan segera menghubungi Anda melalui email atau telepon.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-semibold tracking-widest uppercase text-sm">Hubungi Kami</span>
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Mari Berdiskusi</h2>
          <p className="text-muted-foreground">
            Ada pertanyaan atau ingin menjadwalkan kunjungan sekolah? Tim kami siap membantu Anda dengan informasi yang Anda butuhkan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div className="space-y-6">
            <Card className="border-none shadow-sm bg-white">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-primary font-headline">Alamat Kampus</h4>
                  <p className="text-sm text-muted-foreground">Jl. Pendidikan No. 45, Kebon Jeruk, Jakarta Barat, 11530</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-primary font-headline">Hubungi Kami</h4>
                  <p className="text-sm text-muted-foreground">+62 21 555 0123</p>
                  <p className="text-sm text-muted-foreground">+62 812 3456 7890 (WhatsApp)</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-primary font-headline">Email Resmi</h4>
                  <p className="text-sm text-muted-foreground">info@alfalaah-connect.sch.id</p>
                  <p className="text-sm text-muted-foreground">ppdb@alfalaah-connect.sch.id</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-white">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-primary font-headline">Jam Operasional</h4>
                  <p className="text-sm text-muted-foreground">Senin - Jumat: 07:30 - 15:30</p>
                  <p className="text-sm text-muted-foreground">Sabtu: 08:00 - 12:00</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg border-none">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nama Lengkap</Label>
                      <Input id="name" placeholder="Contoh: Budi Santoso" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Alamat Email</Label>
                      <Input id="email" type="email" placeholder="email@contoh.com" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subjek</Label>
                    <Input id="subject" placeholder="Apa yang ingin Anda tanyakan?" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Pesan Anda</Label>
                    <Textarea
                      id="message"
                      placeholder="Tuliskan pesan detail Anda di sini..."
                      className="min-h-[150px]"
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90" disabled={loading}>
                    {loading ? "Mengirim..." : (
                      <>
                        Kirim Pesan <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
