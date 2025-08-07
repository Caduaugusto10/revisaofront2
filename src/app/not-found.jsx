import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './not-found.module.css';

export default function NotFound() {
	return (
		<div className={styles.container}>
			<div className={styles.content}>
				<div className={styles.imageContainer}>
					<Image
						src="https://lojaintegrada.com.br/hub/wp-content/uploads/2023/05/erro-404-4.webp"
						alt="Página não encontrada"
						width={300}
						height={300}
						className={styles.image}
					/>
				</div>

				<div className={styles.textContainer}>
					<h1 className={styles.title}>404</h1>
					<h2 className={styles.subtitle}>Oops! Página não encontrada</h2>
					<p className={styles.description}>
						A página que você está procurando não existe. Volte para conhecer nossos produtos!
					</p>

					<div className={styles.actions}>
						<Link href="/" className={styles.button}>
							🏠 Voltar para Home
						</Link>
					</div>
				</div>
			</div>	
		</div>
	);
}
