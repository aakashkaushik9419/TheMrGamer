import axios from 'axios';
import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './LoginForm.css';

const LoginForm = ({ onSuccess, onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  const toggleForm = (e) => {
    e.preventDefault();
    setIsActive(!isActive);
  };

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleOtpChange = (e) => {
    setOtp(e.target.value);
  };

  // Username validation function
  const isValidUsername = (username) => {
    const usernameRegex = /^[a-zA-Z0-9_]+$/; // Only allows letters, numbers, and underscores
    return usernameRegex.test(username);
  };

  // Send OTP after email is entered
  const sendOtp = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'https://themrgamer.com/api/send_otp.php',
        JSON.stringify({ email: registerData.email }),
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        toast.success('📧 OTP sent to your email. Check your inbox!', {
          position: 'top-center',
          autoClose: 3000,
        });
        setIsOtpSent(true);
      } else {
        toast.error(response.data.message || '⚠️ Failed to send OTP. Try again.', {
          position: 'top-center',
        });
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
      toast.error('❌ Error sending OTP. Please try again later.', {
        position: 'top-center',
      });
    }
  };

  // Verify OTP entered by the user
  const verifyOtp = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'https://themrgamer.com/api/verify_otp.php',
        JSON.stringify({ email: registerData.email, otp }),
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        toast.success('✅ OTP Verified Successfully! Proceed with registration.', {
          position: 'top-center',
          autoClose: 3000,
        });
        setIsOtpVerified(true);
      } else {
        toast.error(response.data.message || '❌ Invalid OTP. Please try again.', {
          position: 'top-center',
        });
      }
    } catch (error) {
      console.error('Error verifying OTP:', error);
      toast.error('⚠️ Error verifying OTP. Try again later.', {
        position: 'top-center',
      });
    }
  };

  // Handle login submission with validations
  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    // Validate username before login
    if (!isValidUsername(loginData.username)) {
      toast.error('⚠️ Invalid username. No spaces or special characters allowed.', {
        position: 'top-center',
      });
      return;
    }

    try {
      const response = await axios.post(
        'https://themrgamer.com/api/login.php',
        JSON.stringify(loginData),
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        toast.success('🎮 Login Successful! Welcome back!', {
          position: 'top-center',
          autoClose: 3000,
        });

        const userData = {
          name: response.data.username || loginData.username,
          avatar: response.data.avatar || null,
        };

        onSuccess(userData); // Pass data to Header.jsx
      } else {
        toast.error(response.data.message || '⚠️ Login Failed. Please try again.', {
          position: 'top-center',
        });
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error(
        error.response?.data?.message || '❌ Something went wrong. Please try again later.',
        {
          position: 'top-center',
        }
      );
    }
  };

  // Handle registration submission with validations and OTP verification
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    // Validate username before registration
    if (!isValidUsername(registerData.username)) {
      toast.error('⚠️ Invalid username. No spaces or special characters allowed.', {
        position: 'top-center',
      });
      return;
    }

    if (!isOtpVerified) {
      toast.error('⚠️ Please verify your OTP before proceeding.', {
        position: 'top-center',
      });
      return;
    }

    try {
      const response = await axios.post(
        'https://themrgamer.com/api/register.php',
        JSON.stringify(registerData),
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        toast.success('✅ Registration Successful! You can now log in.', {
          position: 'top-center',
          autoClose: 3000,
        });
      } else {
        toast.error(response.data.message || '⚠️ Registration Failed. Please try again.', {
          position: 'top-center',
        });
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error(
        error.response?.data?.message || '❌ Something went wrong. Please try again later.',
        {
          position: 'top-center',
        }
      );
    }
  };

  return (
    <div className="flex justify-center items-center w-screen h-screen bg-gray-900 fixed top-0 left-0 z-50">
      <div className="relative w-full max-w-2xl h-full flex justify-center items-center">
      <button 
    className="absolute top-4 right-4 text-white hover:bg-red-700 p-2 rounded-full"
    onClick={onClose}
  >
    ✖
  </button>
        <div className={`wrapper ${isActive ? 'active' : ''}`}>
          <span className="bg-animate"></span>
          <span className="bg-animate2"></span>
          

          {/* Login Form */}
          <div className="form-box login">
            <h2 className="animation" style={{ '--i': 0, '--j': 21 }}>
              Login
            </h2>
            <form onSubmit={handleLoginSubmit}>
              <div className="input-box animation" style={{ '--i': 1, '--j': 22 }}>
                <input
                  type="text"
                  name="username"
                  id="login-username"
                  required
                  value={loginData.username}
                  onChange={handleLoginChange}
                />
                <label htmlFor="login-username">Username</label>
              </div>
              <div className="input-box animation" style={{ '--i': 2, '--j': 23 }}>
                <input
                  type="password"
                  name="password"
                  id="login-password"
                  required
                  value={loginData.password}
                  onChange={handleLoginChange}
                />
                <label htmlFor="login-password">Password</label>
              </div>
              <button type="submit" className="btn animation" style={{ '--i': 3, '--j': 24 }}>
                Login
              </button>
              <div className="logreg-link animation" style={{ '--i': 4, '--j': 25 }}>
                <p>
                  Don't have an account?{' '}
                  <a href="#" className="register-link" onClick={toggleForm}>
                    Sign Up
                  </a>
                </p>
              </div>
            </form>
          </div>
          <div className="info-text login">
            <h2 className="animation" style={{ '--i': 0, '--j': 20 }}>
              Welcome Back!
            </h2>
          </div>

          {/* Register Form */}
          <div className="form-box register">
            <h2 className="animation" style={{ '--i': 17, '--j': 0 }}>
              Sign Up
            </h2>
            <form onSubmit={handleRegisterSubmit}>
              <div className="input-box animation" style={{ '--i': 18, '--j': 1 }}>
                <input
                  type="text"
                  name="username"
                  id="register-username"
                  required
                  value={registerData.username}
                  onChange={handleRegisterChange}
                />
                <label htmlFor="register-username">Username</label>
              </div>
              <div className="input-box animation" style={{ '--i': 19, '--j': 2 }}>
                <input
                  type="email"
                  name="email"
                  id="register-email"
                  required
                  value={registerData.email}
                  onChange={handleRegisterChange}
                />
                <label htmlFor="register-email">Email</label>
                {!isOtpSent && (
                  <button onClick={sendOtp} className="btn mt-2" type="button">
                    Send OTP
                  </button>
                )}
              </div>

              {isOtpSent && !isOtpVerified && (
                <div className="input-box animation" style={{ '--i': 20, '--j': 3 }}>
                  <input
                    type="text"
                    name="otp"
                    id="otp"
                    required
                    value={otp}
                    onChange={handleOtpChange}
                  />
                  <label htmlFor="otp">Enter OTP</label>
                  <button onClick={verifyOtp} className="btn mt-2" type="button">
                    Verify OTP
                  </button>
                </div>
              )}
              <br />
              <div className="input-box animation" style={{ '--i': 21, '--j': 4 }}>
                <input
                  type="password"
                  name="password"
                  id="register-password"
                  required
                  value={registerData.password}
                  onChange={handleRegisterChange}
                />
                <label htmlFor="register-password">Password</label>
              </div>
              <button type="submit" className="btn animation" style={{ '--i': 22, '--j': 5 }}>
                Sign Up
              </button>
              <div className="logreg-link animation" style={{ '--i': 23, '--j': 6 }}>
                <p>
                  Already have an account?{' '}
                  <a href="#" className="login-link" onClick={toggleForm}>
                    Log In
                  </a>
                </p>
              </div>
            </form>
          </div>
          <div className="info-text register">
            <h2 className="animation" style={{ '--i': 17, '--j': 0 }}>
              Game ON!
            </h2>
            <p className="animation" style={{ '--i': 18, '--j': 1 }}>
              Enjoy browser gameplay
            </p>
          </div>
        </div>
      </div>

      {/* Toast Container for Notifications */}
      <ToastContainer />
    </div>
  );
};

export default LoginForm;
