import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import './RegisterModal.css';

const RegisterModal = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      // Reset after showing success
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="modal-content glass-card"
          >
            <button className="close-btn" onClick={onClose}>
              <X size={24} />
            </button>

            {success ? (
              <div className="success-state">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  type="spring"
                >
                  <CheckCircle size={64} className="success-icon" />
                </motion.div>
                <h3>Registration Successful!</h3>
                <p>Welcome to CODESTORM 2026. Check your email for details.</p>
              </div>
            ) : (
              <>
                <h2 className="modal-title">Join the Revolution</h2>
                <p className="modal-subtitle">Secure your spot for the ultimate hackathon.</p>

                <form onSubmit={handleSubmit} className="register-form">
                  <div className="form-group">
                    <label>Team Name</label>
                    <input type="text" placeholder="e.g. Binary Bandits" required />
                  </div>

                  <div className="form-group">
                    <label>Team Leader Email</label>
                    <input type="email" placeholder="leader@university.edu" required />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Team Size</label>
                      <select>
                        <option>4 Members</option>
                        <option>5 Members</option>
                        <option>6 Members</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Track Interest</label>
                      <select>
                        <option>GenAI & LLM</option>
                        <option>Robotics</option>
                        <option>Cybersecurity</option>
                        <option>FinTech</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary submit-btn" disabled={loading}>
                    {loading ? (
                      <span className="flex-center">
                        <Loader2 className="spin" size={20} /> Processing...
                      </span>
                    ) : (
                      "Confirm & Pay ₹600"
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default RegisterModal;
