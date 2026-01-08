import React from 'react';
import PageComponent from './PageComponent';
import { useHomePageLogic } from './useHomePageLogic';

const HomePage = () => {
  const { data, handleAction } = useHomePageLogic();

  return <PageComponent data={data} handleAction={handleAction} />;
};

export default HomePage;
