import { useState } from "react";
import { ChevronLeft, ChevronRight, Check, Clock, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const appointmentTypes = [
  { id: "consultation", label: "Style Consultation", duration: "60 min", price: "Complimentary" },
  { id: "fitting", label: "Bespoke Fitting", duration: "90 min", price: "$150" },
  { id: "bridal", label: "Bridal Appointment", duration: "120 min", price: "Complimentary" },
  { id: "academy", label: "Academy Tour", duration: "45 min", price: "Complimentary" },
];

const timeSlots = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "2:00 PM", "2:30 PM", "3:00 PM",
  "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM",
];

// Simulate some unavailable slots
const unavailableSlots = ["11:00 AM", "2:00 PM", "4:00 PM"];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function MiniCalendar({
  selectedDate,
  onSelect,
}: {
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
}) {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const isDisabled = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    return d < today || d.getDay() === 0; // No Sundays
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === viewMonth &&
      selectedDate.getFullYear() === viewYear
    );
  };

  const isToday = (day: number) =>
    today.getDate() === day &&
    today.getMonth() === viewMonth &&
    today.getFullYear() === viewYear;

  return (
    <div className="bg-card border border-border rounded-2xl p-5">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={prevMonth}
          className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="font-bold text-sm">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          onClick={nextMonth}
          className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
          aria-label="Next month"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-xs font-bold text-muted-foreground py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const disabled = isDisabled(day);
          const selected = isSelected(day);
          const todayDay = isToday(day);
          return (
            <button
              key={day}
              onClick={() => !disabled && onSelect(new Date(viewYear, viewMonth, day))}
              disabled={disabled}
              className={cn(
                "w-full aspect-square rounded-lg text-sm font-medium transition-all",
                disabled
                  ? "text-muted-foreground/30 cursor-not-allowed"
                  : selected
                  ? "bg-primary text-primary-foreground font-bold"
                  : todayDay
                  ? "border-2 border-primary text-primary font-bold hover:bg-primary hover:text-primary-foreground"
                  : "hover:bg-primary/10 hover:text-primary"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground mt-4 text-center">
        Sundays are unavailable. Appointments are Monday–Saturday.
      </p>
    </div>
  );
}

export default function Appointment() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [confirmed, setConfirmed] = useState(false);

  const selectedTypeData = appointmentTypes.find((t) => t.id === selectedType);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Please fill in your name and email");
      return;
    }
    setConfirmed(true);
    toast.success("Appointment confirmed! Check your email for details.");
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-extrabold">Appointment Confirmed!</h1>
          <div className="bg-card border border-border rounded-2xl p-6 text-left space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Type</span>
              <span className="font-semibold">{selectedTypeData?.label}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Date</span>
              <span className="font-semibold">
                {selectedDate?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Time</span>
              <span className="font-semibold">{selectedTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-semibold">{selectedTypeData?.duration}</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            A confirmation email has been sent to <strong>{form.email}</strong>. We look forward to seeing you!
          </p>
          <Button
            onClick={() => {
              setConfirmed(false);
              setStep(1);
              setSelectedType(null);
              setSelectedDate(null);
              setSelectedTime(null);
              setForm({ name: "", email: "", phone: "", notes: "" });
            }}
            className="bg-primary text-primary-foreground font-bold"
          >
            Book Another Appointment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
            Book an Appointment
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Schedule a consultation, fitting, or academy tour with our team. We look forward to welcoming you to the atelier.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {["Appointment Type", "Date & Time", "Your Details"].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                    step > i + 1
                      ? "bg-primary text-primary-foreground"
                      : step === i + 1
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {step > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span
                  className={cn(
                    "text-sm font-semibold hidden sm:block",
                    step === i + 1 ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {label}
                </span>
              </div>
              {i < 2 && <div className={cn("w-8 sm:w-16 h-px", step > i + 1 ? "bg-primary" : "bg-border")} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Form */}
          <div className="lg:col-span-2">
            {/* Step 1: Appointment Type */}
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold mb-6">Select Appointment Type</h2>
                {appointmentTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={cn(
                      "w-full flex items-center justify-between p-5 rounded-xl border-2 transition-all text-left",
                      selectedType === type.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div>
                      <p className="font-bold">{type.label}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                        <Clock className="w-3.5 h-3.5" /> {type.duration}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-primary">{type.price}</span>
                      {selectedType === type.id && (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
                <div className="pt-4">
                  <Button
                    onClick={() => {
                      if (!selectedType) { toast.error("Please select an appointment type"); return; }
                      setStep(2);
                    }}
                    className="bg-primary text-primary-foreground font-bold px-8 py-6"
                  >
                    Continue
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-extrabold">Select Date &amp; Time</h2>
                <MiniCalendar selectedDate={selectedDate} onSelect={setSelectedDate} />

                {selectedDate && (
                  <div>
                    <h3 className="font-bold mb-3">
                      Available Times —{" "}
                      <span className="text-primary">
                        {selectedDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                      </span>
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timeSlots.map((time) => {
                        const unavailable = unavailableSlots.includes(time);
                        return (
                          <button
                            key={time}
                            onClick={() => !unavailable && setSelectedTime(time)}
                            disabled={unavailable}
                            className={cn(
                              "py-2.5 text-sm font-semibold rounded-lg border transition-all",
                              unavailable
                                ? "border-border text-muted-foreground/40 cursor-not-allowed line-through"
                                : selectedTime === time
                                ? "bg-primary text-primary-foreground border-primary"
                                : "border-border hover:border-primary hover:text-primary"
                            )}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" onClick={() => setStep(1)} className="font-semibold">
                    <ChevronLeft className="w-4 h-4 mr-1" /> Back
                  </Button>
                  <Button
                    onClick={() => {
                      if (!selectedDate) { toast.error("Please select a date"); return; }
                      if (!selectedTime) { toast.error("Please select a time slot"); return; }
                      setStep(3);
                    }}
                    className="bg-primary text-primary-foreground font-bold px-8"
                  >
                    Continue <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Contact Details */}
            {step === 3 && (
              <form onSubmit={handleConfirm} className="space-y-5">
                <h2 className="text-xl font-extrabold">Your Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Jane Doe"
                      required
                      className="w-full px-4 py-3 bg-muted rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="jane@example.com"
                      required
                      className="w-full px-4 py-3 bg-muted rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 bg-muted rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-1.5">
                    Additional Notes
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                    placeholder="Any specific requests or information we should know..."
                    rows={3}
                    className="w-full px-4 py-3 bg-muted rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="outline" onClick={() => setStep(2)} className="font-semibold">
                    <ChevronLeft className="w-4 h-4 mr-1" /> Back
                  </Button>
                  <Button type="submit" className="flex-1 bg-primary text-primary-foreground font-bold py-6">
                    Confirm Appointment
                    <Check className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Booking Summary Sidebar */}
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <h3 className="font-extrabold text-base mb-5">Booking Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-semibold">
                    {selectedTypeData?.label ?? "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-semibold">{selectedTypeData?.duration ?? "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-semibold">
                    {selectedDate
                      ? selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                      : "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time</span>
                  <span className="font-semibold">{selectedTime ?? "—"}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-bold">
                  <span>Fee</span>
                  <span className="text-primary">{selectedTypeData?.price ?? "—"}</span>
                </div>
              </div>
            </div>

            {/* Location Info */}
            <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
              <h4 className="font-bold text-sm">Our Atelier</h4>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>10 Fashion Avenue, Design District, Paris, France 75001</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Mon–Sat: 10:00 AM – 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
