import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { SignupForm } from '../components/SignupForm';
import { useSignup } from '../api/auth';

const SignupRoute = () => {
    const navigate = useNavigate();
    const { mutate: signup } = useSignup();
    const [error, setError] = useState('');

    const handleSignup = async (data) => {
        try {
            await signup(data);
            navigate('/login');
        } catch (err) {
            setError('Signup failed. Please try again.');
        }
    };

    return (
        <div>
            <h1>Sign Up</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <SignupForm onSubmit={handleSignup} />
        </div>
    );
};

export default SignupRoute;