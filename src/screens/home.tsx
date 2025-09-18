import { EnergyLevelView, Header } from '@/components/home';
import { Screen } from '@/ui';
import React from 'react';

export const Home = () => {
  return (
    <Screen>
      <Header />
      <EnergyLevelView />
    </Screen>
  );
};
