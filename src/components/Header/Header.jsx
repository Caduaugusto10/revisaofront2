"use client"
import React from 'react';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header({ totalProducts }) {
    return (
        <div className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logoContainer}>
                    <Image 
                        src="/logoo.png"
                        alt="Caduzada Eletrônicos Logo"
                        width={80}
                        height={80}
                        className={styles.logo}
                    />
                    <div className={styles.titleContainer}>
                        <h1>🛒 Caduzada Eletrônicos</h1>
                        <p>Os melhores produtos com os melhores preços!</p>
                    </div>
                </div>
                <p>📊 Total de produtos: {totalProducts}</p>
            </div>
        </div>
    )
}
