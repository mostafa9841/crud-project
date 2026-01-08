import logo from "./logo.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import Table from "./components/Table";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { useEffect, useState } from "react";

function App() {
  const [employees, setEmployees] =
    useState(JSON.parse(localStorage.getItem("data")) || []);
  function addEmployee(newEmployee) {
    setEmployees([...employees, { id: Date.now(), ...newEmployee }]);
  }
  function deleteEmployee(id) {
    setEmployees(employees.filter((emp) => emp.id !== id));
  }
  function updateEmp(updatedData) {
    const updatedList = employees.map((emp) =>
      emp.id === selectedEmp.id ? { ...emp, ...updatedData } : emp
    );
    setEmployees(updatedList);
    setSelectedEmp(null);
  }
  const [selectedEmp, setSelectedEmp] = useState(null);
  function selectEmployee(emp) {
    setSelectedEmp(emp);
  }
  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(employees));
  }, [employees]);

  return (
    <div className="App">
      <Navbar />
      <Form
        newEmp={addEmployee}
        selectedEmployee={selectedEmp}
        updateEmp={updateEmp}
      />
      <Table
        employees={employees}
        deleteEmp={deleteEmployee}
        selectEmp={selectEmployee}
      />
      <SpeedInsights />
    </div>
  );
}

export default App;
