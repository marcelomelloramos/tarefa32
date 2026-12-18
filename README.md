# Tarefa 32 - Otimização de Performance | Rota Mundo

Projeto desenvolvido para a atividade de performance do curso **EBAC Full Stack**. A aplicação é uma evolução da **Tarefa 22 (Portal de Viagens)**, com páginas `/` e `/destinos`, criada com **Next.js 16, React e TypeScript**.

## Objetivo

Medir o desempenho inicial, identificar gargalos no Lighthouse, aplicar otimizações justificadas e comparar **resultados reais antes e depois**. A Tarefa 22 original foi preservada; este repositório contém uma cópia otimizada.

## Como executar

```bash
npm ci
npm run build
npm run start
```

Abra `http://localhost:3000/destinos` (ou a porta indicada pelo terminal). Para usar outra porta:

```bash
npm run start -- -p 3001
```

O Next.js minifica HTML, JavaScript e CSS durante o build de produção. **Não utilize `npm run dev` para comparar performance**.

## Metodologia de medição

- Ferramenta: Chrome DevTools / **Lighthouse 13.6.0**.
- Data dos relatórios: **18/12/2026**.
- Configuração: **Mobile**, modo **Navigation**, página `/destinos`.
- Versão original: `http://localhost:3000/destinos`.
- Versão otimizada: `http://localhost:3001/destinos`.
- Medições realizadas após `npm run build` e `npm run start`.
- Os arquivos HTML originais do Lighthouse foram preservados em `relatorios/`.

## Diagnóstico inicial

O relatório inicial identificou:

1. Fotografias de destinos com oportunidade estimada de redução de **115 KiB**.
2. Imagem do Rio de Janeiro, elemento **LCP**, carregada com `loading="lazy"` e sem prioridade alta.
3. Recursos CSS de bloqueio de renderização, com economia potencial estimada de **150 ms**.
4. Cerca de **30 KiB** de JavaScript potencialmente não utilizado.
5. Textos verdes com contraste insuficiente sobre fundo branco (Acessibilidade **95/100**).

> Os tamanhos potenciais mostrados pelo Lighthouse são **oportunidades estimadas**, não reduções já realizadas.

## Melhorias aplicadas

### Imagens e LCP

- Substituição das URLs externas do Unsplash por **arquivos locais `.webp`**, redimensionados e comprimidos.
- Armazenamento em `public/destinos/`: `rio.webp`, `paris.webp`, `kyoto.webp` e `roma.webp`.
- Uso de `next/image` com `sizes` responsivo.
- Imagem LCP do Rio com `loading="eager"` e `fetchPriority="high"`.
- Demais imagens com `loading="lazy"`.
- Remoção da configuração de host remoto de imagens do `next.config.ts`.
- Auditoria de descoberta da imagem LCP passou de falha para aprovação.

### CSS, JavaScript e acessibilidade

- Ajuste do verde dos rótulos de `#0d9488` para `#0f766e`, aumentando o contraste.
- Revisão dos CSS Modules sem introduzir bibliotecas adicionais.
- Minificação de CSS e JavaScript realizada automaticamente pelo build de produção do Next.js; o projeto já não apresentava alertas de arquivos não minificados no relatório inicial.
- Evitamos instalar bibliotecas pesadas desnecessárias. **Não atribuímos ao projeto uma remoção de JS não utilizado que não foi realizada.**

## Resultado Lighthouse: antes e depois

| Categoria (0–100) | Antes | Depois | Diferença |
| --- | ---: | ---: | ---: |
| Performance | **95** | **96** | +1 ponto |
| Acessibilidade | **95** | **100** | +5 pontos |
| Boas práticas | 100 | 100 | Estável |
| SEO | 100 | 100 | Estável |

| Métrica | Antes (valor real) | Depois (valor real) | Mudança |
| --- | ---: | ---: | ---: |
| First Contentful Paint (FCP) | **1,325 s** | **0,938 s** | -0,387 s (29.2%) |
| Largest Contentful Paint (LCP) | **2,771 s** | **2,749 s** | -0,022 s |
| Total Blocking Time (TBT) | **72,5 ms** | **41,5 ms** | -31 ms |
| Cumulative Layout Shift (CLS) | **0** | **0** | Estável |
| Speed Index | **2,825 s** | **0,938 s** | -1,887 s (66.8%) |

**Principal melhoria:** a página exibiu o conteúdo visual mais cedo, com queda importante de Speed Index e FCP. **O LCP manteve-se praticamente igual**: a redução observada foi de somente ~22 ms, apesar da prioridade alta aplicada à primeira imagem.

### Oportunidades ainda abertas

O segundo Lighthouse ainda apontou economia potencial de aproximadamente **108 KiB nas imagens** (contra 115 KiB antes), além de alertas de recursos bloqueantes e JS não utilizado. A estimativa de JS não utilizado **não melhorou** entre as execuções (30 KiB antes; 55 KiB depois). Esses números não devem ser confundidos com ganhos obtidos.

**Ressalva metodológica:** cada versão foi medida uma única vez, em portas locais diferentes, nas mesmas categorias e perfil Mobile. Variações do ambiente de teste podem contribuir para os resultados. Um estudo mais robusto repetiria os testes e utilizaria as medianas.

## Relatórios anexados

- [`relatorios/relatorio-antes.pdf`](relatorios/relatorio-antes.pdf) — resumo da medição original.
- [`relatorios/relatorio-depois.pdf`](relatorios/relatorio-depois.pdf) — resumo da versão otimizada.
- [`relatorios/comparativo-lighthouse.pdf`](relatorios/comparativo-lighthouse.pdf) — comparação técnica e interpretação.
- [`relatorios/lighthouse-antes.html`](relatorios/lighthouse-antes.html) — **relatório HTML original completo do Lighthouse**.
- [`relatorios/lighthouse-depois.html`](relatorios/lighthouse-depois.html) — **relatório HTML completo após otimizações**.

## Estrutura relevante

```text
portal-otimizado/
├── public/destinos/
│   ├── rio.webp
│   ├── paris.webp
│   ├── kyoto.webp
│   └── roma.webp
├── src/
│   ├── app/
│   ├── components/
│   └── data/destinos.ts
├── relatorios/
│   ├── relatorio-antes.pdf
│   ├── relatorio-depois.pdf
│   ├── comparativo-lighthouse.pdf
│   ├── lighthouse-antes.html
│   └── lighthouse-depois.html
├── next.config.ts
└── package.json
```

## Projeto original e entrega

- Projeto original: https://github.com/marcelomelloramos/tarefa22
- Repositório da versão otimizada: `https://github.com/marcelomelloramos/tarefa32` (**endereço a confirmar após publicação**).

**Autor:** Marcelo Mello Ramos  
**Curso:** EBAC - Full Stack.
