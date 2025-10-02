


const employees = [
  { id: 1, firstName: "Moksh", lastName: "Chhetri", salary: 5000 },
  { id: 2, firstName: "Ace", lastName: "D", salary: 6000 },
  { id: 3, firstName: "Monkey D", lastName: "Luffy", salary: 5500 },
  { id: 4, firstName: "Christan", lastName: "Bale", salary: 7000 }
];


function getAllEmployees() {
  return employees;
}


function getEmployeeNames() {
  return employees
    .map(emp => `${emp.firstName} ${emp.lastName}`)
    .sort();
}


function getTotalSalary() {
  return employees.reduce((sum, emp) => sum + emp.salary, 0);
}

module.exports = {
  getAllEmployees,
  getEmployeeNames,
  getTotalSalary
};
