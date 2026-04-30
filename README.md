# 💬 Opina-Aí — TypeScript

App mobile de sugestões anônimas para instituições de ensino.
**React Native + Expo + TypeScript**

---

## 🚀 Como rodar

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o projeto
npx expo start
```

Escaneie o QR Code com o **Expo Go** no celular.

---

## 🗂️ Estrutura

```
src/
├── types/
│   └── index.ts           # Interfaces e tipos globais
├── constants/
│   └── colors.ts          # Paleta de cores
├── context/
│   └── AppContext.tsx     # Estado global da aplicação
├── utils/
│   ├── storage.ts         # AsyncStorage (persistência)
│   └── helpers.ts         # Funções utilitárias
├── components/
│   ├── CommentCard.tsx    # Card de comentário
│   ├── ReplyCard.tsx      # Card de resposta
│   └── FilterTabs.tsx     # Filtros do feed
└── screens/
    ├── EntryScreen.tsx    # Tela de nickname
    └── DashboardScreen.tsx # Tela principal
```

---

## ✅ Funcionalidades

- Nickname com sessão persistente (AsyncStorage)
- Feed de sugestões com filtros: Recentes, Mais votados, Antigos
- Like/Dislike com proteção anti-duplicata
- Respostas aninhadas por comentário
- 100% offline, sem backend
