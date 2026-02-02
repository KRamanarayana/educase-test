import React from 'react';

export default function Button({ children, variant = 'primary', onClick, type = 'button', className = '', disabled = false }) {
    const variantClass = `btn-${variant}`;
    const disabledClass = disabled ? 'btn-disabled' : '';

    return (
        <button
            type={type}
            onClick={onClick}
            className={`btn ${variantClass} ${disabledClass} ${className}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
