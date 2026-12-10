# Portfólio — Sabrina Poderis

Portfólio interativo para apresentar a trajetória, os projetos e os interesses de Sabrina Poderis. A experiência tem duas versões — profissional e pessoal — que podem ser alternadas pela navegação.

## Funcionalidades

- Perfil profissional com apresentação, projetos, experiência, recomendações em carrossel e currículo.
- Perfil pessoal com uma coleção interativa de criaturas pré-históricas.
- Temas claro e escuro, layout responsivo e navegação por seções.
- Geração do currículo em PDF a partir dos dados do projeto.

## Tecnologias

- React e TypeScript
- Vite
- jsPDF e html2canvas para a geração do currículo em PDF

## Requisitos

- Node.js 22
- npm

## Desenvolvimento

Instale as dependências e inicie o servidor local:

```bash
npm ci
npm run dev
```

O Vite informa no terminal o endereço local para abrir no navegador.

## Comandos

```bash
npm run typecheck # verifica os tipos TypeScript
npm run build     # verifica os tipos e gera a versão de produção em dist/
npm run preview   # serve localmente a versão gerada
```


### Imagens e créditos
Os créditos das ilustrações de dinossauros e as observações sobre licenças estão em [`public/assets/dinosaurs/LICENSES.md`](./public/assets/dinosaurs/LICENSES.md). Os comprovantes de licença individuais devem ser mantidos junto dos respectivos arquivos.
