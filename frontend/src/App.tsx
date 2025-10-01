import React from 'react';
import { Router } from '@tanstack/react-router';
import { ChakraProvider } from '@chakra-ui/react';
import { routes } from './routes';

const App = () => {
  return (
    <ChakraProvider>
      <Router routes={routes} />
    </ChakraProvider>
  );
};

export default App;