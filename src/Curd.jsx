import { useState, useEffect } from 'react';
import axios from 'axios';

function Curd() {

    const API_URL = "http://localhost:5000/students";

    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);


    // READ - GET student details
    async function getStudents() {

        try {
            setLoading(true);

            const response = await axios.get(API_URL);

            setStudents(response.data);

        } catch (error) {
            console.log("Error fetching students:", error);
            alert("Unable to fetch student details");

        } finally {
            setLoading(false);
        }
    }


    // Fetch students when component loads
    useEffect(() => {
        getStudents();
    }, []);


    // CREATE and UPDATE
    async function addStudent() {

        if (name.trim() === "") {
            alert("Please enter student name");
            return;
        }

        try {

            if (editId !== null) {

                // UPDATE - PATCH
                const response = await axios.patch(
                    `${API_URL}/${editId}`,
                    { name: name }
                );

                setStudents(
                    students.map((student) =>
                        student.id === editId
                            ? response.data
                            : student
                    )
                );

                setEditId(null);

            } else {

                // CREATE - POST
                const response = await axios.post(
                    API_URL,
                    { name: name }
                );

                setStudents([...students, response.data]);
            }

            setName("");

        } catch (error) {
            console.log("Error saving student:", error);
            alert("Unable to save student");
        }
    }


    // Select student for editing
    function editStudent(student) {

        setName(student.name);
        setEditId(student.id);

    }


    // DELETE student
    async function deleteStudent(id) {

        try {

            await axios.delete(`${API_URL}/${id}`);

            setStudents(
                students.filter((student) => student.id !== id)
            );

        } catch (error) {
            console.log("Error deleting student:", error);
            alert("Unable to delete student");
        }
    }


    return (
        <div>

            <h2>Student Management</h2>

            <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={addStudent}>
                {editId !== null ? "Update" : "Add"}
            </button>

            <br /><br />

            {loading ? (
                <p>Loading students...</p>
            ) : (

                <table border="1" cellPadding="10">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {students.map((student) => (

                            <tr key={student.id}>

                                <td>{student.id}</td>

                                <td>{student.name}</td>

                                <td>

                                    <button
                                        onClick={() => editStudent(student)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteStudent(student.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>
    );
}

export default Curd;