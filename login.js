function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    alert("بيانات غلط");
    return;
  }

  // حفظ المستخدم الحالي
  localStorage.setItem("currentUser", JSON.stringify(user));

  // لو أدمن
  if (user.role === "admin") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "booking.html";
  }
}
