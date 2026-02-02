import React from 'react';

export default function RadioGroup({ label, name, value, onChange, options = [] }) {
    return (
        <div className="radio-group">
            <label className="radio-group-label">
                {label} <span className="required-star">*</span>
            </label>
            <div className="radio-options">
                {options.map((option) => (
                    <label key={option.value} className="radio-label">
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={value === option.value}
                            onChange={onChange}
                            className="radio-input"
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </div>
    );
}
