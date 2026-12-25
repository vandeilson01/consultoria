# Como publicar

## GitHub

1. Crie um repositório vazio no GitHub.
2. Extraia este ZIP e abra o terminal dentro da pasta.
3. Execute `git init`, `git add .`, `git commit -m "Site de consultoria em TI"` e `git branch -M main`.
4. Conecte o repositório com `git remote add origin URL_DO_SEU_REPOSITORIO` e execute `git push -u origin main`.

## Vercel

Importe o repositório no painel da Vercel. A configuração `vercel.json` já define `pnpm build` como comando de build e `dist/public` como pasta publicada. A aplicação funciona como site estático: o formulário abre o aplicativo de e-mail do visitante e os botões de WhatsApp, LinkedIn e GitHub são links diretos.

## Dados de contato configurados

O site apresenta Vandeilson Fernandes como Professor de TI do Estado do Maranhão, com atuação em tecnologia, robótica e design. Usa `vandeilson.of@gmail.com`, WhatsApp `+55 98 98477-9021` e o LinkedIn informado. A seção Tecnologias reúne linguagens, frameworks, infraestrutura, dados, automação e inteligência artificial; os cards da seção Projetos apontam para os repositórios reais fornecidos.
