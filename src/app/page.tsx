import Hero from '../components/Hero';
import Updates from '../components/Updates';
import { NextAndFromYou, PageCards } from '../components/shared';

export default function Home() {
  return (
    <>
      <Hero />
      <Updates />
      <PageCards />
      <NextAndFromYou />
    </>
  );
}
