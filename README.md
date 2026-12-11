# Site NivelTI Soluções (v2, Astro)

Site institucional da NivelTI com várias páginas: home, serviços (uma página por serviço), cases, sobre e contato. Gerado com [Astro](https://astro.build) como site estático e publicado no GitHub Pages em `niveltisolucoes.com`.

## Estrutura

```
src/
  data/site.ts            ← WhatsApp, e-mail, Instagram, região, menu (edite aqui)
  content/servicos/*.md   ← um arquivo por serviço (vira /servicos/<nome-do-arquivo>/)
  content/cases/*.md      ← um arquivo por case (vira /cases/<nome-do-arquivo>/)
  content.config.ts       ← campos obrigatórios de serviços e cases
  pages/                  ← rotas do site
  components/             ← topo, rodapé, cards, faixa de CTA, ícones
  layouts/Base.astro      ← <head>, SEO, CSP, JSON-LD
  styles/global.css       ← cores e fontes do Manual da Marca
public/
  img/                    ← logo NivelTI e logos dos clientes (versões brancas, para fundo escuro)
  js/site.js              ← menu mobile e formulário → WhatsApp
  CNAME, robots.txt, favicon.png
.github/workflows/deploy.yml ← build e deploy automático no push para main
```

`rascunhos/` guarda conteúdo fora do ar (ex.: serviço de criação de sites, retirado em 10/12/2026). Para voltar com ele, mova o arquivo para `src/content/servicos/sites.md`.

## Rodar no computador

Requisito: Node.js 22 ou mais novo.

```powershell
cd E:\LearteOS\20-Consultoria\Site-NivelTI-astro
npm install          # só na primeira vez
npm run dev          # abre em http://localhost:4321 e recarrega ao salvar
npm run build        # gera a versão final em dist\
npm run preview      # serve o dist\ para conferir antes de publicar
```

## Tarefas comuns

**Adicionar um case**
1. Coloque o logo (de preferência versão branca/transparente) em `public/img/`.
2. Copie `src/content/cases/cdg-engenharia.md` para `src/content/cases/<cliente>.md`.
3. Preencha o cabeçalho (`cliente`, `setor`, `logo`, `resumo`, `ordem`, `tags`, `servicos`, `entregas`) e o texto.
4. Opcional: adicione `depoimento:` com `texto`, `autor` e `cargo`.
5. `npm run build`: se faltar algum campo, o build falha e diz qual.

**Adicionar ou editar um serviço:** mesmo processo em `src/content/servicos/`. O campo `icone` aceita os nomes definidos em `src/components/Icon.astro` (headset, server, ticket, activity, code, shield…).

**Trocar telefone, e-mail ou Instagram:** edite só `src/data/site.ts`.

## Publicar (primeira vez: substituir o site antigo)

O repositório `niveltisolucoes/niveltisolucoes` hoje publica o HTML antigo direto da raiz. Para trocar pelo site novo:

1. Faça backup do site antigo: no repo atual, commite o que estiver pendente e crie a tag `v1-html`.
2. Em uma branch nova, apague os arquivos antigos (`index.html`, `css/`, `js/`, `assets/`, `.nojekyll`, `.github/workflows/pages.yml`) e copie o conteúdo desta pasta (sem `node_modules/` e `dist/`).
3. No GitHub: *Settings → Pages → Source* deve estar em **GitHub Actions** (já está, por causa do workflow antigo).
4. Faça merge na `main`. O workflow `deploy.yml` roda o build e publica. Acompanhe em *Actions*.
5. Confira `https://www.niveltisolucoes.com` e o certificado HTTPS.

**Voltar para o site antigo:** reverta o merge na `main` (ou restaure a tag `v1-html`) e faça push.

## Segurança

- A `Content-Security-Policy` em `Base.astro` só permite scripts, estilos e fontes do próprio domínio. Por isso o CSS sai em arquivo (`inlineStylesheets: 'never'`), o JS fica em `public/js/site.js` e as fontes são locais (`@fontsource`), sem Google Fonts nem CDN.
- O formulário não envia dados para servidor: ele monta a mensagem e abre o WhatsApp.
