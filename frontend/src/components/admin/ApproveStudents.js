import { useEffect, useState } from "react";
import API from "../../api/api";

export default function ApproveStudents() {
  const [students, setStudents] = useState([]);

  const fetchPending = async () => {
    try {
      const res = await API.get("/admin/pending-students");
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const approve = async (id) => {
    try {
      await API.post(`/admin/approve-student/${id}`);
      fetchPending();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  return (
    <div>
      <h2>Pending Students Approval</h2>
      {students.length === 0 && <p>No pending students.</p>}
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            {s.name} ({s.email}) 
            <button onClick={() => approve(s._id)}>Approve</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
