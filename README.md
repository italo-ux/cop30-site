# COP30 - Página Web Informativa Responsiva

Uma página web moderna, responsiva e educacional sobre a COP30 (Conferência das Partes sobre Mudanças Climáticas).

## 📋 Características

✅ **Design Responsivo** - Mobile-first com breakpoints em tablets e desktop  
✅ **Temas Claro e Escuro** - Toggle com persistência em localStorage  
✅ **Acessibilidade** - HTML semântico, atributos ARIA, contraste adequado (4.5:1)  
✅ **Modal Interativo** - Detalhes de agenda e palestrantes  
✅ **Formulário com Validação** - Validação em tempo real com mensagens de erro  
✅ **Dados JSON** - Carregamento de agenda, palestrantes e notícias  
✅ **Tipografia Web** - Fontes Google (Inter e Playfair Display)  
✅ **Animações Suaves** - Intersection Observer para scroll animations

## 📁 Estrutura do Projeto

```
cop30-site/
├── index.html          # Estrutura HTML semântica
├── styles.css          # Estilos CSS com tema claro/escuro
├── script.js           # JavaScript para interatividade
├── data.json           # Dados de agenda, palestrantes e notícias
└── README.md           # Este arquivo
```

## 🎨 Componentes HTML

### Header

- Logo com imagem
- Título da conferência
- Menu toggle para mobile

### Navigation

- Links: Início, Agenda, Palestrantes, Cadastro, Recursos
- Botão de alternar tema (dark/light)

### Main Content

1. **Hero Section** - Imagem e CTA
2. **About Section** - O que é COP30 com 3 cards
3. **Agenda Section** - Cards com eventos (carregados de JSON)
4. **Speakers Section** - Cards com palestrantes (carregados de JSON)
5. **Registration Section** - Formulário com validação
6. **Resources Section** - Links educacionais

### Modal

- Popup para detalhes de agenda ou palestrantes
- Fechar com botão, ESC ou clique fora

### Footer

- Informações sobre COP30
- Links úteis
- Contato

## 🎯 Funcionalidades JavaScript

### 1. Tema Dark/Light

```javascript
// Salva preferência em localStorage
// Alterna entre temas automáticamente
```

### 2. Menu Responsivo

- Hamburger menu em mobile (<768px)
- Fecha ao clicar em link
- Fecha ao redimensionar janela

### 3. Carregamento de Dados

```javascript
// Fetch data.json para popular grids
// Fallback em caso de erro
```

### 4. Modal

- Abre ao clicar em card
- Exibe detalhes completos
- Fechar: botão, ESC, clique fora

### 5. Validação de Formulário

Campos validados:

- **Nome** - Mínimo 3 caracteres
- **Email** - Formato válido
- **UF** - Seleção obrigatória
- **Áreas de Interesse** - Mínimo 1 checkbox
- **LGPD** - Checkbox obrigatório

Validação em tempo real com mensagens de erro.

### 6. Animações

- Fade-in/Slide ao rolar (Intersection Observer)
- Hover effects nos cards e botões
- Transições suaves

## 📱 Responsividade

### Desktop (> 768px)

- Layout grid 2 colunas
- Navbar horizontal com links visíveis
- Full width sections

### Tablet (768px)

- Navbar com hamburger menu
- Grid 2-3 colunas para cards
- Fontes reduzidas

### Mobile (< 480px)

- Navbar apenas com logo e hamburger
- Grid de 1 coluna
- Touch-friendly buttons
- Fontes menores

## 🎨 Paleta de Cores

### Tema Claro

- **Primary**: #2D6A4F (verde escuro)
- **Primary Dark**: #1B4D35
- **Secondary**: #52B788 (verde claro)
- **Accent**: #FFB703 (amarelo/ouro)
- **Background**: #FFFFFF
- **Text**: #1F2937

### Tema Escuro

- **Background**: #1a1a1a
- **Text**: #FFFFFF
- **Primary Colors**: Mantidos
- **Border**: #404040

**Contraste**: Mínimo 4.5:1 (WCAG AA)

## 🔤 Tipografia

- **Heading**: Playfair Display (600, 700)
- **Body**: Inter (400, 500, 600, 700)
- **Tamanho Base**: 16px
- **Line Height**: 1.6

