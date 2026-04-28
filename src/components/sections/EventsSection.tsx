
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, ChevronRight } from "lucide-react";

const events = [
  {
    title: "Open House & Parent Information Day",
    date: "15 Juni 2024",
    time: "08:00 - 12:00",
    location: "Aula Utama",
    type: "Admission"
  },
  {
    title: "Festival Seni Islami & Lomba Tahfidz",
    date: "20 Juni 2024",
    time: "09:00 - 16:00",
    location: "Lap. Basket",
    type: "Art & Culture"
  },
  {
    title: "Webinar: Strategi Masuk PTN Melalui SNBP",
    date: "22 Juni 2024",
    time: "13:30 - 15:30",
    location: "Online via Zoom",
    type: "Academic"
  }
];

export default function EventsSection() {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="space-y-6">
            <span className="text-primary font-semibold tracking-widest uppercase text-sm">Agenda Sekolah</span>
            <h2 className="text-4xl font-bold font-headline text-primary">Acara Mendatang</h2>
            <p className="text-muted-foreground">Catat tanggal-tanggal penting berikut untuk partisipasi aktif Anda dalam komunitas sekolah.</p>
            <div className="pt-4">
              <button className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
                Lihat Kalender Lengkap <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {events.map((event, idx) => (
              <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-all group cursor-pointer overflow-hidden">
                <CardContent className="p-0 flex">
                  <div className="w-24 bg-primary flex flex-col items-center justify-center text-white p-4 shrink-0 group-hover:bg-accent transition-colors">
                    <span className="text-xs uppercase font-bold text-blue-100 group-hover:text-accent-foreground">{event.date.split(' ')[1]}</span>
                    <span className="text-3xl font-bold font-headline">{event.date.split(' ')[0]}</span>
                  </div>
                  <div className="p-6 flex-grow flex flex-col justify-center space-y-2">
                    <div className="flex justify-between items-start">
                      <Badge variant="secondary" className="bg-primary/5 text-primary text-[10px] uppercase font-bold">{event.type}</Badge>
                      <span className="text-xs text-muted-foreground font-medium">{event.time}</span>
                    </div>
                    <h4 className="text-xl font-bold font-headline text-primary group-hover:text-accent transition-colors">{event.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
