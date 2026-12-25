const API_URL = "/api/students";

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const message = document.getElementById("message");

// Show message
function showMessage(text, success = true) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
}

// Get all students
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();
        displayStudents(students);

    } catch (error) {
        showMessage(error.message, false);
    }
}

// Display students
function displayStudents(students) {
    studentTable.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.email,
            student.course,
            student.fees
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            editStudent(student);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        studentTable.appendChild(row);
    });
}

// Add Student / Update Student
studentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("studentId").value;

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        fees: Number(document.getElementById("fees").value)
    };

    try {
        const response = await fetch(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(student)
            }
        );

        if (!response.ok) {
            throw new Error("Unable to save student");
        }

        showMessage(
            id ? "Student updated successfully!" :
                "Student added successfully!"
        );

        studentForm.reset();
        resetForm();
        loadStudents();

    } catch (error) {
        showMessage(error.message, false);
    }
});

// Edit Student
function editStudent(student) {

    document.getElementById("studentId").value = student.id;
    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;
    document.getElementById("fees").value = student.fees;

    document.getElementById("formTitle").textContent = "Update Student";
    document.getElementById("submitBtn").textContent = "Update Student";
    document.getElementById("cancelBtn").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete Student
async function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete student");
        }

        showMessage("Student deleted successfully!");
        loadStudents();

    } catch (error) {
        showMessage(error.message, false);
    }
}

// Search by course
async function searchStudents() {

    const course = document.getElementById("searchCourse").value.trim();

    if (!course) {
        loadStudents();
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}?course=${encodeURIComponent(course)}`
        );

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const students = await response.json();
        displayStudents(students);

    } catch (error) {
        showMessage(error.message, false);
    }
}

// Reset form
function resetForm() {

    document.getElementById("studentId").value = "";

    document.getElementById("formTitle").textContent = "Add New Student";

    document.getElementById("submitBtn").textContent = "Add Student";

    document.getElementById("cancelBtn").hidden = true;
}

// Cancel edit
document.getElementById("cancelBtn").addEventListener("click", () => {

    studentForm.reset();
    resetForm();

});

// Load students when page opens
loadStudents();