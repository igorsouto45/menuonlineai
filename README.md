# Smart Menu Hub

Sistema: MENU AI – Cardápio Digital Inteligente

Crie um sistema web completo de cardápio digital e pedidos via WhatsApp, inspirado em WhatsMenu e Anota.ai, porém mais bonito, mais leve e mais rápido, com foco em UX moderna e simplicidade.

O sistema deve ser multi-restaurante, totalmente responsivo e pronto para escalar como micro-SaaS.

🎯 OBJETIVO DO PRODUTO

Permitir que restaurantes criem seu cardápio digital profissional, recebam pedidos via WhatsApp e gerenciem tudo por um painel administrativo simples e elegante, sem apps pesados ou configurações complexas.

🧠 PERFIL DO USUÁRIO

Donos de restaurantes, lanchonetes, pizzarias e delivery

Pouco conhecimento técnico

Querem algo rápido, bonito e funcional

Querem vender mais pelo WhatsApp

🧩 FUNCIONALIDADES PRINCIPAIS
1️⃣ Sistema Multi-Restaurante

Cada restaurante possui:

Página pública própria (slug ou subdomínio)

Logo, capa, cores e fonte personalizáveis

Endereço, horário de funcionamento e WhatsApp

Ativar/desativar cardápio

2️⃣ Página Pública do Cardápio

Layout moderno estilo app (inspirado em iFood / Uber Eats)

Banner + logo

Categorias em destaque

Lista de produtos com:

Foto

Nome

Descrição

Preço

Botão flutuante de WhatsApp

Dark mode opcional

Extremamente rápido e leve

3️⃣ Categorias e Produtos

Categorias

Criar, editar, ordenar e ativar/desativar

Produtos

Nome

Descrição

Foto

Preço

Status (ativo/inativo)

Variações e adicionais

Ex: tamanho, sabor, borda, extra

Valor adicional opcional

4️⃣ Carrinho Inteligente

Adicionar múltiplos produtos

Escolher variações e adicionais

Campo de observação

Cálculo automático do total

Geração automática de mensagem para WhatsApp:

Exemplo:

Pedido:
1x Pizza Média – R$ 45,00
+ Borda recheada

Total: R$ 45,00
Entrega: Rua X, nº 123

5️⃣ Envio do Pedido via WhatsApp

Pedido enviado diretamente para o WhatsApp do restaurante

Mensagem formatada automaticamente

Sem intermediários

Sem taxas

6️⃣ Painel Administrativo

Painel moderno com menu lateral contendo:

Dashboard

Categorias

Produtos

Pedidos

Aparência

Configurações

Dashboard

Total de acessos

Total de pedidos

Pedidos recentes

Produtos mais pedidos

7️⃣ Cadastro e Login

Cadastro simples do restaurante:

Nome

Email

Senha

WhatsApp

Endereço

Login com sessão segura

Recuperação de senha

8️⃣ Personalização Visual

Escolha de:

Cor primária

Cor secundária

Fonte

Preview em tempo real

Layout clean, moderno e profissional

9️⃣ Estrutura de Dados (conceitual)

Entidades principais:

Usuários

Restaurantes

Categorias

Produtos

Variações

Pedidos

Pedidos podem ser armazenados como histórico (JSON).

🔟 Requisitos de Design

Visual moderno e premium

UX simples (pensado para leigos)

Botões grandes

Tipografia limpa

Interface mobile-first

⚡ Requisitos de Performance

Sistema leve

Sem dependências pesadas

Carregamento rápido

Código limpo e modular

🚀 Expansões Futuras (planejadas)

Pagamento via PIX

QR Code do cardápio

Cupons de desconto

Integração com chatbot

Assinaturas por plano

Atendimento automático via WhatsApp

✅ RESULTADO ESPERADO

Gerar no Lovable:

Telas completas (UI)

Fluxos funcionais

Lógica de carrinho

Painel administrativo

Página pública do cardápio

Sistema pronto para virar micro-SaaS

💡 Prioridade absoluta:

Beleza, simplicidade, velocidade e facilidade de uso.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://menuonlineai.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/da039624-e6d4-44cf-94bb-5ef8d3f3d7d6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
