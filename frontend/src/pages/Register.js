import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
        phone: "",
        department: ""
    });
    /*
    ======================
    HANDLE INPUT CHANGE
    ======================
    */
    const handleChange = (e) => {

        setFormData({

            ...formData,
            [e.target.name]: e.target.value
        });
    };
    /*
    ======================
    FORM SUBMIT
    ======================
    */
    const handleSubmit = async (e) => {
        e.preventDefault();
        // Simple validations
        if (formData.name.length < 3) {
            alert("Name must contain minimum 3 letters");
            return;
        }
        if (!formData.email.includes("@")) {
            alert("Enter valid email");
            return;
        }
        if (formData.age < 18) {
            alert("Age must be above 18");
            return;
        }
        if (formData.phone.length !== 10) {
            alert("Phone number must be 10 digits");
            return;
        }
        try {
            const res = await axios.post(
                "http://localhost:5000/register",
                formData
            );
            alert(res.data.message);
            navigate("/students");
        }
        catch (err) {
            console.log(err);
            alert("Error");
        }
    };
    return (
        <div className="container">
            <form onSubmit={handleSubmit}>
                <h2>Student Registration</h2>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    type="number"
                    name="age"
                    placeholder="Enter Age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="phone"
                    placeholder="Enter Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="department"
                    placeholder="Enter Department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                />
                <button type="submit">
                    Submit
                </button>
            </form>
        </div>
    );
}
export default Register;