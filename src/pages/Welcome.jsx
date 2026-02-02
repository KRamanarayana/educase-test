import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function Welcome() {
    const navigate = useNavigate();

    return (
        <div className="auth-container">
            <div className="welcome-content">
                <h1>Welcome to PopX</h1>
                <p style={{ marginBottom: '30px' }}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                </p>

                <div className="welcome-actions">
                    <Button onClick={() => navigate('/signup')}>Create Account</Button>
                    <Button variant="secondary" onClick={() => navigate('/login')}>Already Registered? Login</Button>
                </div>
            </div>
        </div>
    );
}
