
let students = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "Physics", mark: 76 },
    { id: 4, name: "Arun", subject: "Computer Science", mark: 65 }
];

// Function to calculate grade
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs practice";
}

// Function to calculate average
function calculateAverage() {
    let total = students.reduce((sum, student) => sum + student.mark, 0);
    return students.length ? (total / students.length).toFixed(2) : 0;
}

// Function to find highest mark
function findHighestMark() {
    return students.length
        ? Math.max(...students.map(student => student.mark))
        : 0;
}

// Display student records
function displayStudents(records = students) {
    const table = document.getElementById("studentTable");

    table.innerHTML = records.map(student => `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.subject}</td>
            <td>${student.mark}</td>
            <td>${getGrade(student.mark)}</td>
            <td>
                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");

    document.getElementById("total").textContent = students.length;
    document.getElementById("average").textContent = calculateAverage();
    document.getElementById("highest").textContent = findHighestMark();
}

// Add student
function addStudent() {
    const name = document.getElementById("name").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const mark = Number(document.getElementById("mark").value);

    if (!name || !subject || document.getElementById("mark").value === "" ||
        !Number.isFinite(mark) || mark < 0 || mark > 100) {
        alert("Enter valid student details and marks between 0 and 100.");
        return;
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name,
        subject,
        mark
    };

    students.push(newStudent);

    document.getElementById("name").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("mark").value = "";

    displayStudents();
}

// Search student
function searchStudent() {
    const query = document.getElementById("search").value
        .trim().toLowerCase();

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(query) ||
        student.subject.toLowerCase().includes(query)
    );

    displayStudents(filtered);
}

// Delete student
function deleteStudent(id) {
    students = students.filter(student => student.id !== id);
    displayStudents();
}

// Export JSON file
function exportJSON() {
    const jsonText = JSON.stringify(students, null, 2);
    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "students.json";
    link.click();
    URL.revokeObjectURL(link.href);
}

// Import JSON file
async function importJSON(event) {
    const file = event.target.files[0];
    if (!file) return;

    try {
        const text = await file.text();
        const records = JSON.parse(text);

        if (!Array.isArray(records) ||
            !records.every(s =>
                s && Number.isInteger(s.id) && s.id > 0 &&
                typeof s.name === "string" && s.name.trim() &&
                typeof s.subject === "string" && s.subject.trim() &&
                typeof s.mark === "number" &&
                Number.isFinite(s.mark) &&
                s.mark >= 0 && s.mark <= 100
            ) ||
            new Set(records.map(s => s.id)).size !== records.length) {
            throw new Error("Invalid student records");
        }

        students = records;
        displayStudents();
        alert("Student records imported successfully!");
    } catch (error) {
        alert("Invalid JSON file. Please select a valid student record file.");
    }

    event.target.value = "";
}
function resetSampleData() {
    students = [
        { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
        { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
        { id: 3, name: "Priya", subject: "Physics", mark: 76 },
        { id: 4, name: "Arun", subject: "Computer Science", mark: 65 }
    ];

    document.getElementById("search").value = "";

    displayStudents();

    alert("Sample student records restored successfully!");
}

