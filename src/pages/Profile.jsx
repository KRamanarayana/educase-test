import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
    const { currentUser } = useAuth();

    return (
        <div style={{ backgroundColor: '#F7F8F9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <div className="profile-header">
                <h2 className="profile-title">Account Settings</h2>
            </div>

            <div className="profile-content">
                <div className="profile-user-section">
                    <div className="profile-avatar-container">
                        <div
                            className="profile-avatar"
                            style={{
                                backgroundImage: 'url(https://i.pravatar.cc/150?u=' + (currentUser?.email || 'default') + ')'
                            }}
                        ></div>
                        <div className="profile-camera-icon">
                            📷
                        </div>
                    </div>

                    <div>
                        <h3 className="profile-name">{currentUser?.fullName || 'Marry Doe'}</h3>
                        <p className="profile-email">{currentUser?.email || 'Marry@Gmail.Com'}</p>
                    </div>
                </div>

                <p className="profile-bio">
                    Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
                </p>

                <div className="dashed-divider"></div>
                <div className="dashed-divider"></div>
            </div>
        </div>
    );
}
