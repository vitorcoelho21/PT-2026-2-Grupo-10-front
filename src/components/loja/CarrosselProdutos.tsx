"use client";

import { useState } from "react";

import CardProduto from "@/components/produtos/CardProduto";
import { Produto } from "@/types/produto";

interface CarrosselProdutosProps {
  subtitulo: string; // Ex.: "melhor avaliados" → "Produtos melhor avaliados"
  produtos: Produto[];
}

// Linha de produtos com rolagem horizontal. "ver mais" abre todos em grade.
export default function CarrosselProdutos({ subtitulo, produtos }: CarrosselProdutosProps) {
  const [expandido, setExpandido] = useState(false);

  if (produtos.length === 0) return null;

  return (
    <section className="mb-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-3xl font-medium text-black md:text-4xl">
          Produtos <span className="text-sm font-medium md:text-base">{subtitulo}</span>
        </h2>
        <button
          type="button"
          onClick={() => setExpandido((v) => !v)}
          className="shrink-0 text-sm font-medium text-[#6A38F3] hover:underline"
        >
          {expandido ? "ver menos" : "ver mais"}
        </button>
      </div>

      {expandido ? (
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {produtos.map((produto) => (
            <li key={produto.id}>
              <CardProduto produto={produto} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="-mx-4 flex snap-x scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 md:-mx-16 md:scroll-px-16 md:px-16">
          {produtos.map((produto) => (
            <li key={produto.id} className="w-48 shrink-0 snap-start md:w-60">
              <CardProduto produto={produto} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
