# Decola G9 · como colocar no ar

Jogo da reunião da Feira do Conhecimento 2027 ("Do Quintal às Estrelas"). O **telão** mostra o universo com os 4 foguetes. Os professores respondem pelo **celular**, e cada astro que o foguete do segmento alcança revela um subtema.

## Arquivos

- `telao.html`: abra no computador ligado ao telão.
- `celular.html`: a página que os professores abrem pelo QR code (o telão gera o QR sozinho).
- `shared.js`: subtemas, categorias, pontuação e conexão. Não precisa mexer.
- `config.js`: o **único** arquivo que você edita (passo 2).
- `supabase.sql`: cria as tabelas no Supabase (passo 1).

## 1. Criar o banco de dados gratuito (uns 5 minutos)

1. Entre em https://supabase.com, faça login (dá para usar a conta Google) e clique em **New project**. Escolha um nome (ex.: decola-g9), crie uma senha qualquer e a região **South America (São Paulo)**.
2. Quando o projeto terminar de criar, abra **SQL Editor**, clique em **New query**, cole todo o conteúdo de `supabase.sql` e clique em **Run**.
3. Abra **Project Settings > API** (ou **Data API**) e copie dois valores:
   - **Project URL** (algo como `https://abcd1234.supabase.co`);
   - a chave **anon public** (uma sequência longa que começa com `eyJ...`).

## 2. Colar os dados no `config.js`

```js
window.G9_CONFIG={
  SUPABASE_URL:'https://abcd1234.supabase.co',
  SUPABASE_ANON_KEY:'eyJ...'
};
```

## 3. Publicar a pasta num site (grátis)

As 4 páginas precisam estar na internet para os celulares acessarem. O jeito mais simples:

- **Netlify Drop**: entre em https://app.netlify.com/drop, faça login e arraste a pasta inteira. Ele devolve um endereço como `https://decola-g9.netlify.app`.
- Ou **GitHub Pages**, se você já usa o GitHub.

Abra `https://SEU-ENDERECO/telao.html` no computador do telão. O QR code e o link de entrada aparecem na tela.

## 4. No dia da reunião

1. **Abrir sala**: aparecem o QR code, o link e o código da partida. Os professores entram, digitam o nome e escolhem o segmento. O contador de cada segmento sobe na hora.
2. **Começar rodada**: a categoria aparece no telão e no celular, com 25 segundos. Cada professor manda **uma** palavra. Se ele digitar errado, o celular pergunta **"Você quis dizer…?"**.
3. Ao fim do tempo, o telão mostra o **mural de respostas** com os pontos:
   - palavra única na sala: 80;
   - rara: 60;
   - boa: 40;
   - conhecida: 20;
   - comum: 10.

   As palavras óbvias da categoria (como "Sol" em "Algo que brilha no céu") nunca passam de 10. Toque numa palavra para **anular** uma resposta que não vale.
4. **Decolar foguetes**: cada segmento recebe a **média** de pontos dos seus professores. O foguete sobe pela trilha e, ao alcançar um astro, a câmera viaja até ele e o **subtema é revelado** no telão (e aparece no celular de quem é daquele segmento).
5. São 7 rodadas. No fim, a **revelação final** mostra os subtemas que faltaram e o **pódio** de chegada às estrelas.

Atalhos no telão: **espaço** ou **→** fazem a próxima ação e **F** liga a tela cheia. O botão **Menu** tem: tela cheia, mostrar o QR de novo e nova partida.

## Ensaiar sem internet

Com o `config.js` vazio, o jogo roda em **modo ensaio**: abra `telao.html` e, no mesmo navegador, abra outras abas com `celular.html?g=CÓDIGO`. O Menu ganha o botão **Simular 100 professores**, que preenche as respostas para você ver o jogo completo.

## Cuidados

- Para não perder o placar, use sempre o mesmo navegador no computador do telão (ele guarda a partida). **Nova partida** zera tudo.
- O plano gratuito do Supabase aguenta 200 conexões ao mesmo tempo, folga suficiente para 100 professores.
- Qualquer pessoa com o link pode participar, o que é adequado para uma reunião interna. Depois do evento, pode apagar o projeto no Supabase.
