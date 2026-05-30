
# ============================================================
# DOCUMENTO TÉCNICO COMPLETO — LANDING PAGE JULIA (PAUSA AUTOCUIDADO)
# Rituais de Autocuidado | Kit Pausa — R$ 29,90
# ============================================================
# Para ser executado pelo Kimi no Antigravity
# ============================================================


## 1. IDENTIDADE VISUAL EXTRAÍDA DAS IMAGENS

### Paleta de Cores
| Token | Hex | Uso |
|-------|-----|-----|
| --bg-primary | #F8F5F0 | Fundo principal (off-white/cream) |
| --bg-secondary | #EDE8E0 | Fundo de seções alternadas (bege claro) |
| --bg-card | #FFFFFF | Cards, containers (branco puro) |
| --accent-lilac | #9B7CB6 | Lilás principal (títulos, destaques, botões) |
| --accent-lilac-light | #B8A9C9 | Lilás claro (hover, bordas, fundos suaves) |
| --accent-lilac-dark | #7A5F94 | Lilás escuro (hover de botões, textos de ênfase) |
| --accent-gold | #C9A96E | Dourado/cobre (detalhes elegantes, corações, divisores) |
| --accent-gold-light | #E5D4B0 | Dourado claro (bordas sutis, backgrounds) |
| --text-primary | #4A3F5C | Roxo-escuro (títulos principais) |
| --text-secondary | #6B5B7A | Roxo médio (subtítulos, descrições) |
| --text-muted | #9A8FA8 | Lilás acinzentado (legendas, metadados) |
| --text-body | #5A4D6B | Corpo de texto (legibilidade) |
| --success | #7CAF6E | Verde suave (badges de disponibilidade, confirmação) |
| --gradient-hero | linear-gradient(180deg, #F8F5F0 0%, #EDE8E0 100%) | Hero section |
| --gradient-cta | linear-gradient(135deg, #9B7CB6 0%, #7A5F94 100%) | Botões principais |

### Tipografia
| Elemento | Fonte | Peso | Tamanho |
|----------|-------|------|---------|
| H1 (Hero) | Playfair Display | 700 (Bold) | 52px desktop / 32px mobile |
| H2 (Seções) | Playfair Display | 600 (Semi Bold) | 38px desktop / 26px mobile |
| H3 (Cards) | Playfair Display | 600 | 24px |
| Subtítulos/Tagline | Cormorant Garamond | 400 (Italic) | 20px / line-height 1.5 |
| Body | Inter | 400 (Regular) | 18px / line-height 1.7 |
| CTA Buttons | Inter | 600 (Semi Bold) | 16px |
| Nav Links | Inter | 500 (Medium) | 14px |
| Quotes/Depoimentos | Cormorant Garamond | 400 (Italic) | 22px |
| Labels/Badges | Inter | 500 | 12px (uppercase, tracking 1.5px) |

### Estilo Visual Geral
- **Tema**: Soft, feminino, minimalista, spa-like, acolhedor
- **Elementos decorativos**: Folhas de lavanda, corações pequenos, divisores dourados finos
- **Fotografia**: Flat lay com produtos, texturas naturais (linho, cerâmica), luz natural suave, velas, flores
- **Bordas**: border-radius 16px para cards, 12px para botões, 24px para imagens de produto
- **Sombras**: Sombra suave e difusa (box-shadow: 0 8px 32px rgba(155,124,182,0.08))
- **Transições**: Suaves, fluidas (fade-in, slide-up gentle)
- **Espaçamento**: Generoso, respirado, muito whitespace (sentimento de "pausa")
- **Animações**: Delicadas — flutuação sutil de elementos decorativos, fade-in suave ao scroll


## 2. OBJETIVO DA LANDING PAGE

**Objetivo Principal**: Vender o Kit Pausa — Ritual de Autocuidado (R$ 29,90)
**Objetivo Secundário**: Capturar e-mail de visitantes que não compram agora (lead magnet: "Guia: 5 Rituais de Autocuidado para Dias Intensos")

**Público-Alvo**: Mulheres (25-55 anos) que:
- Vivem dias intensos com muitas responsabilidades
- Esquecem de cuidar de si mesmas
- Buscam momentos de pausa e reconexão
- Valorizam presentes significativos (para si ou para outras mulheres)
- Preferem produtos naturais, sem química agressiva
- Apreciam estética delicada e experiências sensoriais

**Proposta de Valor**: "Mais do que um kit, um ritual pensado para mulheres que merecem desacelerar, se reconectar consigo mesmas e celebrar o autocuidado."

**Tom de Voz**: Afetivo, acolhedor, delicado, empoderador, sem pressão. Como uma amiga querida que te lembra de cuidar de você.


## 3. ESTRUTURA DA LANDING PAGE (FUNIL VERTICAL)

### SEÇÃO 1 — HERO (Full Screen, respirado)
- **Background**: --gradient-hero com textura sutil de linho (opcional, CSS pattern)
- **Elementos decorativos**: Folhas de lavanda flutuando sutilmente nos cantos (SVG animado)
- **Tagline acima do título**: [Label lilás] "RITUAIS DE AUTOCUIDADO" — fonte Inter, 12px, uppercase, tracking 2px
- **Headline**: 
  "Você Merece"
  "Uma Pausa."
- **Subheadline** (Cormorant Garamond Italic): 
  "Um ritual delicado para desacelerar, respirar e cuidar de si."
- **Descrição curta**: 
  "O Kit Pausa transforma pequenos momentos em experiências únicas de cuidado, presença e conexão."
- **CTA Principal**: [Botão lilás com gradiente, texto branco] "Quero Minha Pausa — R$ 29,90" → Scroll para seção de checkout
- **CTA Secundário** (outline lilás): "Conhecer o Ritual" → Scroll para seção "O Que Vem no Kit"
- **Imagem do produto**: Foto do Kit Pausa em flat lay (caixa lilás aberta, produtos arranjados, velas, flores) — posicionada à direita (ou central em mobile)
- **Badge flutuante**: "PRÉ-VENDA • EDIÇÃO LIMITADA" — canto superior direito da imagem, lilás escuro, texto branco
- **Frase de rodapé do hero**: "Pequenas pausas criam grandes conexões." — Cormorant Garamond Italic, --text-muted

### SEÇÃO 2 — O PROBLEMA (Empatia Section)
- **Background**: --bg-secondary
- **Layout**: Texto centralizado, generoso whitespace
- **Título**: "Na Correria do Dia a Dia, É Fácil Esquecer de Cuidar de Si Mesma."
- **Subtítulo**: "Entre tantas responsabilidades, cobranças e dias corridos, é essencial reservar um momento para respirar e cuidar de você."
- **3 Cards de Dor** (com ícones lilás delicados):
  1. "Você deita no sofá, mas a mente grita que deveria estar produzindo"
  2. "Seu corpo pede socorro, mas você ignora os sinais"
  3. "Você cuida de todos, mas esquece de si mesma"
- **Transição emocional**: [Divisor dourado fino] + "Mas existe uma forma de mudar isso..."

### SEÇÃO 3 — A SOLUÇÃO (O Ritual — Value Section)
- **Background**: --bg-primary
- **Título**: "Autocuidado Não É Luxo. É Necessidade."
- **Subtítulo**: "Mais do que um kit, oferecemos um ritual pensado para que você sinta acolhimento, delicadeza e sofisticação em cada gesto."
- **Layout**: Imagem do kit aberto à esquerda + lista de diferenciais à direita
- **Diferenciais** (com checkmarks lilás e corações dourados):
  - "Produtos 100% naturais — sem química agressiva"
  - "Aromaterapia com lavanda e ervas selecionadas"
  - "Ritual completo em 15-20 minutos"
  - "Embalagem pensada para presentear ou se presentear"
  - "Cartão personalizado com mensagem afetiva"
- **Destaque em destaque**: Badge "FEITO PARA CUIDAR DE QUEM IMPORTA: VOCÊ" — lilás claro, borda arredondada

### SEÇÃO 4 — O QUE VEM NO KIT (Product Showcase)
- **Background**: --bg-secondary
- **Título**: "Um Convite Para Desacelerar, Respirar e Cuidar de Si."
- **Layout**: Grid de 4 cards (ou carrossel em mobile) mostrando cada item do kit

**Card 1 — Escalda-Pés Relaxante**
- Imagem: Sachê lilás com flores secas
- Título: "Escalda-Pés Relaxante"
- Subtítulo: "Com lavanda, ervas e óleos essenciais"
- Descrição: "100g de pureza para acalmar, preparar o corpo para o sono profundo e aliviar tensões acumuladas."
- Badge: "RITUAL PRINCIPAL"
- Ícone: Bacia com pés (SVG lilás)

**Card 2 — Chá Relaxante**
- Imagem: Sachê kraft com rótulo lilás
- Título: "Chá Relaxante Natural"
- Subtítulo: "Camomila, lavanda, maracujá, capim santo, mulungu, hiperico"
- Descrição: "30g de ingredientes naturais cuidadosamente selecionados para relaxar corpo e mente."
- Badge: "ACOMPANHA O RITUAL"
- Ícone: Xícara de chá (SVG lilás)

**Card 3 — Sabonete Artesanal**
- Imagem: Sabonete em formato de flor lilás
- Título: "Sabonete Floral Artesanal"
- Subtítulo: "Margarida lilás — limpeza suave com perfume delicado"
- Descrição: "Hidratação e cuidado para a pele, com aroma que envolve e acalma."
- Badge: "TOQUE ESPECIAL"
- Ícone: Flor (SVG lilás)

**Card 4 — Cartão Personalizado**
- Imagem: Cartão com ilustração de lavanda e mensagem
- Título: "Cartão Exclusivo Personalizado"
- Subtítulo: "Com uma mensagem de carinho para você"
- Descrição: "Cada kit vem com um cartão afetivo. Respire fundo. Você está exatamente onde precisa estar."
- Badge: "MENSAGEM DE AMOR"
- Ícone: Coração (SVG dourado)

- **CTA abaixo dos cards**: "Quero Esse Ritual Para Mim — R$ 29,90" → Scroll para checkout

### SEÇÃO 5 — COMO USAR (Tutorial/Educativo)
- **Background**: --bg-primary
- **Título**: "Como Usar o Seu Ritual Pausa"
- **Subtítulo**: "Em apenas 15 minutos, transforme seu dia."
- **Layout**: Timeline vertical com 3 passos + imagem ilustrativa

**Step 1 — PREPARE**
- Número: "01" (Playfair Display, lilás claro, grande)
- Título: "Prepare"
- Descrição: "Em uma bacia com água morna, adicione de 2 a 3 colheres do escalda-pés. Sinta o aroma da lavanda começar a envolver o ambiente."
- Ícone: Bacia com água (SVG)

**Step 2 — RELAXE**
- Número: "02"
- Título: "Relaxe"
- Descrição: "Mergulhe os pés e deixe agir por 15 a 20 minutos. Aproveite esse momento só seu. Respire fundo. Deixe o dia ir embora."
- Ícone: Pés na bacia (SVG)
- **Dica em destaque**: "Dica: Use antes de dormir para uma noite de sono mais tranquila e revigorante."

**Step 3 — FINALIZE**
- Número: "03"
- Título: "Finalize"
- Descrição: "Seque bem os pés e, se quiser, hidrate com um creme. Prepare seu chá relaxante. Saboneteie-se com delicadeza. Pronto! Pés leves e renovados."
- Ícone: Xícara de chá + toalha (SVG)

- **Benefícios do Ritual** (grid de 6 ícones pequenos):
  - Alivia cansaço e estresse
  - Melhora o sono e promove relaxamento
  - Reduz inchaço e retenção de líquidos
  - Revitaliza e renova as energias
  - Proporciona sensação de leveza e bem-estar
  - Um cuidado simples para o corpo e a mente

- **Frase de fechamento**: "Pausar é se permitir. Você merece esse momento." — Cormorant Garamond Italic

### SEÇÃO 6 — BENEFÍCIOS DO ESCALDA-PÉS (Educativo + Venda)
- **Background**: --bg-secondary
- **Título**: "Você Sabia?"
- **Subtítulo**: "O escalda-pés é um dos rituais mais antigos de cuidado feminino."
- **Card central** (imagem grande de pés na bacia + elementos decorativos):
  - "3 a 5 minutos de escalda-pés ativa o sistema nervoso parassimpático (modo descanso)"
  - "Em apenas 15 minutos ele acalma, prepara o corpo para um sono profundo, alivia dores e tensões acumuladas."
- **Lista de benefícios** (com ícones lilás):
  - Alivia o cansaço e a sensação de pernas pesadas
  - Reduz o estresse
  - Proporciona sensação de conforto e bem-estar
  - Transforma pequenos minutos em autocuidado real
- **CTA**: "Experimente Agora — R$ 29,90"

### SEÇÃO 7 — SOCIAL PROOF (Depoimentos)
- **Background**: --bg-primary
- **Título**: "Quem Já Fez a Pausa, Aprova"
- **Layout**: Carrossel de 3 depoimentos (ou grid em desktop)
- **Depoimento 1**:
  - Foto: Mulher sorrindo (ou ícone de avatar lilás)
  - Nome: "Ana Paula, 34 anos"
  - Texto: "Nunca imaginei que 15 minutos pudessem fazer tanta diferença. O cheiro da lavanda me transporta. É meu momento favorito do dia."
  - Estrelas: 5 corações dourados
- **Depoimento 2**:
  - Nome: "Carolina, 28 anos"
  - Texto: "Ganhei de presente da minha irmã e agora compro para mim todo mês. É um carinho que eu mesma mereço."
  - Estrelas: 5 corações dourados
- **Depoimento 3**:
  - Nome: "Mariana, 41 anos"
  - Texto: "Depois de um dia corrido com as crianças, o ritual Pausa é meu respiro. Recomendo para toda mãe que precisa de um momento só dela."
  - Estrelas: 5 corações dourados
- **Badge abaixo**: "+100 mulheres já transformaram seus momentos de descanso"

### SEÇÃO 8 — PREÇO & CHECKOUT (Pricing Section)
- **Background**: Gradient de lilás suave para off-white (linear-gradient 180deg, #B8A9C9 0%, #F8F5F0 100%)
- **Layout**: Card central grande, destacado
- **Badge no topo**: "PRÉ-VENDA • EDIÇÃO LIMITADA" — pulsando sutilmente
- **Título**: "Kit Pausa — Ritual de Autocuidado"
- **Subtítulo**: "Edição Limitada • Dia dos Namorados (ou Edição Regular)"
- **Lista do que inclui** (com checkmarks):
  - Escalda-pés relaxante (100g)
  - Chá relaxante natural (30g)
  - Sabonete floral artesanal (margarida lilás)
  - Cartão personalizado exclusivo
  - Caixa de presente premium
- **Preço**:
  - "De R$ 49,90" (riscado, --text-muted, font-size 20px)
  - "Por R$ 29,90" (Playfair Display Bold, 48px, --accent-lilac-dark)
  - "ou 3x de R$ 9,97 no cartão" (Inter, 16px, --text-secondary)
- **Benefícios de compra** (3 ícones pequenos):
  - "Entrega em 30 dias"
  - "Frete calculado no WhatsApp"
  - "Pagamento via PIX ou Cartão"
- **CTA Principal** (GRANDE, botão lilás com gradiente, sombra suave):
  "Comprar Meu Kit Pausa — R$ 29,90"
  → Link WhatsApp com mensagem pré-preenchida:
  `https://wa.me/55[SEUNUMERO]?text=Olá!%20Quero%20comprar%20o%20Kit%20Pausa%20por%20R$29,90.%20Meu%20nome%20é:%20`
- **CTA Secundário** (outline lilás):
  "Comprar pelo Instagram" → Link direct do Instagram
- **Segurança**: "Pedido seguro • Dados protegidos • Entrega garantida"
- **Garantia**: "Não gostou? Entre em contato em até 7 dias após o recebimento."

### SEÇÃO 9 — LEAD MAGNET (Para quem não compra agora)
- **Background**: --bg-secondary
- **Título**: "Ainda Não Está Pronta Para a Pausa?"
- **Subtítulo**: "Tudo bem. Comece com pequenos passos."
- **Oferta**: "Baixe Grátis: 5 Rituais de Autocuidado para Dias Intensos"
- **Descrição**: "Um guia simples e delicado para mulheres que precisam desacelerar, mas não sabem por onde começar."
- **O que inclui o guia** (3 bullets com ícones lilás):
  - "Ritual de 5 minutos para acalmar a mente"
  - "Checklist de autocuidado semanal"
  - "Receita de chá relaxante caseiro"
- **Formulário**: Campo de e-mail + botão "Quero Receber no E-mail"
- **Privacidade**: "Seu e-mail está seguro. Nada de spam, só conteúdo que cuida de você."
- **Mensagem de sucesso**: "Guia enviado! Verifique seu e-mail (e a caixa de spam, por favor)."

### SEÇÃO 10 — FAQ (Accordion)
- **Background**: --bg-primary
- **Título**: "Perguntas Frequentes"
- **6 Perguntas**:
  1. "Quanto tempo demora para receber meu kit?" — "O prazo de entrega é de 30 dias. Enviamos por transportadora e você recebe o código de rastreio."
  2. "Posso comprar apenas um produto do kit?" — "No momento, vendemos apenas o kit completo. Cada item foi pensado para compor o ritual perfeito."
  3. "Os produtos são realmente naturais?" — "Sim! Todos os ingredientes são 100% naturais, sem conservantes artificiais ou química agressiva."
  4. "Como funciona o pagamento?" — "Aceitamos PIX (com desconto) e cartão de crédito em até 3x sem juros. O pagamento é feito via WhatsApp com total segurança."
  5. "Posso presentear alguém?" — "Com certeza! O kit vem em uma caixa premium pronta para presente. Incluímos o cartão personalizado com a mensagem que você quiser."
  6. "E se eu não gostar?" — "Entre em contato em até 7 dias após o recebimento. Queremos que você ame sua pausa, mas se não for o caso, conversaremos."

### SEÇÃO 11 — CTA FINAL (Footer CTA)
- **Background**: --gradient-cta (lilás para roxo escuro)
- **Texto em branco/off-white**
- **Título**: "Você Tem Se Permitido Pausar?"
- **Subtítulo**: "Criamos o Kit Pausa para mulheres que vivem dias intensos e merecem um momento só seu."
- **CTA Principal** (botão branco, texto lilás escuro, grande):
  "Quero Minha Pausa Agora — R$ 29,90"
- **Frase de fechamento**: "Respire. Desacelere. Se reconecte. 💜" — Cormorant Garamond Italic

### FOOTER
- **Background**: #4A3F5C (roxo escuro)
- **Texto em off-white/lilás claro**
- **Logo**: "Pausa | Rituais de Autocuidado" + ícone de lavanda
- **Links**: Instagram | WhatsApp | E-mail
- **Links rápidos**: O Kit | Como Usar | FAQ | Comprar
- **Copyright**: "© 2025 Pausa | Rituais de Autocuidado. Todos os direitos reservados."
- **Frase final**: "Pequenas pausas criam grandes conexões."
- **Disclaimer**: "Resultados de bem-estar podem variar de pessoa para pessoa. Os produtos não substituem tratamentos médicos."


## 4. COMPONENTES E FUNCIONALIDADES

### 4.1 Navegação (Sticky Header, minimalista)
- **Background**: Transparente inicial, blur + fundo off-white ao scrollar
- **Logo**: "Pausa" (Playfair Display) + "Rituais de Autocuidado" (Inter, 10px, abaixo)
- **Links**: O Kit | Como Usar | Depoimentos | FAQ
- **CTA no header**: "Comprar — R$ 29,90" (botão lilás pequeno)
- **Mobile**: Hamburger menu, fundo off-white com sombra suave

### 4.2 Botão Flutuante WhatsApp
- **Posição**: Fixo, canto inferior direito
- **Estilo**: Círculo lilás com ícone WhatsApp branco, sombra suave lilás
- **Animação**: Pulse sutil a cada 5 segundos, flutuação leve
- **Link**: API do WhatsApp com mensagem pré-preenchida para compra do kit

### 4.3 Formulário de Lead (Seção 9)
- **Validação de e-mail** em tempo real
- **Mensagem de sucesso**: "Guia enviado! Verifique seu e-mail (e a caixa de spam, por favor)."
- **Integração**: Supabase (tabela 'leads_pausa') ou EmailJS
- **Tag de origem**: 'lead_magnet_pausa'

### 4.4 Animações e Interações
- **Scroll reveal**: Elementos aparecem com fade-in + slide-up suave (duration 0.8s, ease-out)
- **Parallax sutil**: Background do hero se move mais devagar que o conteúdo
- **Hover effects**: Cards levantam (translateY -6px) + sombra lilás suave aumenta
- **Flutuação decorativa**: Folhas de lavanda SVG flutuam sutilmente nos cantos (CSS animation, infinite, 6s)
- **Pulse no badge**: "PRÉ-VENDA" pulsa sutilmente (scale 1.02, 2s infinite)
- **Counter animation**: Números de depoimentos "contam" até o valor final (opcional)

### 4.5 Responsividade
- **Desktop**: Layout em 2 colunas (texto + imagem), grid de 4 cards
- **Tablet**: 1 coluna, elementos centralizados, grid de 2 cards
- **Mobile**: Stack vertical, fontes reduzidas, botões full-width, carrossel de produtos
- **Breakpoints**: 320px | 768px | 1024px | 1440px


## 5. STACK TÉCNICA RECOMENDADA

### Opção A — HTML/CSS/JS Puro (Recomendada para começar)
| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estrutura semântica |
| CSS3 (Flexbox/Grid) | Layout responsivo, animações |
| JavaScript Vanilla | Interações, formulário, carrossel |
| Supabase JS Client | Banco de dados para leads |
| AOS Library | Animações de scroll |
| Google Fonts (Playfair Display, Cormorant Garamond, Inter) | Tipografia |
| Font Awesome / Phosphor Icons | Ícones |
| SVG inline | Elementos decorativos (lavanda, corações) |

**Vantagens**: Rápido, leve, fácil de hospedar em qualquer lugar (Vercel, Netlify, GitHub Pages)

### Opção B — Next.js (Se quiser escalar depois)
| Tecnologia | Uso |
|------------|-----|
| Next.js 14 | Framework React |
| Tailwind CSS | Estilização |
| Framer Motion | Animações avançadas |
| Supabase | Backend/Database |
| Vercel | Hospedagem |

### Integração com Supabase (Leads)
```javascript
// Configuração básica
const supabase = createClient('URL', 'ANON_KEY');

// Salvar lead
async function saveLead(email, source) {
  const { data, error } = await supabase
    .from('leads_pausa')
    .insert([{ 
      email, 
      source: 'lead_magnet_pausa', 
      product_interest: 'kit_pausa',
      created_at: new Date() 
    }]);
  return { data, error };
}
```

Tabela 'leads_pausa' no Supabase:
- id (uuid, primary key)
- email (text, unique)
- name (text, nullable)
- phone (text, nullable)
- source (text, default: 'lead_magnet_pausa')
- product_interest (text, default: 'kit_pausa')
- created_at (timestamp)
- status (text, default: 'new') — new, contacted, converted, lost


## 6. CONFIGURAÇÃO DE HOSPEDAGEM

### Passo 1: Desenvolvimento Local
```bash
# Criar projeto
mkdir pausa-landing
cd pausa-landing

# Estrutura de pastas
mkdir css js images assets

# Arquivos base
index.html
/css/style.css
/css/responsive.css
/js/main.js
/js/animations.js
/js/supabase.js
/js/carousel.js
/images/ (fotos dos produtos, kit, elementos decorativos)
/assets/ (fontes, se necessário)
```

### Passo 2: Visualização Externa (Para a Julia ver)
**Opção 1 — ngrok (mais fácil)**
```bash
# Instalar ngrok
npm install -g ngrok
# ou baixar em https://ngrok.com

# Rodar servidor local
npx serve . -p 5500
# ou abrir index.html direto no VS Code com Live Server

# Expor para internet
ngrok http 5500
# Copiar o link HTTPS gerado e mandar para a Julia
```

**Opção 2 — Vercel CLI (já sobe direto)**
```bash
npm install -g vercel
vercel --prod
# Gera link público permanente
```

### Passo 3: Hospedagem Definitiva
**Recomendado: Vercel (gratuito)**
1. Criar conta em vercel.com
2. Conectar com GitHub
3. Fazer push do projeto para um repo
4. Vercel faz deploy automático a cada push

**Alternativa: Netlify (gratuito)**
1. Arrastar pasta do projeto para netlify.com
2. Deploy instantâneo com CDN global

**Domínio personalizado**: Comprar em registro.br (ex: pausaautocuidado.com.br) e apontar DNS para Vercel/Netlify


## 7. COPY COMPLETO DA PÁGINA

### HERO
Tagline: "RITUAIS DE AUTOCUIDADO"
Headline: "Você Merece Uma Pausa."
Subheadline: "Um ritual delicado para desacelerar, respirar e cuidar de si."
Descrição: "O Kit Pausa transforma pequenos momentos em experiências únicas de cuidado, presença e conexão."
CTA 1: "Quero Minha Pausa — R$ 29,90"
CTA 2: "Conhecer o Ritual"
Badge: "PRÉ-VENDA • EDIÇÃO LIMITADA"
Frase rodapé: "Pequenas pausas criam grandes conexões."

### PROBLEMA
Título: "Na Correria do Dia a Dia, É Fácil Esquecer de Cuidar de Si Mesma."
Subtítulo: "Entre tantas responsabilidades, cobranças e dias corridos, é essencial reservar um momento para respirar e cuidar de você."
Card 1: "Você deita no sofá, mas a mente grita que deveria estar produzindo"
Card 2: "Seu corpo pede socorro, mas você ignora os sinais"
Card 3: "Você cuida de todos, mas esquece de si mesma"
Transição: "Mas existe uma forma de mudar isso..."

### SOLUÇÃO
Título: "Autocuidado Não É Luxo. É Necessidade."
Subtítulo: "Mais do que um kit, oferecemos um ritual pensado para que você sinta acolhimento, delicadeza e sofisticação em cada gesto."
Diferenciais:
- "Produtos 100% naturais — sem química agressiva"
- "Aromaterapia com lavanda e ervas selecionadas"
- "Ritual completo em 15-20 minutos"
- "Embalagem pensada para presentear ou se presentear"
- "Cartão personalizado com mensagem afetiva"
Badge: "FEITO PARA CUIDAR DE QUEM IMPORTA: VOCÊ"

### O QUE VEM NO KIT
Título: "Um Convite Para Desacelerar, Respirar e Cuidar de Si."

Card 1 — Escalda-Pés:
- "Escalda-Pés Relaxante"
- "Com lavanda, ervas e óleos essenciais"
- "100g de pureza para acalmar, preparar o corpo para o sono profundo e aliviar tensões acumuladas."
- Badge: "RITUAL PRINCIPAL"

Card 2 — Chá:
- "Chá Relaxante Natural"
- "Camomila, lavanda, maracujá, capim santo, mulungu, hiperico"
- "30g de ingredientes naturais cuidadosamente selecionados para relaxar corpo e mente."
- Badge: "ACOMPANHA O RITUAL"

Card 3 — Sabonete:
- "Sabonete Floral Artesanal"
- "Margarida lilás — limpeza suave com perfume delicado"
- "Hidratação e cuidado para a pele, com aroma que envolve e acalma."
- Badge: "TOQUE ESPECIAL"

Card 4 — Cartão:
- "Cartão Exclusivo Personalizado"
- "Com uma mensagem de carinho para você"
- "Cada kit vem com um cartão afetivo. Respire fundo. Você está exatamente onde precisa estar."
- Badge: "MENSAGEM DE AMOR"

CTA: "Quero Esse Ritual Para Mim — R$ 29,90"

### COMO USAR
Título: "Como Usar o Seu Ritual Pausa"
Subtítulo: "Em apenas 15 minutos, transforme seu dia."

Step 1: "Prepare"
- "Em uma bacia com água morna, adicione de 2 a 3 colheres do escalda-pés. Sinta o aroma da lavanda começar a envolver o ambiente."

Step 2: "Relaxe"
- "Mergulhe os pés e deixe agir por 15 a 20 minutos. Aproveite esse momento só seu. Respire fundo. Deixe o dia ir embora."
- Dica: "Dica: Use antes de dormir para uma noite de sono mais tranquila e revigorante."

Step 3: "Finalize"
- "Seque bem os pés e, se quiser, hidrate com um creme. Prepare seu chá relaxante. Saboneteie-se com delicadeza. Pronto! Pés leves e renovados."

Benefícios:
- Alivia cansaço e estresse
- Melhora o sono e promove relaxamento
- Reduz inchaço e retenção de líquidos
- Revitaliza e renova as energias
- Proporciona sensação de leveza e bem-estar
- Um cuidado simples para o corpo e a mente

Fechamento: "Pausar é se permitir. Você merece esse momento."

### BENEFÍCIOS EDUCATIVOS
Título: "Você Sabia?"
Subtítulo: "O escalda-pés é um dos rituais mais antigos de cuidado feminino."
Destaque: "3 a 5 minutos de escalda-pés ativa o sistema nervoso parassimpático (modo descanso)"
Destaque 2: "Em apenas 15 minutos ele acalma, prepara o corpo para um sono profundo, alivia dores e tensões acumuladas."
Benefícios:
- Alivia o cansaço e a sensação de pernas pesadas
- Reduz o estresse
- Proporciona sensação de conforto e bem-estar
- Transforma pequenos minutos em autocuidado real
CTA: "Experimente Agora — R$ 29,90"

### DEPOIMENTOS
Título: "Quem Já Fez a Pausa, Aprova"
Depoimento 1: "Nunca imaginei que 15 minutos pudessem fazer tanta diferença. O cheiro da lavanda me transporta. É meu momento favorito do dia." — Ana Paula, 34 anos
Depoimento 2: "Ganhei de presente da minha irmã e agora compro para mim todo mês. É um carinho que eu mesma mereço." — Carolina, 28 anos
Depoimento 3: "Depois de um dia corrido com as crianças, o ritual Pausa é meu respiro. Recomendo para toda mãe que precisa de um momento só dela." — Mariana, 41 anos
Badge: "+100 mulheres já transformaram seus momentos de descanso"

### CHECKOUT
Badge: "PRÉ-VENDA • EDIÇÃO LIMITADA"
Título: "Kit Pausa — Ritual de Autocuidado"
Subtítulo: "Edição Limitada"
Inclui:
- Escalda-pés relaxante (100g)
- Chá relaxante natural (30g)
- Sabonete floral artesanal (margarida lilás)
- Cartão personalizado exclusivo
- Caixa de presente premium
Preço: "De R$ 49,90" → "Por R$ 29,90" → "ou 3x de R$ 9,97 no cartão"
Benefícios de compra: "Entrega em 30 dias" | "Frete calculado no WhatsApp" | "Pagamento via PIX ou Cartão"
CTA Principal: "Comprar Meu Kit Pausa — R$ 29,90"
CTA Secundário: "Comprar pelo Instagram"
Segurança: "Pedido seguro • Dados protegidos • Entrega garantida"
Garantia: "Não gostou? Entre em contato em até 7 dias após o recebimento."

### LEAD MAGNET
Título: "Ainda Não Está Pronta Para a Pausa?"
Subtítulo: "Tudo bem. Comece com pequenos passos."
Oferta: "Baixe Grátis: 5 Rituais de Autocuidado para Dias Intensos"
Descrição: "Um guia simples e delicado para mulheres que precisam desacelerar, mas não sabem por onde começar."
Benefícios do guia:
- "Ritual de 5 minutos para acalmar a mente"
- "Checklist de autocuidado semanal"
- "Receita de chá relaxante caseiro"
CTA: "Quero Receber no E-mail"
Privacidade: "Seu e-mail está seguro. Nada de spam, só conteúdo que cuida de você."
Sucesso: "Guia enviado! Verifique seu e-mail (e a caixa de spam, por favor)."

### FAQ
1. "Quanto tempo demora para receber meu kit?" — "O prazo de entrega é de 30 dias. Enviamos por transportadora e você recebe o código de rastreio."
2. "Posso comprar apenas um produto do kit?" — "No momento, vendemos apenas o kit completo. Cada item foi pensado para compor o ritual perfeito."
3. "Os produtos são realmente naturais?" — "Sim! Todos os ingredientes são 100% naturais, sem conservantes artificiais ou química agressiva."
4. "Como funciona o pagamento?" — "Aceitamos PIX (com desconto) e cartão de crédito em até 3x sem juros. O pagamento é feito via WhatsApp com total segurança."
5. "Posso presentear alguém?" — "Com certeza! O kit vem em uma caixa premium pronta para presente. Incluímos o cartão personalizado com a mensagem que você quiser."
6. "E se eu não gostar?" — "Entre em contato em até 7 dias após o recebimento. Queremos que você ame sua pausa, mas se não for o caso, conversaremos."

### CTA FINAL
Título: "Você Tem Se Permitido Pausar?"
Subtítulo: "Criamos o Kit Pausa para mulheres que vivem dias intensos e merecem um momento só seu."
CTA: "Quero Minha Pausa Agora — R$ 29,90"
Fechamento: "Respire. Desacelere. Se reconecte. 💜"

### FOOTER
Logo: "Pausa | Rituais de Autocuidado"
Links: Instagram | WhatsApp | E-mail
Links rápidos: O Kit | Como Usar | FAQ | Comprar
Copyright: "© 2025 Pausa | Rituais de Autocuidado. Todos os direitos reservados."
Frase: "Pequenas pausas criam grandes conexões."
Disclaimer: "Resultados de bem-estar podem variar de pessoa para pessoa. Os produtos não substituem tratamentos médicos."


## 8. CHECKLIST DE IMPLEMENTAÇÃO

### Fase 1 — Estrutura (Dia 1)
- [ ] Criar estrutura de pastas
- [ ] Configurar HTML semântico com todas as seções
- [ ] Importar Google Fonts (Playfair Display, Cormorant Garamond, Inter)
- [ ] Configurar CSS base (variáveis, reset, tipografia)

### Fase 2 — Estilo (Dia 1-2)
- [ ] Implementar paleta de cores soft (lilás, off-white, dourado)
- [ ] Criar componentes: botões, cards, badges, divisores dourados
- [ ] Implementar layout responsivo (mobile-first)
- [ ] Adicionar animações de scroll (AOS)
- [ ] Criar elementos decorativos SVG (lavanda, corações)

### Fase 3 — Conteúdo (Dia 2)
- [ ] Inserir todo o copy
- [ ] Adicionar fotos dos produtos (otimizadas para web)
- [ ] Criar/Importar ícones (SVG lilás)
- [ ] Configurar links de CTA (WhatsApp, Instagram)

### Fase 4 — Funcionalidades (Dia 2-3)
- [ ] Implementar formulário de lead
- [ ] Configurar Supabase (tabela 'leads_pausa')
- [ ] Adicionar botão flutuante WhatsApp
- [ ] Implementar FAQ accordion
- [ ] Configurar navegação smooth scroll
- [ ] Implementar carrossel de depoimentos (opcional)

### Fase 5 — Testes (Dia 3)
- [ ] Testar responsividade (Chrome DevTools)
- [ ] Testar formulário (envio e validação)
- [ ] Testar links de CTA (WhatsApp, Instagram)
- [ ] Otimizar imagens (compressão)
- [ ] Verificar performance (Lighthouse)
- [ ] Testar em dispositivos móveis reais

### Fase 6 — Deploy (Dia 3)
- [ ] Subir para GitHub
- [ ] Deploy no Vercel/Netlify
- [ ] Configurar domínio personalizado (opcional)
- [ ] Testar link público
- [ ] Enviar para a Julia aprovar


## 9. LINKS ÚTEIS E REFERÊNCIAS

### Recursos Visuais
- https://unsplash.com (Fotos gratuitas de spa, chá, lavanda, velas)
- https://icons8.com (Ícones gratuitos)
- https://undraw.co (Ilustrações SVG)
- https://storyset.com (Ilustrações animadas)
- https://www.flaticon.com (Ícones de spa, autocuidado)

### Ferramentas
- WhatsApp API (link direto): https://wa.me/55[SEUNUMERO]?text=Olá!%20Quero%20comprar%20o%20Kit%20Pausa%20por%20R$29,90.%20Meu%20nome%20é:%20
- Instagram Direct: https://instagram.com/pausaautocuidado
- Supabase (database): https://supabase.com
- Vercel (hospedagem): https://vercel.com
- Netlify (hospedagem): https://netlify.com
- Google Fonts: https://fonts.google.com (Playfair Display, Cormorant Garamond, Inter)
- TinyPNG (compressão de imagens): https://tinypng.com

### Cores de Referência (das imagens)
- Lilás principal: #9B7CB6
- Lilás claro: #B8A9C9
- Lilás escuro: #7A5F94
- Dourado: #C9A96E
- Off-white: #F8F5F0
- Bege: #EDE8E0
- Roxo texto: #4A3F5C


## 10. NOTAS IMPORTANTES PARA O DESENVOLVEDOR

1. **Performance**: Otimizar todas as imagens antes de subir (TinyPNG). Target: < 2MB total de imagens. Usar lazy loading em imagens abaixo da dobra.

2. **SEO Básico**:
   - Title: "Kit Pausa | Rituais de Autocuidado — R$ 29,90"
   - Meta description: "Transforme pequenos momentos em experiências únicas de cuidado. Kit Pausa: escalda-pés, chá relaxante, sabonete artesanal e cartão personalizado. Compre agora!"
   - Open Graph tags para compartilhamento no WhatsApp/Instagram
   - Keywords: autocuidado, kit de autocuidado, escalda-pés, chá relaxante, ritual de autocuidado, presente para mulher

3. **Pixel de Rastreamento**:
   - Adicionar Meta Pixel (se a Julia tiver) para rastrear visitas e conversões
   - Google Analytics 4 para métricas de comportamento

4. **Acessibilidade**:
   - Contraste mínimo 4.5:1 para textos (testar lilás sobre off-white)
   - Alt text em todas as imagens (descrições sensoriais)
   - Navegação por teclado funcional
   - ARIA labels onde necessário
   - Focus states visíveis nos botões

5. **Backup**: Manter backup do código no GitHub a cada etapa concluída.

6. **Imagens dos Produtos**: Usar as fotos que a Julia já tem no Instagram (flat lays, kit aberto, produtos individuais). Se precisar de mais, pedir para ela enviar.

7. **Mobile First**: Desenvolver primeiro para mobile (360px), depois expandir para desktop. A maioria dos acessos de e-commerce feminino vem do celular.

8. **Velocidade de Carregamento**: Preload da fonte Playfair Display e da imagem do hero. Usar font-display: swap.

9. **Formulário de Lead**: Se não quiser usar Supabase agora, pode usar:
   - Formspree (gratuito, 50 envios/mês)
   - EmailJS (envia direto para o e-mail da Julia)
   - Google Forms (mais simples, menos profissional)

10. **Checkout**: Como o pagamento é via WhatsApp/Direct por enquanto, o botão de compra deve:
    - Abrir WhatsApp com mensagem pré-preenchida
    - Ter destaque visual máximo (gradiente, sombra, pulse)
    - Estar presente em múltiplos pontos da página (hero, após produtos, checkout, footer)

11. **Tom de Voz**: Toda a copy deve soar como uma amiga querida, nunca agressiva. Não usar urgency tóxica ("COMPRE AGORA OU PERCA"). Usar convite gentil ("Você merece esse momento", "Que tal começar hoje?").

12. **Elementos Decorativos**: Manter equilíbrio — não sobrecarregar a página com muitos elementos. A estética é minimalista e respirada. Usar folhas de lavanda e corações com moderação, nos cantos ou como divisores sutis.


# ============================================================
# FIM DO DOCUMENTO
# ============================================================
# Copie este documento completo e cole no Kimi do Antigravity
# para que ele gere o código da landing page.
# ============================================================
