import { useState, useEffect } from "react";
import API from "../../api/api";

export default function UploadMarks() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({
    studentId: "",
    subjectId: "",
    marks: { theory: 0, practical: 0, assignment: 0 },
    examType: "Mid-term",
    academicYear: "2025-26",
  });

  useEffect(() => {
    const fetchData = async () => {
      const s1 = await API.get("/admin/all-students");
      const s2 = await API.get("/student/subjects"); // assuming backend returns all subjects
      setStudents(s1.data);
      setSubjects(s2.data);
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (["theory", "practical", "assignment"].includes(name)) {
      setForm({ ...form, marks: { ...form.marks, [name]: Number(value) } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const submit = async () => {
    try {
      await API.post("/admin/upload-marks", form);
      alert("Marks uploaded successfully");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Upload Marks</h2>
      <select name="studentId" onChange={handleChange}>
        <option value="">Select Student</option>
        {students.map((s) => (
          <option key={s._id} value={s._id}>{s.name}</option>
        ))}
      </select>

      <select name="subjectId" onChange={handleChange}>
        <option value="">Select Subject</option>
        {subjects.map((s) => (
          <option key={s._id} value={s._id}>{s.subjectName}</option>
        ))}
      </select>

      <input type="number" name="theory" placeholder="Theory" onChange={handleChange} />
      <input type="number" name="practical" placeholder="Practical" onChange={handleChange} />
      <input type="number" name="assignment" placeholder="Assignment" onChange={handleChange} />

      <select name="examType" onChange={handleChange}>
        <option value="Mid-term">Mid-term</option>
        <option value="Final">Final</option>
      </select>

      <input type="text" name="academicYear" placeholder="Academic Year" onChange={handleChange} />

      <button onClick={submit}>Upload</button>
    </div>
  );
}
