import type { Destino } from "../types/Destino";

// Imagens locais WebP, redimensionadas e comprimidas para a Tarefa 32.
export const destinos: Destino[] = [
  {
    id: 1,
    nome: "Rio de Janeiro",
    pais: "Brasil",
    imagem: "/destinos/rio.webp",
    descricao:
      "Praias famosas, montanhas impressionantes e o Cristo Redentor. Uma cidade que reúne natureza, cultura e alegria."
  },
  {
    id: 2,
    nome: "Paris",
    pais: "França",
    imagem: "/destinos/paris.webp",
    descricao:
      "Conheça a Torre Eiffel, os museus, a arquitetura histórica e os encantadores cafés da capital francesa."
  },
  {
    id: 3,
    nome: "Kyoto",
    pais: "Japão",
    imagem: "/destinos/kyoto.webp",
    descricao:
      "Explore templos tradicionais, jardins japoneses e a rica herança cultural de uma das cidades mais bonitas do Japão."
  },
  {
    id: 4,
    nome: "Roma",
    pais: "Itália",
    imagem: "/destinos/roma.webp",
    descricao:
      "Viaje pela história conhecendo o Coliseu, as praças, os monumentos e a gastronomia italiana."
  }
];
