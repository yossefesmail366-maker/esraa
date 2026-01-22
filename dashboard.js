document.addEventListener("DOMContentLoaded", () => {
  loadDashboard();
  document.getElementById("statusFilter").addEventListener("change", loadDashboard);
  document.getElementById("dateFilter").addEventListener("change", loadDashboard);
});

function loadDashboard() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (!user) {
    alert("سجل دخول الأول");
    window.location.href = "login.html";
    return;
  }

  const allAppointments =
    JSON.parse(localStorage.getItem("appointments")) || [];

  // مواعيد المستخدم فقط
  let myAppointments = allAppointments.filter(
    a => a.email === user.email
  );

  // Filters
  const status = document.getElementById("statusFilter").value;
  const date = document.getElementById("dateFilter").value;

  if (status) myAppointments = myAppointments.filter(a => a.status === status);
  if (date) myAppointments = myAppointments.filter(a => a.date === date);

  document.getElementById("appointmentsCount").textContent =
    myAppointments.length;

  renderTable(myAppointments);
  renderChart(myAppointments);
}

function renderTable(data) {
  const tbody = document.querySelector("#myAppointments tbody");
  tbody.innerHTML = "";

  data.forEach((a, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${a.date}</td>
        <td>${a.time}</td>
        <td>${a.status}</td>
        <td>
          <button onclick="editAppointment(${i})">✏️</button>
          <button onclick="deleteAppointment(${i})">🗑️</button>
        </td>
      </tr>
    `;
  });
}

function deleteAppointment(index) {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.splice(index, 1);
  localStorage.setItem("appointments", JSON.stringify(appointments));
  loadDashboard();
}

function editAppointment(index) {
  const newTime = prompt("ادخل وقت جديد");
  if (!newTime) return;

  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments[index].time = newTime;

  localStorage.setItem("appointments", JSON.stringify(appointments));
  loadDashboard();
}

function renderChart(data) {
  const ctx = document.getElementById("appointmentsChart");

  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Pending", "Accepted", "Rejected"],
      datasets: [{
        data: [
          data.filter(a => a.status === "Pending").length,
          data.filter(a => a.status === "Accepted").length,
          data.filter(a => a.status === "Rejected").length
        ],
        backgroundColor: ["#f1c40f", "#2ecc71", "#e74c3c"]
      }]
    }
  });
}
