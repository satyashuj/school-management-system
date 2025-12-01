// Teacher Registration
function registerTeacher(){
    let name = document.getElementById("tRegName").value.trim();
    let cls = document.getElementById("tRegClass").value.trim();
    let pass = document.getElementById("tRegPass").value.trim();
    let msg = document.getElementById("tRegMsg");

    if(name === "" || cls === "" || pass === ""){
        msg.innerText = "⚠️ All fields are required!";
        msg.style.color = "red";
        return;
    }

    let teachers = JSON.parse(localStorage.getItem("teachersAcc")) || [];

    if(teachers.some(t => t.name === name)){
        msg.innerText = "❌ Teacher already registered!";
        msg.style.color = "red";
        return;
    } let admitData = {
    name,
    roll,
    subject,
    date,
    time,
    center,
    photo
};
localStorage.setItem(roll, JSON.stringify(admitData));


    teachers.push({ name, pass, class: cls });
    localStorage.setItem("teachersAcc", JSON.stringify(teachers));

    msg.innerText = "🎉 Registration Successful! Redirecting...";
    msg.style.color = "green";

    setTimeout(() => {
        window.location.href = "teacher-login.html";
    }, 1500);
}
