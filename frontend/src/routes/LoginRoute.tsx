import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { LoginForm } from '../components/LoginForm';
import { useLogin } from '../api/auth';

const LoginRoute = () => {
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { mutate: login } = useLogin();

    const handleLogin = async (username, password) => {
        try {
            await login({ username, password });
            navigate('/dashboard'); // Redirect to dashboard or another route after successful login
        } catch (err) {
            setError('Invalid username or password');
        }
    };

    return (
        <div>
            <h1>Login</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <LoginForm onSubmit={handleLogin} />
            <button onClick={() => navigate('/signup')}>Sign Up</button>
        </div>
    );
};

export default LoginRoute;