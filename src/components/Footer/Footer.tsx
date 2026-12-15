import styles from "./Footer.module.scss";

const { footer, inner, link } = styles;

const Footer = () => {
    return (
        <footer className={footer}>
            <div className={inner}>
                <p>
                    <em>Timbang</em> is Filipino for weight and balance.
                </p>
                <p>
                    Nutrition data:{" "}
                    <a
                        href="https://fdc.nal.usda.gov/"
                        className={link}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        USDA FoodData Central
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
