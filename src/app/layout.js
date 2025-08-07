import "./globals.css";
import React from "react";
import Header from "../components/Header/Header";
import produtos from "./data/products";


export const metadata = {
  title: "Atividade Revisão Front-End",
  description: "Revisão de conceitos de Front-End",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <Header totalProducts={produtos.length} />
        {children}
      </body>
    </html>
  );
}
