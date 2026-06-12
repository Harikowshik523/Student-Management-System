const apiUrl = "http://localhost:5026/api/Students";

let allStudents = [];

/* LOAD STUDENTS */
async function loadStudents() {
    try {
        const response = await fetch(apiUrl);
        allStudents = await response.json();

        const studentCount = document.getElementById("studentCount");
        const activeCount = document.getElementById("activeCount");

        if (studentCount)
            studentCount.textContent = allStudents.length;

        if (activeCount)
            activeCount.textContent = allStudents.length;

        renderTable(allStudents);
    }
    catch (error) {
        console.error(error);
    }
}

/* RENDER TABLE */
function renderTable(students) {

    const tbody = document.getElementById("studentTableBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    students.forEach(student => {

        tbody.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.department}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${student.id})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        </tr>`;
    });
}

/* SEARCH */
function searchStudents() {

    const text = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtered = allStudents.filter(s =>
        s.name.toLowerCase().includes(text) ||
        s.email.toLowerCase().includes(text) ||
        s.department.toLowerCase().includes(text)
    );

    renderTable(filtered);
}

/* SAVE STUDENT */
async function saveStudent() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const department = document.getElementById("department").value;

    if (!name || !email || !department) {
        alert("Fill all fields");
        return;
    }

    await fetch(apiUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            department
        })
    });

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";

    loadStudents();
}

/* DELETE */
async function deleteStudent(id) {

    if (!confirm("Delete student?"))
        return;

    await fetch(`${apiUrl}/${id}`, {
        method: "DELETE"
    });

    loadStudents();
}

/* EDIT */
function editStudent(id) {

    const student = allStudents.find(x => x.id === id);

    if (!student) return;

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("department").value = student.department;

    deleteStudent(id);
}

/* START */
window.onload = () => {
    loadStudents();
};