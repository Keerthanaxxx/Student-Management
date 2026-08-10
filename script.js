let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const studentRoll = document.getElementById("studentRoll");
const studentEmail = document.getElementById("studentEmail");
const studentCourse = document.getElementById("studentCourse");

const studentTableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const noStudents = document.getElementById("noStudents");
const submitBtn = document.getElementById("submitBtn");


// Display Students
function displayStudents(studentList = students) {

    studentTableBody.innerHTML = "";

    if (studentList.length === 0) {
        noStudents.style.display = "block";
        return;
    }

    noStudents.style.display = "none";

    studentList.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        `;

        studentTableBody.appendChild(row);
    });
}


// Add / Update Student
studentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = studentName.value.trim();
    const roll = studentRoll.value.trim();
    const email = studentEmail.value.trim();
    const course = studentCourse.value;

    if (name === "" || roll === "" || email === "" || course === "") {
        alert("Please fill all fields.");
        return;
    }

    const studentData = {
        name: name,
        roll: roll,
        email: email,
        course: course
    };

    if (editIndex === -1) {

        students.push(studentData);

        alert("Student added successfully!");

    } else {

        students[editIndex] = studentData;

        alert("Student updated successfully!");

        editIndex = -1;
        submitBtn.textContent = "Add Student";
    }

    saveStudents();

    studentForm.reset();

    displayStudents();
});


// Edit Student
function editStudent(index) {

    const student = students[index];

    studentName.value = student.name;
    studentRoll.value = student.roll;
    studentEmail.value = student.email;
    studentCourse.value = student.course;

    editIndex = index;

    submitBtn.textContent = "Update Student";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Delete Student
function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students.splice(index, 1);

        saveStudents();

        displayStudents();

        alert("Student deleted successfully!");
    }
}


// Search Student
searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredStudents = students.filter(student =>

        student.name.toLowerCase().includes(searchValue) ||

        student.roll.toLowerCase().includes(searchValue) ||

        student.email.toLowerCase().includes(searchValue) ||

        student.course.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
});


// Save data in Local Storage
function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}


// Initial Display
displayStudents();