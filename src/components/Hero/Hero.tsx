import { TIMBANG_REPO } from "@/config";
import SampleFormula from "@/components/SampleFormula/SampleFormula";
import styles from "./Hero.module.scss";

const { hero, copy, status, title, lede, actions, primaryButton, secondaryButton } = styles;

const Hero = () => {
    return (
        <section className={hero}>
            <div className={copy}>
                <h1 className={title}>Hit your macros for the least money.</h1>
                <p className={lede}>
                    Set your nutrition targets. Timbang works out how many grams of each food
                    in your pantry will meet them at the lowest cost.
                </p>
                <div className={actions}>
                    <a href="#how-it-works" className={primaryButton}>
                        See how it works
                    </a>
                    <a
                        href={TIMBANG_REPO}
                        className={secondaryButton}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View on GitHub
                    </a>
                </div>
            </div>
            <SampleFormula />
        </section>
    );
};

export default Hero;
