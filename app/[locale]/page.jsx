import { Hero } from '@/components/home/hero';
import { Section_2 } from '@/components/home/Section_2';
import { Section_3 } from '@/components/home/Section_3';
import { Section_4 } from '@/components/home/Section_4';
import { Section_5 } from '@/components/home/Section_5';
import { Section_6 } from '@/components/home/Section_6';
import { Section_7 } from '@/components/home/Section_7';
import { Section_8 } from '@/components/home/Section_8';
import { Section_9 } from '@/components/home/Section_9';
import { Section_10 } from '@/components/home/Section_10';
import { CtaBanner } from '@/components/home/CtaBanner';

export default function Home() {
  return (
    <>
      <Hero />
      <Section_2 />
      <Section_4 />
      <Section_7 />
      <Section_3 />
      <Section_9 />
      <Section_5 />
      <Section_6 />
      <Section_8 />
      <Section_10 />
      <CtaBanner />
    </>
  );
}
