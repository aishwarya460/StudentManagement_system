
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";

export default function StudentForm() {
  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    rollNumber: "",
    name: "",
    branch: "",
    email: "",
    phone: "",
    semester: ""
  });

  const [editingId, setEditingId] = useState(null);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/students");
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  // Load students when page opens
  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add or Update student
  const handleSubmit = async () => {
    if (
      !form.rollNumber ||
      !form.name ||
      !form.branch ||
      !form.email
    ) {
      alert("Roll Number, Name, Branch and Email are required");
      return;
    }

    try {
      if (editingId) {
        // Update student
        await axios.put(
          `http://localhost:5000/students/${editingId}`,
          form
        );

        alert("Student updated successfully");
      } else {
        // Add student
        await axios.post(
          "http://localhost:5000/students",
          form
        );

        alert("Student added successfully");
      }

      // Clear form
      setForm({
        rollNumber: "",
        name: "",
        branch: "",
        email: "",
        phone: "",
        semester: ""
      });

      setEditingId(null);

      // Refresh student list
      fetchStudents();

    } catch (err) {
      console.error("Error saving student:", err);
      alert("Something went wrong");
    }
  };

  // Edit student
  const editStudent = (student) => {
    setForm({
      rollNumber: student.rollNumber || "",
      name: student.name || "",
      branch: student.branch || "",
      email: student.email || "",
      phone: student.phone || "",
      semester: student.semester || ""
    });

    setEditingId(student._id);
  };

  // Delete student
  const deleteStudent = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/students/${id}`
      );

      alert("Student deleted successfully");

      // Refresh list
      fetchStudents();

    } catch (err) {
      console.error("Error deleting student:", err);
      alert("Error deleting student");
    }
  };

  return (
    <div className="container">

      

      <input
        name="rollNumber"
        placeholder="Roll Number"
        value={form.rollNumber}
        onChange={handleChange}
      />

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="branch"
        placeholder="Branch"
        value={form.branch}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
      />

      <input
        name="semester"
        placeholder="Semester"
        value={form.semester}
        onChange={handleChange}
      />

      <br />

      <button onClick={handleSubmit}>
        {editingId ? "Update" : "Add Student"}
      </button>

      <h3>Student List</h3>

      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Branch</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Semester</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.rollNumber}</td>
              <td>{student.name}</td>
              <td>{student.branch}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>{student.semester}</td>

              <td className="actions">
                <button onClick={() => editStudent(student)}>
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(student._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

