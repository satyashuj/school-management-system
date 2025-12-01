// ========= PRINCIPAL LOGIN SECURITY =========
if (window.location.pathname.includes("principal-dashboard.html")) {
    if (!localStorage.getItem("principal")) {
        window.location.href = "principal-login.html";
    }
}

// ========= VICE PRINCIPAL LOGIN SECURITY =========
if (window.location.pathname.includes("vp-dashboard.html")) {
    if (!localStorage.getItem("vp")) {
        window.location.href = "vp-login.html";
    }
}


// ========= TEACHER MANAGEMENT =========
function addTeacher(){
    let name = document.getElementById("teacherName").value.trim();
    if(!name) return;

    let teachers = JSON.parse(localStorage.getItem("teachers")) || [];
    teachers.push(name);
    localStorage.setItem("teachers", JSON.stringify(teachers));

    loadTeachers();
}

function loadTeachers(){
    let list = document.getElementById("teacherList");
    if(!list) return;

    let teachers = JSON.parse(localStorage.getItem("teachers")) || [];
    list.innerHTML = teachers.map(t => `<li>${t}</li>`).join("");
}
loadTeachers();

// ========= FEES STATUS =========
function checkFees(){
    let paid = localStorage.getItem("feesPaid");
    document.getElementById("feesInfo").innerText =
        paid === "Yes" ? "✔ All Fees Paid!" : "❌ Pending Fees";
}

// ========= RESULT MANAGEMENT =========
function publishResult(){
    document.getElementById("resultMsg").innerText = "📢 Result Published!";
}


// ========= VP ATTENDANCE =========
function markAttendance(){
    document.getElementById("attMsg").innerText = "Attendance Marked ✔";
}

function viewTopStudents(){
    document.getElementById("topStudents").innerHTML =
    "<p>🏆 Top Student: Satyanshu Saxena</p>";
}

function approveEvent(){
    document.getElementById("eventMsg").innerText = "🎉 Event Approved!";
}


// ========= LOGOUTS =========
function logoutPrincipal(){
    localStorage.removeItem("principal");
    window.location.href = "staff-login.html";
}
function logoutVP(){
    localStorage.removeItem("vp");
    window.location.href = "staff-login.html";
}
