import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { signup } from '../api/auth';
import { Button, FormControl, FormLabel, Input, VStack } from '@chakra-ui/react';

const SignupForm: React.FC = () => {
    const [username, setUsername] = useState('');
    const [fullName, setFullName] = useState('');
    const [password, setPassword] = useState('');

    const mutation = useMutation(signup, {
        onSuccess: () => {
            // Handle successful signup (e.g., redirect or show a success message)
        },
        onError: (error) => {
            // Handle error (e.g., show an error message)
            console.error(error);
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        mutation.mutate({ username, fullName, password });
    };

    return (
        <VStack spacing={4} as="form" onSubmit={handleSubmit}>
            <FormControl isRequired>
                <FormLabel>Username</FormLabel>
                <Input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </FormControl>
            <FormControl isRequired>
                <FormLabel>Full Name</FormLabel>
                <Input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                />
            </FormControl>
            <FormControl isRequired>
                <FormLabel>Password</FormLabel>
                <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </FormControl>
            <Button type="submit" colorScheme="teal" isLoading={mutation.isLoading}>
                Sign Up
            </Button>
        </VStack>
    );
};

export default SignupForm;