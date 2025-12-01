console.log("School Website Loaded Successfully!");
document.getElementById("admissionForm").addEventListener("submit", function(event){
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let selectedClass = document.getElementById("class").value;
    let message = document.getElementById("message").value.trim();
    let successMsg = document.getElementById("successMsg");

    if(name === "" || email === "" || phone === "" || selectedClass === "" || message === "") {
        alert("Please fill all fields!");
        return;
    }

    if(phone.length !== 10 || isNaN(phone)) {
        alert("Phone number must be 10 digits!");
        return;
    }
    saveAdmissionRequest(name, email, phone, selectedClass, message);

    // Admin Login Authentication
function loginAdmin() {
    let user = document.getElementById("adminUser").value;
    let pass = document.getElementById("adminPass").value;
    let error = document.getElementById("loginError");

    if (user === "admin" && pass === "12345") {
        localStorage.setItem("adminLoggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        error.innerText = "❌ Incorrect Username or Password!";
        error.style.color = "red";
    }
}

// Store admission request in localStorage
function saveAdmissionRequest(name, email, phone, selectedClass, message) {
    let admissions = JSON.parse(localStorage.getItem("admissions")) || [];
    admissions.push({ name, email, phone, selectedClass, message });
    localStorage.setItem("admissions", JSON.stringify(admissions));
}

// Dashboard Security Check
if (window.location.pathname.includes("dashboard.html")) {
    if (localStorage.getItem("adminLoggedIn") !== "true") {
        window.location.href = "login.html";
    }
}
// Load admission requests in dashboard
function loadAdmissions() {
    let table = document.getElementById("admissionTable");
    let admissions = JSON.parse(localStorage.getItem("admissions")) || [];

    admissions.forEach((req, index) => {
        let row = table.insertRow();
        row.insertCell(0).innerText = req.name;
        row.insertCell(1).innerText = req.selectedClass;
        let approveBtn = row.insertCell(2);

        approveBtn.innerHTML = `<button onclick="approveAdmission(${index})">Approve</button>`;
    });
}

// Approve Request → Add to student table & delete from requests
function approveAdmission(index) {
    let admissions = JSON.parse(localStorage.getItem("admissions")) || [];
    let req = admissions[index];

    addStudentToTable(req.name, req.selectedClass);

    admissions.splice(index, 1);
    localStorage.setItem("admissions", JSON.stringify(admissions));
    location.reload();
}
if (window.location.pathname.includes("dashboard.html")) {
    loadAdmissions();
}
function searchStudent() {
    let input = document.getElementById("searchStudent").value.toLowerCase();
    let rows = document.querySelectorAll("#studentTable tr");

    rows.forEach((row, index) => {
        if (index === 0) return;
        let name = row.cells[0].innerText.toLowerCase();
        row.style.display = name.includes(input) ? "" : "none";
    });
}
function logoutAdmin() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "login.html";
}
// Student Login Check
function studentLogin() {
    let sname = document.getElementById("studentName").value.trim();
    let spass = document.getElementById("studentPass").value.trim();
    let error = document.getElementById("studentError");

    let students = JSON.parse(localStorage.getItem("studentsAccounts")) || [];
    let userFound = students.find(stu => stu.name === sname && stu.pass === spass);

    if (userFound) {
        localStorage.setItem("studentLoggedIn", "true");
        localStorage.setItem("studentName", userFound.name);
        localStorage.setItem("studentClass", userFound.stuClass);

        window.location.href = "student-dashboard.html";
    } else {
        error.innerText = "❌ Invalid Name or Password!";
        error.style.color = "red";
    }
}
document.getElementById("showClass").innerText =
    localStorage.getItem("studentClass");


    // Default student login (can upgrade later)
    if (sname === "student" && spass === "12345") {
        localStorage.setItem("studentLoggedIn", "true");
        localStorage.setItem("studentName", sname);
        window.location.href = "student-dashboard.html";
    } else {
        error.innerText = "❌ Incorrect Name or Password!";
        error.style.color = "red";
    }
}
// Student Dashboard Security + Name Show
if (window.location.pathname.includes("student-dashboard.html")) {
    if (localStorage.getItem("studentLoggedIn") !== "true") {
        window.location.href = "student-login.html";
    } else {
        document.getElementById("showSname").innerText =
            localStorage.getItem("studentName");
    }
}

function studentLogout() {
    localStorage.removeItem("studentLoggedIn");
    localStorage.removeItem("studentName");
    window.location.href = "student-login.html";
}
// Register Student in LocalStorage
function registerStudent() {
    let name = document.getElementById("regName").value.trim();
    let stuClass = document.getElementById("regClass").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let pass = document.getElementById("regPassword").value.trim();
    let msg = document.getElementById("registerMsg");

    if (name === "" || stuClass === "" || email === "" || pass === "") {
        msg.innerText = "⚠ Please fill all fields!";
        msg.style.color = "red";
        return;
    }

    let students = JSON.parse(localStorage.getItem("studentsAccounts")) || [];

    students.push({ name, stuClass, email, pass });
    localStorage.setItem("studentsAccounts", JSON.stringify(students));

    msg.innerText = "🎉 Registration Successful! Please Login.";
    msg.style.color = "green";

    setTimeout(() => {
        window.location.href = "student-login.html";
    }, 1500);
}

// Teacher Accounts
let teachersAcc = [
    { name: "teacher1", pass: "111", class: "Class 3" },
    { name: "teacher2", pass: "222", class: "Class 5" }
];

// Teacher Login
function teacherLogin() {
    let name = document.getElementById("tName").value.trim();
    let pass = document.getElementById("tPass").value.trim();
    let error = document.getElementById("tError");

    let teachers = JSON.parse(localStorage.getItem("teachersAcc")) || [];

    let teacher = teachers.find(t => t.name === name && t.pass === pass);

    if(teacher){
        localStorage.setItem("teacherLoggedIn", "true");
        localStorage.setItem("teacherName", teacher.name);
        localStorage.setItem("teacherClass", teacher.class);
        window.location.href = "teacher-dashboard.html";
    } else {
        error.innerText = "❌ Wrong Name or Password!";
    }
}
// ================= TEACHER LOGIN ==================
function teacherLogin() {
    let name = document.getElementById("tName").value.trim();
    let pass = document.getElementById("tPass").value.trim();
    let error = document.getElementById("tError");

    if (name === "" || pass === "") {
        error.innerText = "Enter Login Details!";
        return;
    }

    // Save logged in teacher
    localStorage.setItem("teacherName", name);
    localStorage.setItem("teacherClass", "A"); // Default Assigned Class

    window.location.href = "teacher-dashboard.html";
}

// =============== LOAD DASHBOARD DATA ==================
if (window.location.pathname.includes("teacher-dashboard.html")) {
    let teacherName = localStorage.getItem("teacherName");
    let teacherClass = localStorage.getItem("teacherClass");

    document.getElementById("teacherWelcome").innerText = teacherName;
    document.getElementById("assignedClass").innerText = teacherClass;

    loadStudents();
}

// =============== ADD STUDENTS TO CLASS ==================
function addStudentToClass() {
    let studentName = document.getElementById("studentInput").value.trim();
    if (studentName === "") return;

    let students = JSON.parse(localStorage.getItem("teacherStudents")) || [];
    students.push(studentName);

    localStorage.setItem("teacherStudents", JSON.stringify(students));
    document.getElementById("studentInput").value = "";

    loadStudents();
}

// ============= SHOW LIST IN TABLE ====================
function loadStudents() {
    let students = JSON.parse(localStorage.getItem("teacherStudents")) || [];
    let table = document.getElementById("studentList");
    table.innerHTML = "";

    students.forEach(s => {
        let row = `<tr><td>${s}</td></tr>`;
        table.innerHTML += row;
    });
}

// ============= LOGOUT TEACHER ====================
function teacherLogout() {
    localStorage.removeItem("teacherName");
    localStorage.removeItem("teacherClass");
    window.location.href = "teacher-login.html";
}


// Dashboard Load & Logout
if (window.location.pathname.includes("teacher-dashboard.html")) {
    if(localStorage.getItem("teacherLoggedIn") !== "true"){
        window.location.href = "teacher-login.html";
    }
    document.getElementById("teacherName").innerText = localStorage.getItem("teacherName");
    document.getElementById("teacherClass").innerText = localStorage.getItem("teacherClass");
    loadClassStudents();
}

function teacherLogout(){
    localStorage.removeItem("teacherLoggedIn");
    localStorage.removeItem("teacherName");
    localStorage.removeItem("teacherClass");
    window.location.href = "teacher-login.html";
}

// Add Student by Class Teacher
function addStudentByTeacher(){
    let stuName = document.getElementById("newStuName").value.trim();
    if(stuName === ""){
        alert("Enter student name!");
        return;
    }

    let className = localStorage.getItem("teacherClass");
    let classStudents = JSON.parse(localStorage.getItem(className)) || [];
    classStudents.push(stuName);
    localStorage.setItem(className, JSON.stringify(classStudents));

    document.getElementById("newStuName").value = "";
    loadClassStudents();
    document.getElementById("msg").innerText = "Student Added Successfully!";
}

// Load Students in Teacher Class Table
function loadClassStudents(){
    let className = localStorage.getItem("teacherClass");
    let table = document.getElementById("classTable");
    table.innerHTML = "<tr><th>Name</th></tr>";

    let classStudents = JSON.parse(localStorage.getItem(className)) || [];
    classStudents.forEach(stu => {
        let row = table.insertRow();
        row.insertCell(0).innerText = stu;
    });
}
// Teacher Accounts
let teachersAcc = [
    { name: "teacher1", pass: "111", class: "Class 3" },
    { name: "teacher2", pass: "222", class: "Class 5" }
];


    // Dashboard Sample Data
let students = 350;
let teachers = 25;
let classes = 12;
let admissions = 15;

document.getElementById("studentCount").innerText = students;
document.getElementById("teacherCount").innerText = teachers;
document.getElementById("classCount").innerText = classes;
document.getElementById("admissionCount").innerText = admissions;


    successMsg.innerText = "🎉 Form Submitted Successfully!";
    successMsg.style.color = "green";

    document.getElementById("admissionForm").reset();
});
