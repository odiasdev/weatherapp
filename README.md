# 🌤️ WeatherApp com JavaScript

Um aplicativo simples para consultar o **clima atual** de qualquer cidade do mundo, utilizando a API do [OpenWeatherMap](https://openweathermap.org/api).

## 🔍 Descrição

Este projeto permite buscar informações **em tempo real** sobre o clima atual de uma cidade.  
O usuário insere o nome da cidade e recebe dados como **temperatura**, **descrição do clima** e **ícone representativo**.  

O app funciona diretamente no navegador, sem necessidade de backend.

## 📦 Tecnologias Utilizadas

- [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)  
- [HTML5](https://developer.mozilla.org/pt-BR/docs/Web/HTML)  
- [TAILWIND](https://v2.tailwindcss.com/docs)  
- [OpenWeatherMap Current Weather API](https://openweathermap.org/current)  

## 🚀 Instalação

Clone o repositório:  

```bash
git clone https://github.com/odiasdev/weatherapp.git
cd weatherapp
```

## 🔑 Configuração da API

Este projeto **não inclui a chave da API** por motivos de segurança.  
Você deve criar o arquivo `config.js` na raiz do projeto e inserir sua chave da API:  

```javascript
// config.js
const API_KEY = "sua_chave_aqui";
```

⚠️ O arquivo `config.js` está no `.gitignore` para evitar expor sua chave.  

## ▶️ Executando o App

Basta abrir o arquivo `index.html` no navegador.  

## 📂 Estrutura do Projeto

```
WeatherApp/
├── index.html
├── script.js
├── config.js (adicionado manualmente pelo usuário)
└── README.md
```

## 🔐 Como Usar

1. Abra o `index.html` em qualquer navegador.  
2. Digite o nome da cidade que deseja consultar.  
3. Clique em **Buscar** ou pressione **Enter**.  
4. O app exibirá:  
   - 🌡️ Temperatura atual  
   - ☁️ Descrição do clima  
   - 🖼️ Ícone do tempo  

## ✨ Melhorias Futuras

- Suporte a **geolocalização automática** (detectar clima da cidade atual).  
- Exibição de **temperatura mínima e máxima do dia**.  
- Interface mais estilizada com animações.  
- Opção de salvar cidades favoritas.  
- Versão **PWA** (instalável no celular).  

## 👤 Autor

Feito com ☕ por [odiasdev](https://github.com/odiasdev)  
