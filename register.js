function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!name || !email || !password) {
    alert("كمل البيانات");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const exists = users.find(u => u.email === email);
  if (exists) {
    alert("الإيميل مسجل قبل كده");
    return;
  }

  users.push({
    name,
    email,
    password,
    role: "user"   // 👈 مهم
  });

  localStorage.setItem("users", JSON.stringify(users));
  alert("تم إنشاء الحساب ✅");
  window.location.href = "login.html";
}
