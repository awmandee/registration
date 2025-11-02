import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import RegistrationForm from "./components/RegistrationForm";

function App() {
    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">
                Welcome to the Registration Page
            </h2>

            <div className="card shadow border-0">
                <div className="card-header bg-primary text-white fw-bold text-center">
                    Registration
                </div>
                <div className="card-body">
                    <RegistrationForm />
                </div>
            </div>
        </div>
    );
}

export default App;
