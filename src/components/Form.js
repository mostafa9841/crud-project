import { useEffect, useState } from "react";
import Swal from "sweetalert2";

function Form({ newEmp, selectedEmployee, updateEmp }) {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [salary, setSalary] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "" || title === "" || salary === "") {
      Swal.fire({
        title: "بيانات ناقصة!",
        text: "يرجى ملء جميع الخانات المطلوبة",
        icon: "warning",
        confirmButtonText: "حسناً",
        confirmButtonColor: "#3498db"
      });
      return; 
    }
    
    if (selectedEmployee) {
      updateEmp({name, title, salary});
      Swal.fire({
        title: "تم التعديل!",
        text: "تم تحديث البيانات بنجاح",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    } else {
      newEmp({ name, title, salary });
      Swal.fire({
        title: "تمت الإضافة!",
        text: "تم تسجيل الموظف الجديد",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      });
    }

    setName("");
    setTitle("");
    setSalary("");
  }

  useEffect(() => {
    if (selectedEmployee) {
      setName(selectedEmployee.name);
      setTitle(selectedEmployee.title);
      setSalary(selectedEmployee.salary);
    }
  }, [selectedEmployee]);

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Job Title</label>
          <input
            placeholder="Job Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Salary</label>
          <input
            type="number"
            placeholder="Salary"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
          />
        </div>

        <button type="submit">{(selectedEmployee) ? "Update" : "Add"}</button>
      </form>
    </>
  );
}

export default Form;