## 📝 Formulário de Registro

### Campos

- Nome Completo (text, required)
- Email (email, required)
- UF (select, 27 estados)
- Áreas de Interesse (checkbox x5)
- Aceito LGPD (checkbox, required)
- Botão Enviar

### Armazenamento

- Dados salvos em localStorage
- Chave: `cop30-registrations`
- Formato: JSON array

### Validação

- Mensagens de erro personalizadas
- Validação em tempo real
- Feedback visual (border vermelha)

## 🚀 Como Usar

### 1. Clonar/Baixar

```bash
# Se for um repositório
git clone https://github.com/seu-usuario/cop30-site.git
cd cop30-site
```

### 2. Servir Localmente

```bash
# Opção 1: Python 3
python -m http.server 8000

# Opção 2: Node.js (npx)
npx http-server

# Opção 3: VS Code
# Extensão: Live Server
# Clique direito em index.html > Open with Live Server
```

### 3. Acessar

```
http://localhost:8000 (ou porta indicada)
```

## 📦 Publicar no GitHub Pages

### 1. Criar Repositório

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/seu-usuario/cop30-site.git
git branch -M main
git push -u origin main
```

### 2. Ativar GitHub Pages

- Ir para Settings do repositório
- Section "Pages"
- Source: main / root
- Salvar

### 3. Acessar

```
https://seu-usuario.github.io/cop30-site
```

## ♿ Acessibilidade

### HTML Semântico

- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- `lang="pt-BR"`

### ARIA

- `aria-label` em botões
- `aria-required` em campos
- `aria-expanded` em menu
- `role="dialog"` no modal

### Imagens

- Atributo `alt` descritivo em todas as imagens
- Placeholder remoto para ilustrações

### Contraste

- Paleta com mínimo 4.5:1
- Tema escuro testado

### Redução de Movimento

- Media query `prefers-reduced-motion`
- Desativa animações para usuários que solicitam

### Contraste Alto

- Media query `prefers-contrast`
- Texto negrito e underline em links

## 🔍 Validação

### HTML

- Tags semânticas corretas
- Atributos obrigatórios presentes
- IDs únicos

### CSS

- Propriedades padrão
- Fallbacks para compatibilidade
- Mobile-first approach

### JavaScript

- Sem erros no console
- Validação robusta
- Tratamento de erros com try/catch

## 📊 Dados (data.json)

### Agenda

- ID, título, data, hora, local, descrição

### Palestrantes

- ID, nome, título, afiliação, tópico, bio

### Notícias

- ID, título, data, conteúdo

## 🌐 Domínios e Links

- **UNFCCC**: https://unfccc.int
- **IPCC**: https://www.ipcc.ch
- **NASA Climate**: https://climate.nasa.gov
- **WWF**: https://www.wwf.org

## 🐛 Troubleshooting

### data.json não carrega

- Verificar se o arquivo está no mesmo diretório
- Testar em servidor HTTP (não file://)
- Verificar console para erros

### Tema não persiste

- Limpar cache do navegador
- Verificar localStorage habilitado
- Console: `localStorage.getItem('theme')`

### Formulário não valida

- Verificar console para erros JavaScript
- Testar em navegador moderno (Chrome, Firefox, Safari, Edge)

### Modal não fecha

- Testar tecla ESC
- Verificar if `.modal.active` está removido
- Console: `modal.classList.remove('active')`

## 📈 Melhorias Futuras

- [ ] Backend para salvar registros
- [ ] Envio de email ao se registrar
- [ ] Comentários e avaliações
- [ ] Sistema de bilhetes
- [ ] Agenda interativa com calendário
- [ ] Mapas interativos de locais
- [ ] Vídeos de palestras anteriores
- [ ] Integração com redes sociais
- [ ] Chat ao vivo
- [ ] PWA (Progressive Web App)

## 📄 Licença

Este projeto é educacional e pode ser usado livremente.

## 👤 Autor

Desenvolvido como projeto educacional sobre a COP30 e responsabilidade ambiental.

## 📞 Contato

- Email: info@cop30.edu.br
- Telefone: (xx) 9xxxx-xxxx

---

**Nota**: Esta é uma página educacional e não representa informações oficiais da COP30. Para informações oficiais, visite o site da UNFCCC.
