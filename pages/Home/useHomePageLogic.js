import { useState } from 'react';

export const useHomePageLogic = () => {
  const [data, setData] = useState({ title: 'Hello, Modular Next.js!' });

  const handleAction = () => {
    alert('Button Clicked!');
  };

  return { data, handleAction };
};
