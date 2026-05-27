import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Bot, CalendarCheck, CheckCircle2, ClipboardList, Clock3, MessageCircle, Phone, ShieldCheck, SmilePlus, TrendingUp, UserRoundCheck } from "lucide-react";
import "./index.css";

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const statusOptions = ["NEW", "CONTACTED", "BOOKED"];
const whatsappText = encodeURIComponent("Hi, I want to book a dental appointment.");

function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-white text-clinic-ink">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-clinic-soft text-clinic-blue">
              <SmilePlus size={20} />
            </span>
            <span>AutoMeet AI</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
            <Link className="hover:text-clinic-blue" to="/">
              Home
            </Link>
            <Link className="hover:text-clinic-blue" to="/admin">
              Admin
            </Link>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}

function LandingPage() {
  const [form, setForm] = React.useState({ name: "", phone: "", problem: "", date: "" });
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState("");
  const [error, setError] = React.useState("");

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitAppointment(event) {
    event.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch(`${API_BASE}/appointment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Could not submit appointment");
      }

      setSuccess("Appointment request received");
      setForm({ name: "", phone: "", problem: "", date: "" });
    } catch (err) {
      setError("Please check the server connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <main>
        <section className="bg-gradient-to-b from-clinic-soft to-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div className="flex flex-col justify-center">
              <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-clinic-blue shadow-sm">
                <ShieldCheck size={16} />
                Built for dental front desks
              </p>
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-clinic-ink sm:text-5xl">
                Stop Losing Dental Leads
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                AI appointment automation for modern dental clinics
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#appointment" className="inline-flex items-center justify-center gap-2 rounded-lg bg-clinic-blue px-5 py-3 font-semibold text-white shadow-sm hover:bg-blue-700">
                  <CalendarCheck size={18} />
                  Book Appointment
                </a>
                <a href={`https://wa.me/?text=${whatsappText}`} className="inline-flex items-center justify-center gap-2 rounded-lg border border-clinic-blue px-5 py-3 font-semibold text-clinic-blue hover:bg-white">
                  <MessageCircle size={18} />
                  WhatsApp Clinic
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
              <div className="rounded-xl bg-clinic-soft p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-clinic-blue">Today&apos;s lead queue</p>
                    <h2 className="mt-2 text-2xl font-bold">12 appointment requests</h2>
                  </div>
                  <Phone className="text-clinic-blue" />
                </div>
                <div className="mt-6 space-y-3">
                  {["Tooth pain", "Cleaning", "Implant enquiry"].map((item, index) => (
                    <div key={item} className="flex items-center justify-between rounded-lg bg-white px-4 py-3">
                      <span className="font-medium">{item}</span>
                      <span className="rounded-full bg-clinic-mint px-3 py-1 text-xs font-semibold text-emerald-700">
                        {index === 0 ? "NEW" : index === 1 ? "CONTACTED" : "BOOKED"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-3">
          <Benefit icon={<UserRoundCheck />} title="Respond faster" text="Capture patient details before they cool off or call another clinic." />
          <Benefit icon={<ClipboardList />} title="Track every lead" text="See each request move from new enquiry to confirmed booking." />
          <Benefit icon={<CheckCircle2 />} title="Help staff focus" text="Give reception a cleaner queue for follow-up and confirmation." />
        </section>

        <section id="appointment" className="border-y border-slate-100 bg-slate-50">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <h2 className="text-3xl font-bold">Book a dental appointment</h2>
              <p className="mt-3 leading-7 text-slate-600">
                This demo shows how a patient enquiry becomes a clean appointment request in the clinic dashboard.
              </p>
            </div>
            <form onSubmit={submitAppointment} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Patient Name" name="name" value={form.name} onChange={updateField} />
                <Field label="Phone Number" name="phone" value={form.phone} onChange={updateField} />
                <Field label="Dental Issue" name="problem" value={form.problem} onChange={updateField} />
                <Field label="Preferred Date" name="date" type="date" value={form.date} onChange={updateField} />
              </div>
              {success && <p className="mt-4 rounded-lg bg-clinic-mint px-4 py-3 font-medium text-emerald-800">{success}</p>}
              {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 font-medium text-red-700">{error}</p>}
              <button disabled={loading} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-clinic-blue px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400 sm:w-auto">
                <CalendarCheck size={18} />
                {loading ? "Sending request..." : "Submit Appointment"}
              </button>
            </form>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="text-3xl font-bold">Lead workflow</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {statusOptions.map((status, index) => (
              <div key={status} className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clinic-soft font-bold text-clinic-blue">{index + 1}</span>
                  <span className="font-bold">{status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h2 className="text-3xl font-bold">FAQ</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <FAQ question="Is this connected to Gemini?" answer="The backend includes a Gemini placeholder service so a real API call can be added when the demo needs it." />
              <FAQ question="Does this replace reception staff?" answer="No. It gives staff a faster, cleaner queue so they can contact patients and confirm appointments." />
              <FAQ question="Can clinics update lead status?" answer="Yes. The admin dashboard lets the clinic move each request through NEW, CONTACTED, and BOOKED." />
              <FAQ question="Is login included?" answer="No. This MVP is intentionally simple for a sales demo." />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="rounded-2xl bg-clinic-ink px-6 py-10 text-white sm:px-10">
            <h2 className="text-3xl font-bold">Show clinics a better way to capture dental leads.</h2>
            <p className="mt-3 max-w-2xl text-blue-100">AutoMeet AI turns missed enquiries into a simple appointment workflow your team can demo in minutes.</p>
            <a href="#appointment" className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-clinic-ink">
              <CalendarCheck size={18} />
              Book Appointment
            </a>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-100 px-4 py-6 text-center text-sm text-slate-500">
        AutoMeet AI by RVstudios. Dental appointment automation demo.
      </footer>
    </AppShell>
  );
}

function Benefit({ icon, title, text }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-clinic-soft text-clinic-blue">{icon}</div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function Field({ label, name, value, onChange, type = "text" }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        required
        className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-clinic-blue focus:ring-2 focus:ring-blue-100"
        name={name}
        type={type}
        value={value}
        onChange={onChange}
      />
    </label>
  );
}

function FAQ({ question, answer }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="font-bold">{question}</h3>
      <p className="mt-2 leading-7 text-slate-600">{answer}</p>
    </div>
  );
}

function AdminPage() {
  const [appointments, setAppointments] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [updatingId, setUpdatingId] = React.useState("");
  const [error, setError] = React.useState("");

  async function loadAppointments() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/appointments`);
      if (!response.ok) {
        throw new Error("Could not fetch appointments");
      }
      setAppointments(await response.json());
    } catch (err) {
      setError("Could not load appointments. Check the backend server.");
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id, status) {
    setUpdatingId(id);
    try {
      const response = await fetch(`${API_BASE}/status/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (!response.ok) {
        throw new Error("Could not update status");
      }
      const updated = await response.json();
      setAppointments((items) => items.map((item) => (item._id === id ? updated : item)));
    } catch (err) {
      setError("Status update failed. Please try again.");
    } finally {
      setUpdatingId("");
    }
  }

  React.useEffect(() => {
    loadAppointments();
  }, []);

  const stats = React.useMemo(() => {
    const total = appointments.length;
    const booked = appointments.filter((item) => item.status === "BOOKED").length;
    const contacted = appointments.filter((item) => item.status === "CONTACTED").length;
    const newLeads = appointments.filter((item) => item.status === "NEW").length;
    const conversion = total ? Math.round((booked / total) * 100) : 0;

    return { total, booked, contacted, newLeads, conversion };
  }, [appointments]);

  return (
    <AppShell>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-semibold text-clinic-blue">Clinic dashboard</p>
            <h1 className="mt-2 text-3xl font-bold">Appointment requests</h1>
          </div>
          <button onClick={loadAppointments} className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50">
            Refresh
          </button>
        </div>

        {error && <p className="mt-6 rounded-lg bg-red-50 px-4 py-3 font-medium text-red-700">{error}</p>}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={<ClipboardList size={19} />} label="Total Leads" value={stats.total} />
          <StatCard icon={<Clock3 size={19} />} label="New Leads" value={stats.newLeads} />
          <StatCard icon={<Phone size={19} />} label="Contacted" value={stats.contacted} />
          <StatCard icon={<TrendingUp size={19} />} label="Booked Rate" value={`${stats.conversion}%`} />
        </div>

        <section className="mt-6 rounded-xl border border-blue-100 bg-clinic-soft p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-clinic-blue">
              <Bot size={21} />
            </span>
            <div>
              <h2 className="font-bold">AI follow-up preview</h2>
              <p className="mt-1 leading-7 text-slate-700">
                AutoMeet AI reads each request, drafts a WhatsApp-style response, and keeps the front desk focused on confirming bookings.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {loading ? (
            <div className="p-8 text-center text-slate-600">Loading appointments...</div>
          ) : appointments.length === 0 ? (
            <div className="p-8 text-center">
              <ClipboardList className="mx-auto mb-3 text-slate-400" />
              <p className="font-semibold">No appointment requests yet</p>
              <p className="mt-1 text-sm text-slate-500">New patient requests will appear here after form submission.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead className="bg-slate-50 text-sm text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Patient</th>
                    <th className="px-4 py-3 font-semibold">Issue</th>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">AI Suggested Reply</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {appointments.map((appointment) => (
                    <tr key={appointment._id}>
                      <td className="px-4 py-4">
                        <div className="font-semibold">{appointment.name}</div>
                        <div className="text-sm text-slate-500">{appointment.phone}</div>
                      </td>
                      <td className="px-4 py-4">{appointment.problem}</td>
                      <td className="px-4 py-4">{appointment.date}</td>
                      <td className="max-w-sm px-4 py-4 text-sm leading-6 text-slate-600">
                        {suggestReply(appointment)}
                        <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
                          <span className={workflowClass(appointment.status, "NEW")}>Lead received</span>
                          <span>-&gt;</span>
                          <span className={workflowClass(appointment.status, "CONTACTED")}>WhatsApp sent</span>
                          <span>-&gt;</span>
                          <span className={workflowClass(appointment.status, "BOOKED")}>Booked</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-2">
                          {statusOptions.map((status) => (
                            <button
                              key={status}
                              disabled={updatingId === appointment._id}
                              onClick={() => updateStatus(appointment._id, status)}
                              className={`rounded-lg border px-3 py-2 text-xs font-bold ${
                                appointment.status === status
                                  ? "border-clinic-blue bg-clinic-soft text-clinic-blue"
                                  : "border-slate-200 bg-white text-slate-600 hover:border-clinic-blue"
                              }`}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </AppShell>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-clinic-soft text-clinic-blue">{icon}</span>
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-600">{label}</p>
    </div>
  );
}

function suggestReply(appointment) {
  return `Hi ${appointment.name}, thanks for reaching out about ${appointment.problem.toLowerCase()}. We can help you confirm a dental appointment for ${appointment.date}.`;
}

function workflowClass(currentStatus, step) {
  const currentIndex = statusOptions.indexOf(currentStatus);
  const stepIndex = statusOptions.indexOf(step);
  const active = stepIndex <= currentIndex;

  return active ? "text-clinic-blue" : "text-slate-400";
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
