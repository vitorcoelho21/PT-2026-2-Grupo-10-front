"use client";

import { useEffect, useState } from "react";

import CarrosselProdutos from "@/components/loja/CarrosselProdutos";
import { getAvaliacoesProduto, getProdutos } from "@/services/produtoService";
import { Produto } from "@/types/produto";

interface ProdutoComNota {
  produto: Produto;
  media: number;
  total: number;
}

// Média das notas de cada produto da loja (o GET /products não traz isso)
async function carregarNotas(produtos: Produto[]): Promise<ProdutoComNota[]> {
  return Promise.all(
    produtos.map(async (produto) => {
      const avaliacoes = await getAvaliacoesProduto(produto.id).catch(() => []);
      const total = avaliacoes.length;
      const media = total ? avaliacoes.reduce((soma, a) => soma + a.nota, 0) / total : 0;
      return { produto, media, total };
    })
  );
}

// Carrosséis da página da loja: melhor avaliados e todos os produtos dela
export default function ProdutosDaLoja({ lojaId, nomeLoja }: { lojaId: number; nomeLoja: string }) {
  const [produtos, setProdutos] = useState<Produto[] | null>(null);
  const [melhores, setMelhores] = useState<Produto[]>([]);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    let ativo = true;

    getProdutos({ lojaId })
      .then(async (lista) => {
        if (!ativo) return;
        setProdutos(lista);

        const comNota = await carregarNotas(lista);
        if (!ativo) return;
        // Só entram produtos com avaliação: maior média primeiro, depois mais avaliações
        setMelhores(
          comNota
            .filter((p) => p.total > 0)
            .sort((a, b) => b.media - a.media || b.total - a.total)
            .map((p) => p.produto)
        );
      })
      .catch(() => {
        if (ativo) setErro(true);
      });

    return () => {
      ativo = false;
    };
  }, [lojaId]);

  if (erro) {
    return (
      <p className="w-fit rounded-xl bg-red-500/10 px-4 py-2 text-sm text-red-600">
        Não foi possível carregar os produtos da loja.
      </p>
    );
  }

  if (!produtos) return <p className="text-sm text-gray-600">Carregando produtos...</p>;

  if (produtos.length === 0) {
    return (
      <p className="rounded-3xl bg-white px-6 py-10 text-center text-gray-600">
        Esta loja ainda não tem produtos.
      </p>
    );
  }

  return (
    <>
      <CarrosselProdutos subtitulo="melhor avaliados" produtos={melhores} />
      <CarrosselProdutos subtitulo={`de ${nomeLoja.toLowerCase()}`} produtos={produtos} />
    </>
  );
}
