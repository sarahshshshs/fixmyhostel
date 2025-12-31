import { useState } from 'react';

function SignUp() {
  const [role, setRole] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [blockName, setBlockName] = useState('');
  const [blockNo, setBlockNo] = useState('');

  // State for toast message
  const [toast, setToast] = useState({ message: '', type: '' });

  const blockOptions = {
    'Indah Kembara': ['L06', 'L07', 'L11', 'L12'],
    'Cahaya Gemilang Harapan': ['F25', 'F26', 'H34', 'H35'],
    'Tekun': ['M01', 'M02' ],
    'Saujana': ['M03', 'M04'],
    'Restu': ['M05', 'M06'],
    'Aman Damai': ['K01','K02', 'K03'],

    
  };

  const handleBlockNameChange = (e) => {
    setBlockName(e.target.value);
    setBlockNo('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Example: Display toast success message
    setToast({ message: '✅ Successfully created account!', type: 'success' });

    // Reset all form fields
    setRole('');
    setFullName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setBlockName('');
    setBlockNo('');

    // Hide toast after 3 seconds
    setTimeout(() => {
      setToast({ message: '', type: '' });
    }, 10000);

    // You can still log the data if needed
    console.log({
      role,
      fullName,
      email,
      password,
      confirmPassword,
      blockName,
      blockNo,
    });
  };

  return (
    <div className="auth-container">
      {/* Toast above form */}
      {toast.message && (
        <div className={`custom-alert ${toast.type}`}>
          {toast.message}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <p>Register as a new user</p>

        <label htmlFor="fullName">Full Name *</label>
        <input
          type="text"
          id="fullName"
          placeholder="John Doe"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <label htmlFor="email">Email *</label>
        <input
          type="email"
          id="email"
          placeholder="student@student.usm.my"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password *</label>
        <input
          type="password"
          id="password"
          placeholder="********"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label htmlFor="confirmPassword">Confirm Password *</label>
        <input
          type="password"
          id="confirmPassword"
          placeholder="********"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <label htmlFor="blockName">Block Name</label>
        <select
          id="blockName"
          value={blockName}
          onChange={handleBlockNameChange}
        >
          <option value="" disabled>Select block name</option>
          {Object.keys(blockOptions).map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>

        {blockName && (
          <>
            <label htmlFor="blockNo">Block Number</label>
            <select
              id="blockNo"
              value={blockNo}
              onChange={(e) => setBlockNo(e.target.value)}
              required
            >
              <option value="" disabled>Select block number</option>
              {blockOptions[blockName].map((bn) => (
                <option key={bn} value={bn}>{bn}</option>
              ))}
            </select>
          </>
        )}

        <button type="submit" className="btn-primary">Create Account</button>
      </form>
    </div>
  );
}

export default SignUp;
