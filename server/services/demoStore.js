const today = new Date();
const day = 24 * 60 * 60 * 1000;

let demoAppointments = [
  {
    _id: "demo-1",
    name: "Priya Sharma",
    phone: "+91 98765 43210",
    problem: "Severe tooth pain",
    date: toDateInput(today),
    status: "NEW",
    createdAt: new Date(today.getTime() - 25 * 60 * 1000)
  },
  {
    _id: "demo-2",
    name: "Rahul Mehta",
    phone: "+91 99887 77665",
    problem: "Teeth cleaning",
    date: toDateInput(new Date(today.getTime() + day)),
    status: "CONTACTED",
    createdAt: new Date(today.getTime() - 2 * 60 * 60 * 1000)
  },
  {
    _id: "demo-3",
    name: "Ananya Iyer",
    phone: "+91 91234 56780",
    problem: "Braces consultation",
    date: toDateInput(new Date(today.getTime() + 2 * day)),
    status: "BOOKED",
    createdAt: new Date(today.getTime() - 4 * 60 * 60 * 1000)
  },
  {
    _id: "demo-4",
    name: "Vikram Rao",
    phone: "+91 90000 11223",
    problem: "Dental implant enquiry",
    date: toDateInput(new Date(today.getTime() + 3 * day)),
    status: "NEW",
    createdAt: new Date(today.getTime() - 5 * 60 * 60 * 1000)
  },
  {
    _id: "demo-5",
    name: "Neha Kapoor",
    phone: "+91 91111 22334",
    problem: "Wisdom tooth pain",
    date: toDateInput(new Date(today.getTime() + 4 * day)),
    status: "CONTACTED",
    createdAt: new Date(today.getTime() - 7 * 60 * 60 * 1000)
  }
];

function toDateInput(date) {
  return date.toISOString().slice(0, 10);
}

export function listDemoAppointments() {
  return [...demoAppointments].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function createDemoAppointment(data) {
  const appointment = {
    _id: `demo-${Date.now()}`,
    ...data,
    status: "NEW",
    createdAt: new Date()
  };

  demoAppointments = [appointment, ...demoAppointments];
  return appointment;
}

export function updateDemoStatus(id, status) {
  let updated = null;

  demoAppointments = demoAppointments.map((appointment) => {
    if (appointment._id !== id) {
      return appointment;
    }

    updated = { ...appointment, status };
    return updated;
  });

  return updated;
}
