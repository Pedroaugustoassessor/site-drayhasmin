# Site da Dra. Yhasmin Moreira · Estética Avançada

Site de uma página da clínica de estética da Dra. Yhasmin Moreira. Está no ar em
**https://drayhasminmoreira.com.br** (hospedado no Netlify, domínio no registro.br).
Quem pede as mudanças é leigo em tecnologia: responda em português, de forma simples.

## Estrutura

- `site/` — tudo que vai para o ar. Só essa pasta é publicada (ver `netlify.toml`).
  - `index.html` — conteúdo e textos da página.
  - `styles.css` — visual. Cores e fontes ficam no `:root`, no topo. Ajustes de
    celular ficam no bloco "AJUSTES PARA CELULAR" (no fim do arquivo há várias
    camadas de ajustes; as regras mais abaixo sobrescrevem as de cima).
  - `script.js` — interações. A lista `PROCEDIMENTOS`, no topo, alimenta os pontos
    na foto, a faixa animada e a lista de procedimentos de uma vez só. A lista
    `DEPOIMENTOS`, logo abaixo, alimenta a seção de depoimentos (`{ nome, texto }`);
    vazia, a seção e o link "Depoimentos" do menu ficam escondidos. Só colocar
    depoimentos reais que ela mandar, nunca inventar.
  - `assets/` — fotos (`yhasmin.webp` é a foto principal; `foto-0xx.jpg` são do
    ensaio da fotógrafa Lorena de Paula Gonçalves), ícones e imagem de prévia.
- `netlify.toml` — diz ao Netlify para publicar só a pasta `site/`.
- `.claude/launch.json` — servidor local de prévia (`python3 -m http.server 5173 --directory site`).

## Seções da página (na ordem)

1. Tela de carregamento com a assinatura "YM" sendo desenhada.
2. Primeira tela: foto, "Dra. Yhasmin Moreira", pontos no rosto/corpo que mostram
   o nome do procedimento ao passar o mouse (só texto, **sem** foto ampliada), pincel
   dourado suave e a assinatura "YM" se desenhando em repetição sobre a foto.
3. Faixa animada com os procedimentos.
4. Assinatura que se escreve conforme a rolagem ("Com carinho,").
5. Quem sou eu (retrato + frase que acende palavra por palavra; os números foram
   tirados a pedido dela).
6. Galeria de fotos com parallax e frase.
7. Minha história (linha do tempo de 4 capítulos).
8. Procedimentos (lista que abre ao clicar).
9. Depoimentos (mensagens de pacientes pelo WhatsApp, em balões numa faixa contínua
   que desliza sozinha; para com o mouse em cima ou ao tocar). Escolha dela, no lugar
   de carrossel. Escondida enquanto `DEPOIMENTOS` estiver vazia.
10. Planos (3 cartões).
11. Contato (WhatsApp, Instagram, endereço, horários) e rodapé.

## Decisões já tomadas (não desfazer sem pedirem)

- Inspiração: site landonorris.com (efeitos de mouse, rolagem, assinatura).
- Fontes: títulos em Playfair Display; nome da primeira tela em Cormorant Garamond
  (mais delicado); assinaturas cursivas em Herr Von Muellerhoff.
- A assinatura "YM" (primeira tela e carregamento) é um desenho em SVG feito a partir
  de uma referência enviada pela cliente: traço fino, "Y" com haste longa, "M" com
  laço e um laço horizontal que vira um risco longo.
- Ela **não gostou** de: fotos ampliadas de partes do corpo, efeito de pincel forte
  e opaco, letra cursiva muito "de fonte" na assinatura principal.
- Cores: fundo quase preto `#0e0b0a`, nude/champanhe `#d9b28c`, creme `#f4ece4`.

## Já atualizado com dados reais

- WhatsApp (34) 99135-9911, endereço (Praça Vovó Neném, 359 – Sala 704, Patos de Minas – MG).
- Os 7 procedimentos, os planos Light / Pro / Black e a história em 4 capítulos.
- Instagram @drayhasminmoreira e horário: segunda a sexta, 09:00 às 19:00.

## Ainda com texto de exemplo (trocar quando ela mandar os dados)

- Número do CRBM e crédito da fotógrafa, se ela quiser.

## Como publicar uma mudança

1. Editar os arquivos dentro de `site/`.
2. Ao mudar `styles.css` ou `script.js`, aumentar o número de versão no `index.html`
   (`styles.css?v=…` e `script.js?v=…`), para os celulares não usarem a versão antiga.
3. Conferir no navegador (computador e celular, ~390px de largura).
4. Fazer commit e push no GitHub (`main`). O Netlify está ligado ao repositório e o
   site atualiza sozinho em ~1 minuto.

**Economize publicações:** no plano grátis do Netlify, cada push no `main` gasta
créditos, e a cota do mês acabou em dezembro de 2026 depois de vários pushes seguidos.
Junte vários ajustes e faça **um push só** no fim de cada rodada de alterações, e só
depois de conferir tudo no navegador local. Se as publicações estiverem pausadas
("Production deploys are paused" no Netlify), os pushes ficam como "skipped" e não
sobem sozinhos quando a cota renovar: depois da renovação, é preciso publicar de novo
(um push novo ou "Retry deploy" no Netlify).

O repositório é **público** de propósito: no plano grátis do Netlify, repositório
privado só aceita um colaborador, e duas contas editam este projeto. Por isso, nunca
coloque senhas, tokens ou documentos pessoais no repositório.
