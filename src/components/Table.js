function Table({ employees , deleteEmp , selectEmp }) {
  return (
    <>
      <div>
        <table>
          <thead>
            <tr>
              {/* <th>ID</th> */}
              <th>Name</th>
              <th> JobTitle</th>
              <th> Salary</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                {/* <td>{emp.id}</td> */}
                <td>{emp.name}</td>
                <td>{emp.title}</td>
                <td>{emp.salary}</td>
                <td><button className="edit" onClick={() => selectEmp(emp)}>{emp.action}Edit</button>
                <button className="action" onClick={() => deleteEmp(emp.id)}>{emp.action}Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export default Table;
