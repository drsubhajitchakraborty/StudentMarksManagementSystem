import { useEffect, useState } from "react";
import API from "../../api/api";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await API.get("/student/subjects");
        setSubjects(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSubjects();
  }, []);

  return (
    <div>
      <h2>Enrolled Subjects</h2>
      <ul>
        {subjects.map((s) => (
          <li key={s._id}>{s.subjectName} - {s.credits} Credits</li>
        ))}
      </ul>
    </div>
  );
}
