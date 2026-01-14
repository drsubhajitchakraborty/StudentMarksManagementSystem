import { useEffect, useState } from "react";
import API from "../../api/api";

export default function MarksReport() {
  const [report, setReport] = useState([]);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await API.get("/admin/marks-report");
        setReport(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchReport();
  }, []);

  return (
    <div>
      <h2>Marks Report</h2>
      <table border={1}>
        <thead>
          <tr>
            <th>Student</th>
            <th>Subject</th>
            <th>Theory</th>
            <th>Practical</th>
            <th>Assignment</th>
            <th>Total</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {report.map((m) => (
            <tr key={m._id}>
              <td>{m.student.name}</td>
              <td>{m.subject.subjectName}</td>
              <td>{m.marks.theory}</td>
              <td>{m.marks.practical}</td>
              <td>{m.marks.assignment}</td>
              <td>{m.totalMarks}</td>
              <td>{m.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
