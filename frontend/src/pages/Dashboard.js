import React, { useState } from "react";
import Register from "./Register";
import Students from "./Students";
import "../App.css";
function Dashboard() {
    const [page, setPage] = useState("register");
    return (
        <div className="dashboard">
            {/* Navigation Buttons */}
            <div className="tabs">
             <button
                    onClick={() => setPage("register")}
                >
                    Register
                </button>
                <button
                    onClick={() => setPage("students")}
                >
                    Students
                </button>
            </div>
            {/* Page Display */}
            <div className="tab-content">
                {
                    page === "register"?<Register />:<Students />
                }
            </div>
        </div>
    );
}
export default Dashboard;