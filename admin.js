function loadAdminAppointments() {
  const tbody = document.querySelector("#adminTable tbody");
  if (!tbody) return;

  const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  tbody.innerHTML = "";

  appointments.forEach((a, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${a.name}</td>
        <td>${a.date}</td>
        <td>${a.time}</td>
        <td>${a.status}</td>
        <td>
          <button onclick="updateStatus(${index}, 'Accepted')">✔</button>
          <button onclick="updateStatus(${index}, 'Rejected')">✖</button>
        </td>
      </tr>
    `;
  });
}

function updateStatus(index, status) {
  let appointments = JSON.parse(localStorage.getItem("appointments"));
  appointments[index].status = status;
  localStorage.setItem("appointments", JSON.stringify(appointments));
  loadAdminAppointments();
}

loadAdminAppointments();
