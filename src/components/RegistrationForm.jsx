import React from 'react'
import { InputField, SelectField } from './InputField.jsx'
import {
  IconUser, IconMail, IconPhone, IconIdCard, IconGrad, IconGender,
  IconHome, IconLink, IconCode, IconTerminal, IconBraces, IconChart,
  IconChef, IconArrowRight
} from './Icon.jsx'

export default function RegistrationForm() {
  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      {/* Personal Information */}
      <section className="section">
        <h2 className="section__title">
          <IconUser className="section__title-icon" />
          <span>Personal Information</span>
        </h2>

        <div className="grid">
          <InputField
            label="Full Name"
            required
            placeholder="Enter your full name"
            icon={<IconUser />}
          />
          <InputField
            label="Student No"
            required
            placeholder="Enter your student number"
            icon={<IconIdCard />}
          />
          <InputField
            label="Email"
            required
            type="email"
            placeholder="name@student.ac.in"
            icon={<IconMail />}
          />
          <InputField
            label="Roll No"
            required
            placeholder="Enter your roll number"
            icon={<IconIdCard />}
          />
          <InputField
            label="Phone"
            required
            type="tel"
            placeholder="10-digit mobile number"
            icon={<IconPhone />}
          />
          <SelectField
            label="Branch"
            required
            placeholder="Select Branch"
            icon={<IconGrad />}
            options={['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT']}
          />
          <SelectField
            label="Gender"
            required
            placeholder="Select Gender"
            icon={<IconGender />}
            options={['Male', 'Female', 'Non-binary', 'Prefer not to say']}
          />
          <SelectField
            label="Hosteller"
            required
            placeholder="Select Status"
            icon={<IconHome />}
            options={['Hosteller', 'Day Scholar']}
          />
        </div>
      </section>

      {/* Profiles */}
      <section className="section">
        <h2 className="section__title">
          <IconLink className="section__title-icon" />
          <span>Profiles</span>
        </h2>

        <div className="grid">
          <InputField
            label="HackerRank Username"
            required
            placeholder="Enter HackerRank username"
            icon={<IconCode />}
          />
          <InputField
            label="LeetCode Username"
            optional
            placeholder="Enter LeetCode username"
            icon={<IconTerminal />}
          />
          <InputField
            label="Codeforces Username"
            optional
            placeholder="Enter Codeforces username"
            icon={<IconChart />}
          />
          <InputField
            label="CodeChef Username"
            optional
            placeholder="Enter CodeChef username"
            icon={<IconChef />}
          />
        </div>
      </section>

      <div className="card__footer">
        <p className="card__note">
          Please ensure all starred fields are filled accurately.
        </p>
        <button type="submit" className="btn-primary">
          Complete Registration <IconArrowRight />
        </button>
      </div>
    </form>
  )
}
