import React from 'react';

export default function Input({ label, type = 'text', name, value, onChange, placeholder, required = false, error }) {
    return (
        <div className="input-group">
            {label && (
                <label className="input-label">
                    {label}
                    {required && <span className="required-star">*</span>}
                </label>
            )}
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="input-field"
                required={required}
                style={error ? { borderColor: 'var(--error)' } : {}}
            />
            {error && <span style={{ color: 'var(--error)', fontSize: '11px', marginTop: '4px', display: 'block' }}>{error}</span>}
        </div>
    );
}
