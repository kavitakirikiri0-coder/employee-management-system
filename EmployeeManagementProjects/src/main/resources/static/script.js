const apiUrl = "/api/employees";

const form = document.getElementById("employeeForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("employeeId").value;

    const employee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        department: document.getElementById("department").value,
        salary: document.getElementById("salary").value
    };

    if (id === "") {

        fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(employee)
        })
        .then(response => response.json())
        .then(() => {
            alert("Employee added successfully");
            form.reset();
            loadEmployees();
        });

    } else {

        fetch(apiUrl + "/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(employee)
        })
        .then(response => response.json())
        .then(() => {
            alert("Employee updated successfully");
            form.reset();
            document.getElementById("employeeId").value = "";
            loadEmployees();
        });
    }
});

function loadEmployees() {

    fetch(apiUrl)
        .then(response => response.json())
        .then(employees => {

            const tableBody =
                document.getElementById("employeeTableBody");

            tableBody.innerHTML = "";

            employees.forEach(employee => {

                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${employee.id}</td>
                    <td>${employee.name}</td>
                    <td>${employee.email}</td>
                    <td>${employee.phone}</td>
                    <td>${employee.department}</td>
                    <td>${employee.salary}</td>
                    <td>
                        <button onclick="editEmployee(${employee.id})">
                            Edit
                        </button>

                        <button onclick="deleteEmployee(${employee.id})">
                            Delete
                        </button>
                    </td>
                `;

                tableBody.appendChild(row);
            });
        });
}

function editEmployee(id) {

    fetch(apiUrl + "/" + id)
        .then(response => response.json())
        .then(employee => {

            document.getElementById("employeeId").value = employee.id;
            document.getElementById("name").value = employee.name;
            document.getElementById("email").value = employee.email;
            document.getElementById("phone").value = employee.phone;
            document.getElementById("department").value = employee.department;
            document.getElementById("salary").value = employee.salary;
        });
}

function deleteEmployee(id) {

    if (confirm("Are you sure you want to delete this employee?")) {

        fetch(apiUrl + "/" + id, {
            method: "DELETE"
        })
        .then(response => response.text())
        .then(message => {
            alert(message);
            loadEmployees();
        });
    }
}

loadEmployees();