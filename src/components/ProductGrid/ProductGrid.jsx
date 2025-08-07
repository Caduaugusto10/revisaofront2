import styles from './ProductGrid.module.css';
import ProductCard from '../ProductCard/ProductCard';
import produtos from '../../app/data/products';

export default function ProductGrid() {
    return (
        <div className={styles.grid}>
            {produtos.map((produto) => (
                <ProductCard
                    key={produto.id}
                    image={produto.image}
                    category={produto.category}
                    name={produto.name}
                    price={produto.price}
                    description={produto.description}
                    avaliation={produto.avaliation}
                    stars={produto.stars}
                />
            ))}
        </div>
    );
}
