# Sua Relojoaria — app do celular

App de celular para registrar a **entrada e retirada de serviços de relógios e joias**. É a versão de bolso do programa de computador *Sua Relojoaria*: as mesmas fichas, as mesmas abas e a mesma identidade visual, com o logo de relógio marcando a hora real.

**Abrir o app:** https://rhlootes1224-prog.github.io/sua-relojoaria/

## Como instalar no celular

1. Abra o link acima no navegador do celular.
2. **Android (Chrome):** menu ⋮ → *Instalar app* ou *Adicionar à tela inicial*.
   **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.
3. O app ganha ícone próprio e abre em tela cheia, como um aplicativo comum.

## O que ele faz

- Abas **Relógios** e **Joias**, cada uma com as sub-abas *Todos em aberto*, *Sem orçamento*, *Orçamento enviado*, *Autorizados* e *Entregues*, todas com contador.
- **Fichário** de cada peça: cliente, telefone (com atalhos para *Ligar* e *WhatsApp*), modelo, foto tirada na hora pela câmera, características, orçamento, serviço e a situação (orçamento enviado, autorizado, pronto).
- **Confirmar entrega**: a ficha sai dos serviços em aberto e fica guardada no histórico.
- **Funciona sem internet.** Cada aparelho guarda a sua cópia, e as mudanças vão e voltam pela nuvem (Firebase) quando há conexão, sem depender do computador estar ligado.

Enquanto o `config.js` estiver vazio, o app abre em **modo demonstração** e as fichas ficam só no aparelho.

## Arquivos

| Arquivo | Papel |
| --- | --- |
| `index.html` | Estrutura das telas e todo o visual (cores `#1591EA` e `#FAFFFF`) |
| `app.js` | Telas, fichário, regras das abas, logo com relógio funcionando |
| `dados.js` | Onde as fichas ficam: Firebase (com cópia offline) ou modo demonstração |
| `config.js` | Dados públicos do projeto Firebase (não são senha; o acesso é protegido por login e regras) |
| `sw.js` | Guarda o app no aparelho para abrir sem internet |
| `manifest.webmanifest` | Nome, cores e ícones do app instalado |
| `icons/` | Ícones gerados a partir do logo |

## Rodar no computador

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`.
