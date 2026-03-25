import Hero from '../components/home/Hero';
import ProblemSolution from '../components/home/ProblemSolution';
import TrinityCards from '../components/home/TrinityCards';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <ProblemSolution />
      <TrinityCards />
    </div>
  );
}
