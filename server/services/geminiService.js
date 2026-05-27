export async function draftAppointmentReply(appointment) {
  return {
    enabled: Boolean(process.env.GEMINI_API_KEY),
    message: `Thanks ${appointment.name}. A clinic coordinator will confirm your dental appointment request shortly.`
  };
}
