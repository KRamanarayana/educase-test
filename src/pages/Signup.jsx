import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import RadioGroup from '../components/ui/RadioGroup';

export default function Signup() {
    const navigate = useNavigate();
    const { signup } = useAuth();
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        password: '',
        company: '',
        isAgency: 'Yes'
    });
    const [errors, setErrors] = useState({});
    const [generalError, setGeneralError] = useState('');

    const validateField = (name, value) => {
        let error = '';
        switch (name) {
            case 'fullName':
                if (!value.trim()) error = 'Full Name is required';
                break;
            case 'phone':
                if (!value.trim()) error = 'Phone number is required';
                else if (!/^\d{10}$/.test(value.replace(/\D/g, ''))) error = 'Enter a valid 10-digit phone number';
                break;
            case 'email':
                if (!value.trim()) error = 'Email is required';
                else if (!/\S+@\S+\.\S+/.test(value)) error = 'Enter a valid email address';
                break;
            case 'password':
                if (!value) error = 'Password is required';
                else if (value.length < 6) error = 'Password must be at least 6 characters';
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
            signup(formData);
            navigate('/profile');
        } catch (err) {
            setGeneralError(err.message);
        }
    };

    const isFormValid = () => {
        const requiredFields = ['fullName', 'phone', 'email', 'password'];
        const isFilled = requiredFields.every(field => formData[field] && formData[field].trim() !== '');
        const hasNoErrors = Object.keys(errors).every(key => !errors[key]);
        return isFilled && hasNoErrors;
    };

    return (
        <div className="auth-container">
            <h1 style={{ marginTop: '10px' }}>Create your <br /> PopX account</h1>

            {generalError && <div className="error-message">{generalError}</div>}

            <form onSubmit={handleSubmit} style={{ marginTop: '30px' }}>
                <Input
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    error={errors.fullName}
                />
                <Input
                    label="Phone number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    error={errors.phone}
                />
                <Input
                    label="Email address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    error={errors.email}
                />
                <Input
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    error={errors.password}
                />
                <Input
                    label="Company name"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                />

                <RadioGroup
                    label="Are you an Agency?"
                    name="isAgency"
                    value={formData.isAgency}
                    onChange={handleChange}
                    options={[
                        { label: 'Yes', value: 'Yes' },
                        { label: 'No', value: 'No' }
                    ]}
                />

                <div style={{ marginTop: '40px', marginBottom: '20px' }}>
                    <Button type="submit" disabled={!isFormValid()}>Create Account</Button>
                </div>
            </form>
        </div>
    );
}
