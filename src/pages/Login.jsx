import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [generalError, setGeneralError] = useState('');

    const validateField = (name, value) => {
        let error = '';
        switch (name) {
            case 'email':
                if (!value.trim()) error = 'Email is required';
                else if (!/\S+@\S+\.\S+/.test(value)) error = 'Enter a valid email address';
                break;
            case 'password':
                if (!value) error = 'Password is required';
                break;
            default:
                break;
        }
        return error;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setGeneralError('');

        const newErrors = {};
        Object.keys(formData).forEach(key => {
            const error = validateField(key, formData[key]);
            if (error) newErrors[key] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            login(formData.email, formData.password);
            navigate('/profile');
        } catch (err) {
            setGeneralError(err.message);
        }
    };

    const isFormValid = () => {
        return formData.email.trim() !== '' &&
            formData.password !== '' &&
            Object.keys(errors).every(key => errors[key] === '');
    };

    return (
        <div className="auth-container">
            <h1 style={{ marginTop: '10px' }}>Signin to your <br /> PopX account</h1>
            <p style={{ marginBottom: '30px' }}>
                Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
            </p>

            {generalError && <div className="error-message">{generalError}</div>}

            <form onSubmit={handleSubmit}>
                <Input
                    label="Email Address"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    required
                    error={errors.email}
                />
                <Input
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                    error={errors.password}
                />

                <div style={{ marginTop: '15px' }}>
                    <Button type="submit" variant="primary" disabled={!isFormValid()}>Login</Button>
                </div>
            </form>
        </div>
    );
}
