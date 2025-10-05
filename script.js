const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const message = document.getElementById("message");
const employeeList = document.getElementById("employeeList");

let employees = [];
let idCounter = 1;


function renderEmployees() {
  if (employees.length === 0) {
    employeeList.innerHTML = '<p class="gray-text">You have 0 Employees.</p>';
    return;
  }

  employeeList.innerHTML = employees.map(emp => `
    <div class="employee-card">
      <p>${emp.id}. Name: ${emp.name} | Profession: ${emp.profession} | Age: ${emp.age}</p>
      <button class="delete-btn" data-id="${emp.id}">Delete User</button>
    </div>
  `).join('');
}

renderEmployees();

// Delete employee
employeeList.addEventListener('click', function(e) {
  if (e.target.classList.contains('delete-btn')) {
    const id = Number(e.target.dataset.id);
    employees = employees.filter(emp => emp.id !== id);
    renderEmployees();
  }
});

// Form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !profession || !age) {
    message.textContent = "Error: Please make sure all the field are filled before adding in an employee !";
    message.className = "message error";
    return;
  }

  // Create employee
  const newEmployee = {
    id: idCounter++,
    name,
    profession,
    age: parseInt(age)
  };

  employees.push(newEmployee);
  renderEmployees();

  message.textContent = "Success: Employee added successfully!";
  message.className = "message success";

  form.reset();
});
