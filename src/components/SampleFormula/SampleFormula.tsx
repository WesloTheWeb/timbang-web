"use client"; // tab state needs useState, so this card is a client component

import { useState } from "react";
import { sampleFormulas } from "@/config";
import styles from "./SampleFormula.module.scss";

const { card, tabs, tab, tabActive, target, price, priceUnit, bar, list, row, swatch, name, amount, summary, note } = styles;

const formatPrice = (value: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const SampleFormula = () => {
    const [activeId, setActiveId] = useState(sampleFormulas[0].id);

    // Derived on every render; no useMemo needed (React Compiler is on).
    const formula = sampleFormulas.find(({ id }) => id === activeId) ?? sampleFormulas[0];
    const total = formula.ingredients.reduce((sum, { price }) => sum + price, 0);

    return (
        <div className={card}>
            <div className={tabs}>
                {sampleFormulas.map(({ id, label }) => (
                    <button
                        key={id}
                        type="button"
                        className={id === activeId ? `${tab} ${tabActive}` : tab}
                        aria-pressed={id === activeId}
                        onClick={() => setActiveId(id)}
                    >
                        {label}
                    </button>
                ))}
            </div>

            <p className={target}>{formula.target}</p>
            <p className={price}>
                {formatPrice(total)} <span className={priceUnit}>per serving</span>
            </p>

            {/* Segment width is proportional to grams via flex-grow. */}
            <div className={bar} aria-hidden="true">
                {formula.ingredients.map(({ name, grams, tone }) => (
                    <span key={name} className={styles[tone]} style={{ flexGrow: grams }} />
                ))}
            </div>

            <ul className={list}>
                {formula.ingredients.map((ingredient) => (
                    <li key={ingredient.name} className={row}>
                        <span className={`${swatch} ${styles[ingredient.tone]}`} />
                        <span className={name}>{ingredient.name}</span>
                        <span className={amount}>{ingredient.grams} g</span>
                        <span className={amount}>{formatPrice(ingredient.price)}</span>
                    </li>
                ))}
            </ul>

            <p className={summary}>{formula.summary}</p>
            <p className={note}>Example with sample prices.</p>
        </div>
    );
};

export default SampleFormula;
