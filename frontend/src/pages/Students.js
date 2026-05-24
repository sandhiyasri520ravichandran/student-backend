import React, { useEffect, useState } from "react";
import axios from "axios";
function Students() {
    const [students, setStudents] = useState([]);
    /*
    ======================
    FETCH STUDENTS
    ======================
    */
    useEffect(() => {
        fetchStudents();
    }, []);
    const fetchStudents = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/students"
            );
            setStudents(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };
    return (
        <div className="table-container">
            <h2>Student Records</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Phone</th>
                        <th>Department</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        students.map((student) => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.age}</td>
                                <td>{student.phone}</td>
                                <td>{student.department}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}
export default Students;