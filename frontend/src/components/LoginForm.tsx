import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/router';
import { Input, Button, Box, FormControl, FormLabel } from '@chakra-ui/react';
import { login } from '../api/auth';

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const mutation = useMutation(login, {
        onSuccess: () => {
            // Redirect to the dashboard or home page after successful login
            navigate('/dashboard');
        },
        onError: (error) => {
            // Handle error (e.g., show a notification)
            console.error('Login failed:', error);
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate({ username, password });
    };

    return (
        <Box width="300px" margin="auto" mt="100px">
            <form onSubmit={handleSubmit}>
                <FormControl isRequired>
                    <FormLabel>Username</FormLabel>
                    <Input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </FormControl>
                <FormControl isRequired mt={4}>
                    <FormLabel>Password</FormLabel>
                    <Input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </FormControl>
                <Button
                    mt={4}
                    colorScheme="teal"
                    isLoading={mutation.isLoading}
                    type="submit"
                >
                    Login
                </Button>
                <Button
                    mt={4}
                    colorScheme="blue"
                    onClick={() => navigate('/signup')}
                    ml={4}
                >
                    Sign Up
                </Button>
            </form>
        </Box>
    );
};

export default LoginForm;