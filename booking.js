document.getElementById("appointmentForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    alert("لازم تسجل دخول");
    return;
  }

  const appointment = {
    user: currentUser.email,
    name: currentUser.name,
    date: date.value,
    time: time.value,
    status: "Pending" // 👈 مهم للأدمن
  };

  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.push(appointment);

  localStorage.setItem("appointments", JSON.stringify(appointments));
  alert("تم الحجز ⏳");
});
