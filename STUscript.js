// ================= STUDENT REGISTRATION =================
function registerStudent() {
    let name = document.getElementById("regName").value.trim();
    let cls = document.getElementById("regClass").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let pass = document.getElementById("regPassword").value.trim();
    let msg = document.getElementById("registerMsg");

    if (name === "" || cls === "" || email === "" || pass === "") {
        msg.innerText = "⚠️ All fields are required!";
        msg.style.color = "red";
        return;
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];

    // Check Email Already Exists
    if (students.some(stu => stu.email === email)) {
        msg.innerText = "❌ Email already registered!";
        msg.style.color = "red";
        return;
    }

    // Add New Student
    students.push({ name, cls, email, pass });
    localStorage.setItem("students", JSON.stringify(students));

    msg.innerText = "🎉 Registration Successful! Redirecting to Login...";
    msg.style.color = "green";

    // Reset fields
    document.getElementById("regName").value =
    document.getElementById("regClass").value =
    document.getElementById("regEmail").value =
    document.getElementById("regPassword").value = "";

    setTimeout(() => {
        window.location.href = "student-login.html";
    }, 2000);
}


// ================= STUDENT LOGIN =================
function studentLogin() {
    let name = document.getElementById("studentName").value.trim();
    let pass = document.getElementById("studentPass").value.trim();
    let error = document.getElementById("studentError");

    if (name === "" || pass === "") {
        error.innerText = "⚠️ Please fill all fields!";
        error.style.color = "red";
        return;
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];
    let found = students.find(stu => stu.name === name && stu.pass === pass);

    if (found) {
        localStorage.setItem("loggedStudent", JSON.stringify(found));
        window.location.href = "student-dashboard.html";
    } else {
        error.innerText = "❌ Incorrect Name or Password!";
        error.style.color = "red";
    }
}


// ================= LOAD STUDENT ON DASHBOARD =================
if (window.location.pathname.includes("student-dashboard.html")) {
    let stu = JSON.parse(localStorage.getItem("loggedStudent"));
    
    if (!stu) {
        window.location.href = "student-login.html";
    } else {
        document.getElementById("stuName").innerText = stu.name;
        document.getElementById("stuClass").innerText = stu.cls;
        document.getElementById("stuEmail").innerText = stu.email;
    }
}


// ================= STUDENT LOGOUT =================
function studentLogout() {
    localStorage.removeItem("loggedStudent");
    window.location.href = "student-login.html";
}
