import React, { useState } from "react";

function RegistrationForm() {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        repassword: "",
        tempatLahir: "",
        tanggalLahir: "",
    });

    const [submitted, setSubmitted] = useState({});
    const [errors, setErrors] = useState({});

    // validasi langsung saat user mengetik
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        validateField(name, value);
    };

    const validateField = (name, value) => {
        let message = "";

        switch (name) {
            case "username":
                if (!value) message = "Username tidak boleh kosong";
                else if (value.length < 5)
                    message = "Minimal 5 huruf dan hanya boleh huruf";
                else if (!/^[A-Za-z]+$/.test(value))
                    message = "Username hanya boleh berisi huruf";
                break;

            case "email":
                if (!value) message = "Email tidak boleh kosong";
                else if (!/^\S+@\S+\.\S+$/.test(value))
                    message = "Format email tidak valid";
                break;

            case "password":
                if (!value) message = "Password tidak boleh kosong";
                else if (
                    !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}/.test(
                        value
                    )
                )
                    message =
                        "Minimal 8 karakter, 1 huruf besar, 1 kecil, 1 angka & 1 simbol";
                break;

            case "repassword":
                if (value !== form.password)
                    message = "Re-password harus sama dengan password";
                break;

            case "tempatLahir":
                if (!value) message = "Tempat lahir tidak boleh kosong";
                break;

            case "tanggalLahir":
                if (!value) message = "Tanggal lahir tidak boleh kosong";
                break;

            default:
                break;
        }

        setErrors((prev) => ({ ...prev, [name]: message }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // cek semua validasi
        const newErrors = {};
        Object.keys(form).forEach((key) => validateField(key, form[key]));
        if (Object.values(errors).some((msg) => msg)) return;

        setSubmitted(form);
    };

    const handleClear = () => {
        setForm({
            username: "",
            email: "",
            password: "",
            repassword: "",
            tempatLahir: "",
            tanggalLahir: "",
        });
        setSubmitted({});
        setErrors({});
    };

    return (
        <div className="row">
            {/* FORM */}
            <div className="col-md-6">
                <div className="card p-3 shadow-sm">
                    <h5 className="card-title text-center mb-3">
                        Registration Form
                    </h5>
                    <form onSubmit={handleSubmit}>
                        {/* Username */}
                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-person"></i> Username
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                name="username"
                                value={form.username}
                                onChange={handleChange}
                            />
                            {errors.username && (
                                <div className="text-danger small">
                                    {errors.username}
                                </div>
                            )}
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-envelope"></i> Email
                            </label>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                            />
                            {errors.email && (
                                <div className="text-danger small">
                                    {errors.email}
                                </div>
                            )}
                        </div>

                        {/* Password */}
                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-lock"></i> Password
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                            />
                            {errors.password && (
                                <div className="text-danger small">
                                    {errors.password}
                                </div>
                            )}
                        </div>

                        {/* Re-Password */}
                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-lock-fill"></i> Re-Password
                            </label>
                            <input
                                type="password"
                                className="form-control"
                                name="repassword"
                                value={form.repassword}
                                onChange={handleChange}
                            />
                            {errors.repassword && (
                                <div className="text-danger small">
                                    {errors.repassword}
                                </div>
                            )}
                        </div>

                        {/* Tempat Lahir */}
                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-geo-alt"></i> Tempat Lahir
                            </label>
                            <input
                                type="text"
                                className="form-control"
                                name="tempatLahir"
                                value={form.tempatLahir}
                                onChange={handleChange}
                            />
                            {errors.tempatLahir && (
                                <div className="text-danger small">
                                    {errors.tempatLahir}
                                </div>
                            )}
                        </div>

                        {/* Tanggal Lahir */}
                        <div className="mb-3">
                            <label className="form-label">
                                <i className="bi bi-calendar"></i> Tanggal Lahir
                            </label>
                            <input
                                type="date"
                                className="form-control"
                                name="tanggalLahir"
                                value={form.tanggalLahir}
                                onChange={handleChange}
                            />
                            {errors.tanggalLahir && (
                                <div className="text-danger small">
                                    {errors.tanggalLahir}
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100 mb-2"
                        >
                            Register
                        </button>
                    </form>
                </div>
            </div>

            {/* SUBMITTED DATA */}
            <div className="col-md-6">
                <div className="card p-3 shadow-sm">
                    <h5 className="card-title text-center mb-3">
                        Submitted Data
                    </h5>
                    <ul className="list-group">
                        <li className="list-group-item">
                            <strong>Username:</strong>{" "}
                            {submitted.username || "Not submitted yet"}
                        </li>
                        <li className="list-group-item">
                            <strong>Email:</strong>{" "}
                            {submitted.email || "Not submitted yet"}
                        </li>
                        <li className="list-group-item">
                            <strong>Password:</strong>{" "}
                            {submitted.password || "Not submitted yet"}
                        </li>
                        <li className="list-group-item">
                            <strong>Re-Password:</strong>{" "}
                            {submitted.repassword || "Not submitted yet"}
                        </li>
                        <li className="list-group-item">
                            <strong>Tempat Lahir:</strong>{" "}
                            {submitted.tempatLahir || "Not submitted yet"}
                        </li>
                        <li className="list-group-item">
                            <strong>Tanggal Lahir:</strong>{" "}
                            {submitted.tanggalLahir || "Not submitted yet"}
                        </li>
                    </ul>

                    <button
                        onClick={handleClear}
                        className="btn btn-danger mt-3 w-100"
                        type="button"
                    >
                        Clear
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RegistrationForm;
