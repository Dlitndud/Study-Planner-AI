// โหลดข้อมูลเมื่อเปิดหน้าเว็บ
document.addEventListener("DOMContentLoaded", loadData);

// แปลงวันที่เป็นรูปแบบภาษาไทย (พ.ศ.)
function formatThaiDate(dateString) {
    if (!dateString) return "-";

    const date = new Date(dateString);

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

// คำนวณจำนวนวันที่เหลือก่อนถึง Deadline
function calculateDaysLeft(deadline) {
    const today = new Date();
    const dueDate = new Date(deadline);

    // รีเซ็ตเวลาเพื่อให้คำนวณได้แม่นยำ
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);

    const diffTime = dueDate - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

// เพิ่มรายการ
function addSubject() {
    const subject = document.getElementById("subject").value.trim();
    const assignedDate = document.getElementById("assignedDate").value;
    const deadline = document.getElementById("deadline").value;
    const difficulty = document.getElementById("difficulty").value;

    if (subject === "" || deadline === "") {
        alert("กรุณากรอกชื่อวิชาและวันครบกำหนดส่ง");
        return;
    }

    let levelText = "";
    if (difficulty === "1") levelText = "ง่าย";
    else if (difficulty === "2") levelText = "ปานกลาง";
    else levelText = "ยาก";

    const daysLeft = calculateDaysLeft(deadline);

    let statusText = "";
    if (daysLeft < 0) {
        statusText = "❌ เลยกำหนด";
    } else if (daysLeft === 0) {
        statusText = "⚠️ ครบกำหนดวันนี้";
    } else {
        statusText = `⏳ เหลือ ${daysLeft} วัน`;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <div class="task-content">
        📘 <strong>${subject}</strong><br>
        📅 วันที่ได้รับมอบหมาย: ${formatThaiDate(assignedDate)}<br>
        ⏰ วันครบกำหนดส่ง: ${formatThaiDate(deadline)}<br>
        📊 ระดับความยาก: ${levelText}<br>
        ${statusText}
        </div>
        <div class="task-actions">
            <button class="delete-btn" onclick="removeItem(this)">ลบ</button>
        </div>
    `;

    document.getElementById("subjectList").appendChild(li);
    saveData();
    clearForm();
}

// ลบรายการ
function removeItem(button) {
    button.parentElement.parentElement.remove();
    saveData();
}

// บันทึกข้อมูลลง Local Storage
function saveData() {
    const list = document.getElementById("subjectList").innerHTML;
    localStorage.setItem("plannerData", list);
}

// โหลดข้อมูลจาก Local Storage
function loadData() {
    const data = localStorage.getItem("plannerData");
    if (data) {
        document.getElementById("subjectList").innerHTML = data;
    }
}

// ล้างข้อมูลในฟอร์ม
function clearForm() {
    document.getElementById("subject").value = "";
    document.getElementById("assignedDate").value = "";
    document.getElementById("deadline").value = "";
    document.getElementById("difficulty").value = "1";
}