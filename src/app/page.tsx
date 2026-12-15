import Hero from "@/components/Hero/Hero";
import FeatureGrid from "@/components/FeatureGrid/FeatureGrid";
import { howItWorksSteps, useCases } from "@/config";
import styles from "./page.module.scss";

const { page } = styles;

export default function Home() {
  return (
    <main className={page}>
      <Hero />
      <FeatureGrid id="how-it-works" heading="How it works" items={howItWorksSteps} numbered />
      <FeatureGrid heading="What it’s for" items={useCases} />
    </main>
  );
}
