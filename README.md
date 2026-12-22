# 🍔 Shalon Lanches

Site da lanchonete **Shalon Lanches**: apresenta a marca, mostra o cardápio e leva o cliente a fazer o pedido pelo **WhatsApp**.

> ⚠️ **Importante:** este projeto é **somente front-end**. Não há back-end, banco de dados nem automação de pedidos. **O atendimento é feito por uma pessoa**, direto no WhatsApp.

---

## 🎯 Problema que o projeto resolve

| Dificuldade da lanchonete | Como o site ajuda |
|---|---|
| Cliente não sabe o que é vendido nem quanto custa | **Cardápio online** com produtos e preços |
| Atendente repete o cardápio a cada conversa | O cliente consulta e escolhe **antes** de chamar |
| Pedido começa confuso ou incompleto | O WhatsApp abre com o **nome do lanche já preenchido** |
| Pouca presença na internet | Página própria com a identidade da marca e redes sociais |

---

## ⚙️ Como funciona o pedido

1. O cliente acessa o site.
2. Vê os destaques ou o catálogo.
3. Clica no produto ou em **"Faça seu pedido"**.
4. O WhatsApp abre com a mensagem preparada.
5. O cliente **envia** a mensagem.
6. A atendente **recebe, anota e prepara**.

> 📌 O site **não registra o pedido**. Se o cliente não enviar a mensagem, a lanchonete não fica sabendo.

---

## 🧩 O que o site contém

- **Cabeçalho e navegação:** identidade da marca e acesso às seções.
- **Hero:** primeira tela, com a chamada principal para o pedido.
- **Sobre nós:** visual azul escuro, título *"Tradição e sabor em cada lanche!"* e três destaques: ingredientes selecionados, entrega rápida e feito com amor.
- **Destaques:** os 8 lanches mais pedidos, em rolagem horizontal (também no celular).
- **Catálogo:** aberto pelo botão **"ver mais lanches"**, com lanches, bebidas, adicionais .
- **Contato e rodapé:** botão de WhatsApp, Instagram, redes sociais, copyright e crédito do programador.

O cardápio em `products.ts` tem **23 lanches**, além de bebidas e adicionais.

---

## 🛠️ Tecnologias

| Tecnologia | Para que serve |
|---|---|
| **Next.js** (App Router) | Estrutura das páginas e rotas |
| **TypeScript** | Tipagem, para evitar erros |
| **Tailwind CSS** | Estilos e responsividade |
| **lucide-react** | Ícones |

---

## 📁 Estrutura de pastas

```text
salonlanches/
├── app/
│   ├── layout.tsx      # estrutura comum a todas as páginas
│   ├── page.tsx        # página inicial
│   └── globals.css     # estilos globais
├── src/
│   └── component/
│       ├── about/      # seção "Sobre nós"
│       ├── header/     # cabeçalho
│       ├── hero/       # chamada principal
│       └── naverBar/   # navegação
└── public/
    ├── produtos/       # uma imagem por produto
    └── ...             # logo e imagens gerais
```

---

## ▶️ Como rodar

```bash
npm install
npm run dev
```

Depois, acesse `http://localhost:3000`.

---

## 🚫 Limitações atuais (sem back-end)

- **Não há** confirmação automática nem resposta automática.
- **Não há** carrinho salvo no servidor, histórico ou painel de pedidos.
- **Não há** pagamento online.
- **Não há** controle de estoque nem cálculo automático de entrega.
- Mudanças de produto ou preço são feitas **no código** e exigem nova publicação.

---

## ✅ Antes de publicar

- [ ✅] **Definir o número correto do WhatsApp.** O código já teve três valores diferentes (incluindo um provisório). Deixe um só, em um arquivo de constantes.
- [ ] Conferir os links das redes sociais.
- [ ] Conferir nomes e preços com a lanchonete.
- [ ] Conferir se todas as imagens dos produtos aparecem.
- [ ] Testar o botão de pedido no celular e no computador.

---

## 🔮 Possíveis melhorias futuras

Painel para editar o cardápio, registro de pedidos, pagamento online e respostas automáticas. **Nada disso existe hoje.**
