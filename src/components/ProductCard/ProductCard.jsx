import styles from './ProductCard.module.css';
import Image from 'next/image';

export default function ProductCard({ image, category, name, price, description, avaliation, stars }) {
    return (
    <div className={styles.card}>
        <div className={styles.container}>
            <div className={styles.image}>
                <Image 
                    src={image}
                    alt={category}
                    width={200}
                    height={200}
                    className={styles.imageProduct}
                />
            </div>
            <div className={styles.title}>{name}</div>
            <div className={styles.preco}>{price}</div>
            <div className={styles.description}>{description}</div>
            <div className={styles.rating}>
                <span className={styles.stars}>{"★".repeat(stars)}</span>
                <span>({avaliation}) - {avaliation} avaliações</span>
            </div>
        </div>
    </div>
    );

}