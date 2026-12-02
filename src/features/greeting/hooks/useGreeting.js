import { useState } from 'react';

export function useGreeting() {
  const [name, setName] = useState('');

  return {
    name,
    greet: () => setName('Safeer'),
  };
}
