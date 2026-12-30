import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { clientePrivado } from "@/modulos/sessao/sessao";
import type { Imagem, Origem } from "./anexos";

export function Previa({
  arquivo,
  descricao,
}: {
  arquivo: Blob;
  descricao: string;
}) {
  const [url, definir] = useState("");
  useEffect(() => {
    const temporaria = URL.createObjectURL(arquivo);
    definir(temporaria);
    return () => URL.revokeObjectURL(temporaria);
  }, [arquivo]);
  return url ? (
    <img
      className="max-h-80 rounded-xl object-contain"
      src={url}
      alt={descricao}
    />
  ) : null;
}
function FotoAutorizada({ foto }: { foto: Imagem }) {
  const { data, isError, isFetching } = useQuery({
    queryKey: ["foto", foto.id],
    gcTime: 0,
    queryFn: async ({ signal }) => {
      const { data } = await clientePrivado().GET("/api/v1/imagens/{pk}/", {
        params: { path: { pk: foto.id } },
        parseAs: "blob",
        cache: "no-store",
        signal,
      });
      if (data?.type !== "image/jpeg") throw new Error("Imagem indisponível");
      return data;
    },
  });
  if (isError) return <p role="alert">Imagem indisponível.</p>;
  if (!data || isFetching) return <span role="status">Carregando foto…</span>;
  return <Previa arquivo={data} descricao={foto.legenda || "Foto anexada"} />;
}
export function Galeria({ origem, id }: { origem: Origem; id: number }) {
  const fotos = useQueryClient().getQueryData<Imagem[]>(["anexos", origem, id]);
  return (
    fotos?.map((foto) => <FotoAutorizada key={foto.id} foto={foto} />) ?? null
  );
}
