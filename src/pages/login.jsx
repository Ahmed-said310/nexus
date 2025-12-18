import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import users from "./users";

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState(0);
    const navigate = useNavigate();

    function handleUsername(e) {
        setUsername(e.target.value);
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

    async function handleLogin() {
        if (!username.trim() || !password.trim()) {
            setError('Please fill in all fields');
            return;
        }
        
        setLoading(true);
        setError(null);
        setTimeout(() => {
            try {
                const user = users.find(item => 
                    item.username === username && item.password === password
                );
                
                if (user) {
                    localStorage.setItem('token', 'authenticated');
                    localStorage.setItem('username', username);
                    navigate('/Adder');
                } else {
                    setError('Invalid username or password');
                }
            } catch (error) {
                setError('An error occurred. Please try again.');
            } finally {
                setLoading(false);
            }
        }, 1500);
    }

    if (error) {
        setTimeout(() => {
            setError(null);
        }, 4000);
    }

    return (
        <div className="login">
            <div className="card-container">
                <h2>Welcome Back</h2>
                <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.7)' }}>
                    Sign in to continue to Nexus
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
                
                <button 
                    onClick={handleLogin} 
                    disabled={loading}
                    className={loading ? 'loading' : ''}
                >
                    {loading ? '' : 'Sign In'}
                </button>
                
                <div className="checkbox-group">
                    <input type="checkbox" id="remember" />
                    <label htmlFor="remember">Remember me</label>
                </div>
                
                <p style={{ marginTop: '1.5rem' }}>
                    Don't have an account? <Link to='/register'>Create Account</Link>
                </p>
                
                <p style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '2rem' }}>
                    By signing in, you agree to our Terms & Privacy Policy
                </p>
            </div>
        </div>
    );
}