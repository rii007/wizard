import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RegistrationWizard = () => {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', dob: '',
    email: '', password: '', confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const isPassValid = formData.password.length >= 8;
  const isMatch = formData.password === formData.confirmPassword && formData.confirmPassword !== "";

  const canGoNext = () => {
    if (step === 1) return formData.firstName && formData.lastName && formData.dob;
    if (step === 2) return isEmailValid && isPassValid && isMatch;
    return true;
  };

  // Animation Variants
  const variants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 }
  };

  return (
    <div style={containerStyle}>
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div 
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="success-screen"
          >
            <div style={{ fontSize: '60px', marginBottom: '10px' }}>✅</div>
            <h2 style={{ color: '#4CAF50' }}>Success!</h2>
            <p>Welcome, <strong>{formData.firstName}</strong>!</p>
            <button onClick={() => window.location.reload()} style={primaryBtn}>Start Over</button>
          </motion.div>
        ) : (
          <motion.div
            key={step}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            <div style={progressBg}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(step / 3) * 100}%` }}
                style={progressFill} 
              />
            </div>
            <p style={{ fontSize: '12px', color: '#888' }}>STEP {step} OF 3</p>

            {step === 1 && (
              <div style={stepContainer}>
                <h3>Personal Information</h3>
                <input style={inputStyle} name="firstName" placeholder="First Name" onChange={handleChange} value={formData.firstName} />
                <input style={inputStyle} name="lastName" placeholder="Last Name" onChange={handleChange} value={formData.lastName} />
                <input style={inputStyle} type="date" name="dob" onChange={handleChange} value={formData.dob} />
              </div>
            )}

            {step === 2 && (
              <div style={stepContainer}>
                <h3>Account Details</h3>
                <input style={inputStyle} name="email" placeholder="Email" onChange={handleChange} value={formData.email} />
                {!isEmailValid && formData.email && <small style={errorText}>Invalid email format</small>}
                
                <div style={{position: 'relative'}}>
                  <input style={inputStyle} type={showPassword ? "text" : "password"} name="password" placeholder="Password (8+ chars)" onChange={handleChange} value={formData.password} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} style={eyeStyle}>{showPassword ? "🙈" : "👁️"}</button>
                </div>

                <input style={inputStyle} type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} value={formData.confirmPassword} />
                {!isMatch && formData.confirmPassword && <small style={errorText}>Passwords do not match</small>}
              </div>
            )}

            {step === 3 && (
              <div style={stepContainer}>
                <h3>Review & Submit</h3>
                <div style={reviewBox}>
                  <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>DOB:</strong> {formData.dob}</p>
                </div>
              </div>
            )}

            <div style={footerStyle}>
              {step > 1 && <button onClick={() => setStep(step - 1)} style={btnStyle}>Back</button>}
              <div style={{ flexGrow: 1 }} />
              {step < 3 ? (
                <button onClick={() => setStep(step + 1)} disabled={!canGoNext()} style={{...btnStyle, opacity: canGoNext() ? 1 : 0.5, background: '#2196F3', color: 'white', border: 'none'}}>Next</button>
              ) : (
                <button onClick={() => setIsSubmitted(true)} style={{...btnStyle, background: '#4CAF50', color: 'white', border: 'none'}}>Submit</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- STYLES ---
const containerStyle = { maxWidth: '400px', margin: '60px auto', padding: '30px', border: '1px solid #eee', borderRadius: '16px', textAlign: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', background: '#fff', overflow: 'hidden' };
const stepContainer = { minHeight: '220px' };
const inputStyle = { display: 'block', width: '100%', padding: '12px', margin: '12px 0', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' };
const btnStyle = { padding: '10px 24px', cursor: 'pointer', borderRadius: '8px', border: '1px solid #ddd', fontWeight: '600', transition: '0.2s' };
const primaryBtn = { ...btnStyle, background: '#2196F3', color: 'white', border: 'none', marginTop: '20px' };
const footerStyle = { display: 'flex', marginTop: '30px' };
const progressBg = { background: '#f0f0f0', height: '6px', borderRadius: '3px', marginBottom: '10px' };
const progressFill = { background: '#2196F3', height: '100%', borderRadius: '3px' };
const eyeStyle = { position: 'absolute', right: '10px', top: '22px', border: 'none', background: 'none', cursor: 'pointer', fontSize: '18px' };
const errorText = { color: '#ff4d4d', fontSize: '12px', display: 'block', textAlign: 'left', marginTop: '-8px', marginBottom: '8px' };
const reviewBox = { textAlign: 'left', background: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #eee' };

export default RegistrationWizard;