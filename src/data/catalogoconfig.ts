export const catalogConfig = {
  featuredLimit: 8,

  home: {
    badge: "NOSSO CARDÁPIO",
    title: "Escolha seu lanche",
    highlight: "favorito",
    buttonText: "ver mais",
  },

  catalog: {
    title: "Nosso Cardápio",
    subtitle: "Qualidade e muito sabor !",
  },

  sections: {
    lanches: { title: "Lanches", description: "Algumas images são demonstrativas!" },
    bebidas: { title: "Bebidas", description: "Refresque seu momento." },
    adicionais: { title: "Adicionais", description: "Deixe seu lanche ainda melhor!" },
  },

  
};

export const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });