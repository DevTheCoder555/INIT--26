import React from 'react'

export function InputField({ label, required, optional, icon, ...props }) {
  return (
    <div className="field">
      <label className="field__label">
        {label}
        {required && <span className="field__req">*</span>}
        {optional && <span className="field__opt"> (Optional)</span>}
      </label>
      <div className="field__control">
        {icon && <span className="field__icon">{icon}</span>}
        <input className="field__input" {...props} />
      </div>
    </div>
  )
}

export function SelectField({ label, required, icon, options = [], placeholder, ...props }) {
  return (
    <div className="field">
      <label className="field__label">
        {label}
        {required && <span className="field__req">*</span>}
      </label>
      <div className="field__control field__control--select">
        {icon && <span className="field__icon">{icon}</span>}
        <select className="field__input field__input--select" defaultValue="" {...props}>
          <option value="" disabled hidden>{placeholder}</option>
          {options.map(o => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <span className="field__chev">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>
    </div>
  )
}
