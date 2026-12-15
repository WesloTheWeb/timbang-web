import { FeatureInterface } from "@/interfaces";
import styles from "./FeatureGrid.module.scss";

const { section, inner, heading, grid, itemTitle, number, description } = styles;

interface FeatureGridProps {
    id?: string;
    heading: string;
    items: FeatureInterface[];
    numbered?: boolean;
}

// Shared by "How it works" (numbered) and "What it's for".
const FeatureGrid = ({ id, heading: headingText, items, numbered = false }: FeatureGridProps) => {
    return (
        <section id={id} className={section}>
            <div className={inner}>
                <h2 className={heading}>{headingText}</h2>
                <div className={grid}>
                    {items.map(({ title, description: text }, index) => (
                        <div key={title}>
                            <h3 className={itemTitle}>
                                {numbered && <span className={number}>{index + 1}</span>}
                                {title}
                            </h3>
                            <p className={description}>{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureGrid;
