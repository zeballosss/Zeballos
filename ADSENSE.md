# Anúncio discreto no site

O espaço para **um** anúncio responsivo está entre “A galera” e “Os jogos”. Ele só aparece quando os dois IDs reais estiverem configurados em `ads/config.js`. Não há ID nem anúncio ativo agora.

O AdSense exige um titular de pelo menos 18 anos. Se o dono do site for menor, um pai ou responsável precisa cadastrar uma conta própria e receber os pagamentos. Não use data de nascimento falsa.

1. O adulto cadastra `https://zeballosetec.vercel.app/` na conta AdSense.
2. Para a análise do site, adiciona no `<head>` de `index.html` **somente o código de verificação que o AdSense fornecer**, como a meta tag `google-adsense-account`. Sem conta real, não há código para adicionar.
3. Após a aprovação, cria em AdSense → Anúncios → Por bloco de anúncios → Display um anúncio responsivo.
4. Copia o identificador `ca-pub-...` e o número `data-ad-slot` para `ads/config.js` e publica a alteração. Não coloque login ou dados bancários no repositório.
5. Confere se anúncios e política de privacidade estão corretos. Se usar anúncios personalizados, o responsável também deve configurar os avisos e escolhas de privacidade exigidos pelo AdSense para os visitantes aplicáveis.

Não clique nos próprios anúncios e não peça aos amigos que cliquem. O Google decide se aprova o site e quando os anúncios aparecem; visitantes não geram dinheiro automaticamente.
