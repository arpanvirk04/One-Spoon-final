import React, { useState } from 'react';
import '../styles/SignInSignUp.css';

function SignInSignUp() {
    const [isSignUp, setIsSignUp] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        password: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const validate = () => {
        let tempErrors = {};
        if (isSignUp) {
            tempErrors.firstName = formData.firstName ? "" : "First Name is required.";
            tempErrors.lastName = formData.lastName ? "" : "Last Name is required.";
            tempErrors.phoneNumber = formData.phoneNumber ? "" : "Phone Number is required.";
            tempErrors.confirmPassword = formData.confirmPassword === formData.password ? "" : "Passwords do not match.";
        }
        tempErrors.email = (/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(formData.email) ? "" : "Email is not valid.";
        tempErrors.password = formData.password ? "" : "Password is required.";
        setErrors(tempErrors);
        return Object.values(tempErrors).every(x => x === "");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
           
            alert(isSignUp ? "Account created successfully!" : "Signed in successfully!");
        }
    };

    return (
        <div className="signin-signup-container">
            <h1>{isSignUp ? "Create an Account" : "Sign In"}</h1>
            <form onSubmit={handleSubmit}>
                {isSignUp && (
                    <>
                        <div className="form-field">
                            <label>First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                            />
                            {errors.firstName && <span className="error">{errors.firstName}</span>}
                        </div>
                        <div className="form-field">
                            <label>Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                            />
                            {errors.lastName && <span className="error">{errors.lastName}</span>}
                        </div>
                        <div className="form-field">
                            <label>Phone Number</label>
                            <input
                                type="text"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                            />
                            {errors.phoneNumber && <span className="error">{errors.phoneNumber}</span>}
                        </div>
                    </>
                )}
                <div className="form-field">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <span className="error">{errors.email}</span>}
                </div>
                <div className="form-field">
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    {errors.password && <span className="error">{errors.password}</span>}
                </div>
                {isSignUp && (
                    <div className="form-field">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                        {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
                    </div>
                )}
                <button type="submit">{isSignUp ? "Sign Up" : "Sign In"}</button>
            </form>
            <div className="toggle-container">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}
                <button
                    type="button"
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="toggle-button"
                >
                    {isSignUp ? "Sign In" : "Sign Up"}
                </button>
            </div>
        </div>
    );
}

export default SignInSignUp;
