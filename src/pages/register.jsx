import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import users from './users';

export default function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState(0);
    const navigate = useNavigate();

    function handleUsername(e) {
        setUsername(e.target.value);
    }

    function handleEmail(e) {
        setEmail(e.target.value);
    }

    function handlePassword(e) {
        const value = e.target.value;
        setPassword(value);
        let strength = 0;
        if (value.length > 0) strength += 25;
        if (/[A-Z]/.test(value)) strength += 25;
        if (/[0-9]/.test(value)) strength += 25;
        if (/[^A-Za-z0-9]/.test(value)) strength += 25;
        setPasswordStrength(strength);
    }

    function handleConfirmPassword(e) {
        setConfirmPassword(e.target.value);
    }

    function handleRegister() {
        if (!username.trim() || !email.trim() || !password.trim()) {
            setError('Please fill in all fields');
            return;
        }
        
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        
        setLoading(true);
        setError(null);

        // Simulate API call
        setTimeout(() => {
            try {
                const userExists = users.find(item => 
                    item.username === username || item.email === email
                );
                
                if (userExists) {
                    setError('Username or email already exists');
                    setLoading(false);
                    return;
                }
                
                const userInfo = {
                    username: username,
                    email: email,
                    password: password,
                    joined: new Date().toISOString()
                };
                
                // In a real app, you would send this to your backend
                console.log('Registered user:', userInfo);
                
                localStorage.setItem('token', 'authenticated');
                localStorage.setItem('username', username);
                
                setEmail('');
                setPassword('');
                setConfirmPassword('');
                setUsername('');
                
                navigate('/Adder');
            } catch (error) {
                setError('Registration failed. Please try again.');
            } finally {
                setLoading(false);
            }
        }, 2000);
    }

    if (error) {
        setTimeout(() => {
            setError(null);
        }, 4000);
    }

    return (
        <div className="register">
            <div className="card-container">
                <h2>Join Nexus</h2>
                <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.7)' }}>
                    Create your account and start sharing
                </p>
                
                {error && <h4 className="error">{error}</h4>}
                
                <div className="input-group">
                    <input 
                        type="text" 
                        placeholder="Username" 
                        value={username} 
                        onChange={handleUsername}
                        disabled={loading}
                    />
                    <label>Username</label>
                </div>
                
                <div className="input-group">
                    <input 
                        type="email" 
                        placeholder="Email" 
                        value={email} 
                        onChange={handleEmail}
                        disabled={loading}
                    />
                    <label>Email</label>
                </div>
                
                <div className="input-group">
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={handlePassword}
                        disabled={loading}
                    />
                    <label>Password</label>
                </div>
                
                {password.length > 0 && (
                    <div className="password-strength" style={{
                        '--strength': `${passwordStrength}%`
                    }}></div>
                )}
                
                <div className="input-group">
                    <input 
                        type="password" 
                        placeholder="Confirm Password" 
                        value={confirmPassword} 
                        onChange={handleConfirmPassword}
                        disabled={loading}
                    />
                    <label>Confirm Password</label>
                </div>
                
                <div className="checkbox-group">
                    <input type="checkbox" id="terms" required />
                    <label htmlFor="terms">
                        I agree to the Terms of Service and Privacy Policy
                    </label>
                </div>
                
                <button 
                    onClick={handleRegister} 
                    disabled={loading}
                    className={loading ? 'loading' : ''}
                >
                    {loading ? '' : 'Create Account'}
                </button>
                
                <p style={{ marginTop: '1.5rem' }}>
                    Already have an account? <Link to='/Login'>Sign In</Link>
                </p>
                
                <div style={{ 
                    display: 'flex', 
                    gap: '1rem', 
                    marginTop: '2rem',
                    justifyContent: 'center' 
                }}>
                </div>
            </div>
        </div>
    );
}