import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/students";

function Table1() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");

    const loadUsers = async () => {
        try {
            const response = await axios.get(API_URL);
            setStudents(response.data);
            setError("");
        } catch {
            setError("Could not load students. Make sure the JSON Server is running.");
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const studentData = { name: name.trim() };
        if (!studentData.name) return;

        try {
            if (editId === null) {
                const response = await axios.post(API_URL, studentData);
                setStudents((current) => [...current, response.data]);
            } else {
                const response = await axios.put(`${API_URL}/${editId}`, studentData);
                setStudents((current) => current.map((student) =>
                    student.id === editId ? response.data : student
                ));
            }
            setName("");
            setEditId(null);
            setError("");
        } catch {
            setError("Could not save student.");
        }
    };

    const handleEdit = (student) => {
        setName(student.name ?? "");
        setEditId(student.id);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            setStudents((current) => current.filter((student) => student.id !== id));
            if (editId === id) {
                setName("");
                setEditId(null);
            }
            setError("");
        } catch {
            setError("Could not delete student.");
        }
    };

    const cancelEdit = () => {
        setName("");
        setEditId(null);
    };

    return (
        <section className="page-card">
            <h1>Student management</h1>
            <form className="crud-form" onSubmit={handleSubmit}>
                <input
                    aria-label="Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Name"
                    required
                />
                <button type="submit">{editId === null ? "Add student" : "Save changes"}</button>
                {editId !== null && <button type="button" onClick={cancelEdit}>Cancel</button>}
            </form>

            {error && <p role="alert">{error}</p>}
            <table className="crud-table">
                <thead>
                    <tr><th>Name</th><th>Actions</th></tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.name}</td>
                            <td>
                                <button type="button" onClick={() => handleEdit(student)}>Edit</button>
                                <button type="button" onClick={() => handleDelete(student.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default Table1;
