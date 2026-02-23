import { useState } from "react";
import { CheckCircle2, Download, Users, Award, BookOpen, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { courses, testimonials } from "@/lib/data";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function CourseCard({ course }: { course: typeof courses[0] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden group hover:shadow-lg transition-shadow">
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute top-3 left-3 z-10 bg-primary/90 text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full">
          {course.duration} Duration
        </div>
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {course.level}
          </span>
          <span className="text-lg font-extrabold text-primary">
            ${course.price.toLocaleString()}
          </span>
        </div>
        <h3 className="text-xl font-extrabold mb-2">{course.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{course.description}</p>

        {expanded && (
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
              Curriculum Highlights
            </p>
            <ul className="space-y-1.5">
              {course.curriculum.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="flex-1 font-semibold border-primary/30 hover:border-primary hover:text-primary"
          >
            {expanded ? "Hide Details" : "View Details"}
          </Button>
          <Button
            size="sm"
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
            onClick={() => {
              document.getElementById("apply-section")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Apply Now
          </Button>
        </div>
      </div>
    </div>
  );
}

function AdmissionsSection() {
  const steps = [
    {
      num: 1,
      title: "Online Inquiry",
      desc: "Fill out our initial interest form to receive detailed program brochures and pricing.",
    },
    {
      num: 2,
      title: "Portfolio Review",
      desc: "Submit your sketches, moodboards, or physical works for assessment by our faculty.",
    },
    {
      num: 3,
      title: "Personal Interview",
      desc: "A one-on-one session to discuss your creative goals and placement within the academy.",
    },
    {
      num: 4,
      title: "Enrollment",
      desc: "Receive your acceptance letter and complete enrollment to secure your place.",
    },
  ];

  return (
    <section id="admissions" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
              Join Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-8">
              Admissions Journey
            </h2>
            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.num} className="flex gap-4">
                  <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground font-extrabold text-sm flex items-center justify-center shrink-0">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="mt-8 gap-2 font-bold border-foreground hover:bg-foreground hover:text-background"
              onClick={() => toast.info("Prospectus download coming soon!")}
            >
              <Download className="w-4 h-4" />
              Download Prospectus
            </Button>
          </div>

          {/* Decorative image */}
          <div className="relative hidden lg:block">
            <div className="bg-primary/5 border border-primary/15 rounded-3xl p-8 text-center">
              <div className="text-6xl mb-4">📒</div>
              <p className="font-bold text-lg mb-1">AL COUTURE</p>
              <p className="text-sm text-muted-foreground">Fashion Academy Prospectus 2025</p>
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                {[
                  { icon: Users, value: "850+", label: "Graduates" },
                  { icon: Award, value: "12", label: "Awards" },
                  { icon: BookOpen, value: "3", label: "Programs" },
                ].map(({ icon: Icon, value, label }) => (
                  <div key={label}>
                    <Icon className="w-5 h-5 text-primary mx-auto mb-1" />
                    <p className="font-extrabold text-lg">{value}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const studentTestimonials = testimonials.filter((t) => t.type === "student");

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Our Alumni</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Runway Success Stories
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studentTestimonials.map((t) => (
            <div key={t.id} className="bg-card border border-border rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="ml-auto flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed italic">"{t.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApplicationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    program: "",
    statement: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.program) {
      toast.error("Please fill in all required fields");
      return;
    }
    setSubmitted(true);
    toast.success("Application submitted! We'll be in touch within 3 business days.");
  };

  return (
    <section id="apply-section" className="py-20 bg-[#221d10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
              Take the Leap
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
              Your Fashion Journey Begins Now
            </h2>
            <p className="text-white/60 leading-relaxed mb-6">
              Limited slots available for the upcoming Fall Semester. Submit your application today to secure your portfolio review session.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[
                  "/pictures/26.jpeg",
                  "/pictures/27.jpeg",
                  "/pictures/28.jpeg",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-8 h-8 rounded-full border-2 border-[#221d10] object-cover"
                  />
                ))}
              </div>
              <p className="text-white/60 text-sm">
                <span className="text-primary font-bold">+140 Students</span> applying this week
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-extrabold text-white">Application Received!</h3>
              <p className="text-white/60 text-sm">
                Thank you, {form.name}! Our admissions team will contact you at {form.email} within 3 business days.
              </p>
              <Button
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", program: "", statement: "" }); }}
                className="bg-primary text-primary-foreground font-bold"
              >
                Submit Another
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-white/50 block mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Jane Doe"
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/15 rounded-lg text-white placeholder:text-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-white/50 block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="jane@example.com"
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/15 rounded-lg text-white placeholder:text-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-white/50 block mb-1.5">
                  Program of Interest *
                </label>
                <select
                  value={form.program}
                  onChange={(e) => setForm((f) => ({ ...f, program: e.target.value }))}
                  required
                  title="Select a program"
                  className="w-full px-4 py-3 bg-white/10 border border-white/15 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none"
                >
                  <option value="" className="bg-[#221d10]">Select a program...</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.title} className="bg-[#221d10]">
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-white/50 block mb-1.5">
                  Brief Artist Statement
                </label>
                <textarea
                  value={form.statement}
                  onChange={(e) => setForm((f) => ({ ...f, statement: e.target.value }))}
                  placeholder="Tell us about your creative vision and goals..."
                  rows={4}
                  className="w-full px-4 py-3 bg-white/10 border border-white/15 rounded-lg text-white placeholder:text-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-6 text-base"
              >
                Submit Application
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
              <p className="text-xs text-white/30 text-center">
                By submitting, you agree to our Privacy Policy and Terms of Service.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Academy() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-80 sm:h-[480px] flex items-end pb-12 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/55 z-10" />
          <img
            src="/pictures/banner_3.webp"
            alt="Fashion academy"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <span className="text-primary text-xs font-bold uppercase tracking-widest block mb-2">
            Established 1994
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Master the Art of{" "}
            <span className="text-primary italic font-light">Haute Couture</span>
          </h1>
          <p className="text-white/70 text-base sm:text-lg max-w-xl mb-6 leading-relaxed">
            Join the prestigious AL COUTURE Fashion Academy and transform your creative vision into runway-ready reality with world-class mentors.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold gap-2"
              onClick={() => document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Courses
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="border-white/30 text-white hover:bg-white hover:text-foreground font-bold"
              onClick={() => document.getElementById("admissions")?.scrollIntoView({ behavior: "smooth" })}
            >
              Academy Tour
            </Button>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                Curriculum
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
                Professional Programs
              </h2>
              <div className="h-1 w-12 bg-primary rounded-full" />
            </div>
            <p className="text-muted-foreground text-sm max-w-xs text-right hidden sm:block">
              Our courses are designed by industry veterans to bridge the gap between creative imagination and technical mastery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <AdmissionsSection />
      <TestimonialsSection />
      <ApplicationForm />
    </div>
  );
}
