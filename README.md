# Czanix Boilerplate: Astro + Tailwind V4 + React

[![Astro](https://img.shields.io/badge/Astro-5.0-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-V4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)

Fundação de altíssima performance para Landing Pages e Marketing Sites. Projetada para cravar **100/100 no Google Lighthouse** utilizando *Island Architecture* (Zero JS por padrão).

Este boilerplate segue rigorosamente o padrão **Czanix Olympus Tier (Top 0.01%)**.

## 🚀 Setup One-Click

1. Instale as dependências:
```bash
npm install
```
2. Rode o servidor de desenvolvimento:
```bash
npm run dev
```

## 🏗️ Arquitetura (Island Architecture)
Astro entrega HTML puro. Componentes React (`src/components/`) só são renderizados interativamente se você usar a diretiva `client:load` ou `client:visible`. Isso significa que o site carrega instantaneamente, mesmo em redes 3G, e apenas as áreas necessárias rodam JavaScript (ex: menus, modais, animações complexas com Framer Motion).

## 📐 Architecture Decision Records (ADRs) Aplicáveis

Para manter a consistência com o ecossistema Czanix:
- **Clean Architecture Frontend:** Separação estrita entre Componentes de UI (Astro/React) e Lógica de Negócio (Hooks/Utils).
- **Estilização com Tailwind V4:** Sem necessidade de configuração extra, usa a engine nativa CSS do Tailwind V4 para máxima performance.
- **Top 0.01% Engineering:** Configuração pronta para deploy na Edge (Vercel/Cloudflare) garantindo TTFB mínimo.

## 🎨 Componentes e Animação
Este repositório vem pré-configurado com **Framer Motion** para o React. Use-o para micro-animações complexas que o CSS puro não consegue resolver elegantemente, sempre utilizando a diretiva `client:visible` para atrasar o carregamento do pacote JS até o elemento aparecer na tela do usuário.
