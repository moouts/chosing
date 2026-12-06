# VOLUME EM PIXEL — linguagem de ilustração CHOSING©

Pixel art isométrica 2:1 em modo noturno (referência 06): fundo preto, superfícies escuras e um contorno claro de 1 px que desenha a cena. A técnica é a da pixel art isométrica de jogo (referência: Habbo Hotel); nenhum prédio, sprite, personagem, móvel ou elemento visual do jogo é copiado. O loader (C pixelado girando) é outra peça e não segue este critério.

## 1. Critérios técnicos
1. **Projeção 2:1**: toda aresta inclinada anda exatamente 2 px na horizontal para 1 px na vertical; degraus sempre iguais; verticais retas; nenhum outro ângulo.
2. **Grade de piso**: losango de 32×16 px em 1×; alturas em múltiplos de 8 px; todo objeto apoiado na grade.
3. **Resolução nativa e escala inteira**: cada cena é desenhada em 1× e só ampliada por fator inteiro (2×, 3×, 4×…) com vizinho mais próximo (`imageSmoothingEnabled = false`, `image-rendering: pixelated`). Em cada tela: o maior fator inteiro que caiba na área segura da cena, contando o DPR; sobra vira margem ou corte, nunca esticamento. Posições sempre em pixel inteiro.
4. **Sem antialias**: curvas em degraus. Xadrez 50% só em área pequena (vidro, sombra, reflexo).

## 2. Cor: modo noturno (substitui o contorno #000 e os tons por face anteriores)
Rampa neutra de ilustração, 10 cinzas sem matiz:
`#000000 · #111111 · #1C1C1C · #262626 · #3A3A3A · #5C5C5C · #8C8C8C · #D4D4D2 · #F5F5F3 · #FFFFFF`

- **Fundo**: #000 (ou o fundo do card onde a cena entra: #111 no card "governo").
- **Superfícies escuras**: topo #3A3A3A · face esquerda #262626 · face direita #1C1C1C · piso e terreno #111111.
- **Contorno CLARO de 1 px**: #F5F5F3 na silhueta e nas arestas principais de cada objeto (topo/lado, quina frontal). Só o objeto da frente desenha a linha entre dois objetos.
- **Detalhes internos** (frisos, caixilhos, juntas, faixas de rua): #5C5C5C ou #8C8C8C.
- **Luz**: janelas acesas, vidro e brilho de aresta em #D4D4D2 ou #FFFFFF. No máximo 25% das janelas acesas, em padrão irregular mas por andar (corridas contíguas num andar), nunca ruído.
- **Fundo distante (skyline)**: silhuetas #111111 com contorno #262626 e janelas em grade #1C1C1C, pintadas numa parede de cenário; bem menos contraste que o primeiro plano.
- **Árvores**: copas redondas #D4D4D2 com sombra interna #8C8C8C, em cachos. **Nuvens**: só contorno #F5F5F3.

## 3. Checklist de detalhe (nível das referências 01–05)
Cada prédio principal tem:
- base (embasamento);
- entrada com marquise, degraus e capacho;
- pelo menos 2 recuos de volume;
- frisos horizontais claros entre blocos;
- grade de janelas que muda de desenho por tipo de andar (alta, grade, fita, larga);
- uma faixa vertical de vidro (pano de vidro);
- no mínimo 4 elementos de cobertura: antena, caixa d'água, ar-condicionado, painel solar, guarda-corpo, heliponto ou terraço com mobiliário.

Cada cena tem entorno: calçada; rua com faixa tracejada; pelo menos 6 árvores de 2 tipos; postes; cerca ou cerca viva; pelo menos 2 carros comuns (sem viaturas); skyline ao fundo sobre uma parede de cenário. Primeiro plano sobrepõe o segundo; nada solto no vazio.

## 4. Pessoas
~16 px em 1×, contorno claro, em pequenos grupos, sem traços que identifiquem alguém. Time CHOSING: camiseta #000 com © de 2 px (com capacete na obra). Nunca clientes nem pessoas reais.

## 5. Exemplos: as 3 cenas da home
- **A · Para empresas** (320×300, fundo #000, preenche o card): rua diagonal com galpão (portão de enrolar, lanternim) → prédio médio de 5 andares (2 recuos, pano de vidro, caixa d'água) → torre de 14 andares (2 recuos, frisos, guarda-corpo, heliponto, antena, painéis solares). Átrio de vidro do térreo ao topo com racks e LEDs #FFF de 1 px. Pátio com cerca viva, árvores e postes; sem carros nem pessoas (pedido do cliente).
- **B · Para instituições governamentais** (320×300, fundo #111, preenche o card): edifício público com escadaria larga, colunata de 6 colunas e frontão escalonado; torre-arquivo com cúpula e janelas em fita mostrando estantes; praça com chafariz, bancos e 3 mastros com bandeiras lisas; trilha de 8 placas numeradas 01–08 (pixel 3×5) do portão à escadaria; anexo baixo com cerca viva e estacionamento. Sem pessoas, sem brasão, sem símbolo.
- **C · Vamos construir juntos.** (300×380, fundo #000): canteiro com o C© (anel + C extrudado), base pronta com janelas e frisos, topo em estrutura de pilares e vigas claras; andaimes; grua de torre içando o bloco de fachada até o encaixe; 6 pessoas do time de capacete; paletes, tubos, betoneira, contêiner; tapume com a placa "CHOSING© // EM CONSTRUÇÃO" (pixel 3×5); rua, árvores e skyline.

## 6. Movimento
Sempre em pixel inteiro, em passos, como camadas de pixels sobre o PNG 1× (nunca re-render 3D por quadro).
- Entrada: a cena "chega em resolução", o fator vai de 1× até o final em 0,6 s, quando entra na tela.
- Empresas: LEDs dos racks piscando.
- Governo: as placas da trilha acendem em sequência 01→08 a cada 5 s.
- Obra: a grua desce o bloco até o encaixe em 1,6 s, para, sobe sem bloco e repete a cada 7 s.
- Janelas acendem e apagam de vez em quando, uma por vez.
- Hover nos cards: o detalhe vivo roda uma vez na hora.
- `prefers-reduced-motion`: cenas paradas no quadro final.

## 7. Código
- `assets/px-city.js`: motor do modo noturno. Projeção exata por inversão (centro do pixel), z-buffer, caixas, cilindros, cúpulas, sprites de pé, contorno claro e arestas internas, fonte 3×5, saída em índices da rampa.
- `assets/px-city-kit.js`: janelas por tipo de andar, vidro, parede com skyline, nuvens, chão, calçada, cerca, cerca viva, árvores, postes, carros, pessoas, placas.
- `assets/px-city-a.js`, `-b.js`, `-c.js`: as três cenas da home.
- `tools/px-build.js`: gera `assets/illus/{empresas,governo,obra}.png` (1×, fundo do card) e `assets/illus/illus-data.js` (LEDs, janelas, carro, placas, bloco e gancho).
- `home-illus.js`: compõe as camadas sobre o PNG e amplia pelo fator inteiro.
- `assets/px-iso.js` + `assets/px-scenes.js`: motor e cenas anteriores (vertentes, manual, login). No manual, a saída deles é mostrada no modo noturno (contorno claro).
