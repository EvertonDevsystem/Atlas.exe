# Atlas Dev — Guia de Linguagens e Ferramentas

Site educacional multi-página desenvolvido para o Técnico em Desenvolvimento de Sistemas
(Etec). Cada página explica **o que a linguagem/tecnologia faz**, traz **exemplos de código
com comentários**, **tabelas de consulta**, **ferramentas para instalar**, **onde usar no
mercado** e **exercícios por nível** (básico, intermediário, avançado).

## Como abrir localmente

1. Extraia/abra a pasta `atlas-dev`.
2. Dê duplo clique em `index.html` (abre no navegador, sem servidor).
3. Recomendado: instale a extensão **Live Server** no VS Code e clique em
   *Open with Live Server* (recarrega automático a cada alteração).

Não é necessário instalar nada: Bootstrap, Bootstrap Icons e highlight.js são carregados
por CDN. As únicas dependências locais são `assets/style.css` e `assets/app.js`.

## Estrutura de arquivos

```
atlas-dev/
├─ index.html          # Java (página principal / hero do Atlas)
├─ csharp.html         # C# / .NET, ASP.NET, Unity, EF Core
├─ python.html         # Python, Flask, Django, pandas, automação
├─ c.html              # C, ponteiros, structs, embarcados/IoT
├─ cpp.html            # C++, STL, RAII, Qt, Unreal
├─ html.html           # HTML5, semântica, formulários, acessibilidade, SEO
├─ css.html            # CSS3, Flexbox, Grid, responsivo, Bootstrap/Tailwind
├─ php.html            # PHP, PDO, sessões, Laravel, WordPress, segurança
├─ mobile.html         # Android/Kotlin, Flutter, React Native, MAUI, no-code
├─ infografico.html    # Pilha web, DOM, API REST, JSON, Bootstrap, bancos SQL/NoSQL
├─ grade.html          # Grade curricular do curso + interligação com as páginas + TCC
├─ assets/
│  ├─ style.css        # Tema claro/escuro, cards, código, tabelas, timeline, responsivo
│  └─ app.js           # Navbar/rodapé injetados, tema persistido, copiar código, filtro
└─ README.md
```

## Stack técnica utilizada nas páginas

- **Bootstrap 5.3.8** (CDN) — grid, navbar responsiva, cards, tabelas e componentes.
- **Bootstrap Icons 1.11.3** (CDN) — ícones por linguagem e seção.
- **highlight.js 11.9.0** (CDN, tema Atom One Dark) — destaque de sintaxe dos blocos de código.
- **Vanilla JavaScript** — sem frameworks pesados; o `app.js` injeta navegação, tema e utilitários.

## Páginas e o que cada uma cobre

| Página | Tecnologias e tópicos principais |
|---|---|
| `index.html` | História do Java, JDK/IDE/Maven, tipos, controle, POO, Collections, exceções, JDBC, Spring Boot, threads, Swing, glossário |
| `csharp.html` | .NET SDK, tipos e nullables, LINQ, async/await, EF Core, Minimal API, System.Text.Json, delegates, WPF/MAUI, Unity |
| `python.html` | Instalação e venv/pip, type hints, coleções, funções/decoradores, POO, arquivos/CSV, pandas/matplotlib, Flask/Django, requests |
| `c.html` | GCC, E/S, funções, arrays/strings, ponteiros, structs/enum, heap, arquivos, bitwise, Makefile, tabelas da stdlib |
| `cpp.html` | Relação com C, g++/CMake, templates, RAII, STL, smart pointers, ranges, Qt, Unreal, conceitos modernos |
| `html.html` | Anatomia, semântica, texto/listas, links/imagens, formulários, tabelas, mídia, SVG/Canvas, dialog/details, SEO, ARIA, glossário de tags |
| `css.html` | Seletores e especificidade, variáveis/tema, box model, tipografia/unidades, Flexbox, Grid, media/container queries, animações, frameworks |
| `php.html` | XAMPP, superglobais, arrays/match, funções, sessões/cookies, POO moderna, PDO, JSON/cURL, hash/segurança, Laravel/Blade, WordPress |
| `mobile.html` | Android Studio/Kotlin, Flutter/Dart, React Native, .NET MAUI, Kodular/no-code, Room, permissões, keystore/AAB, Play Store |
| `infografico.html` | Pilha web em camadas, árvore DOM e eventos, API REST/fetch, JSON, componentes Bootstrap, MySQL/PostgreSQL/SQLite/SQL Server/MongoDB/Redis, SQL avançado |
| `grade.html` | 12 disciplinas da ementa, tabela disciplina→página, TCC (fases, stack, sumário ABNT, checklist), bibliografia, competências |

## Convenções visuais e de código

- Navbar e rodapé são injetados por `assets/app.js` nos elementos `#atlas-navbar` e
  `#atlas-footer`; cada página carrega `assets/style.css` e `assets/app.js`.
- Tema claro padrão; botão lua/salterna escuro e a escolha persiste em
  `localStorage("atlas-theme")`.
- Blocos de código usam `<div class="code-wrap">` com `<div class="code-label">` e
  `<pre><code class="language-X">`; o botão **Copiar** é adicionado pelo `app.js`.
- Filtro de busca na navbar: qualquer página com elemento `.search-item` é filtrada ao digitar.

## Sugestão de estudo por ordem

1. `html.html` → `css.html` → `infografico.html` (DOM/API/JSON) — base web.
2. `python.html` ou `index.html` (Java) — lógica e POO.
3. `c.html` → `cpp.html` — memória e sistemas.
4. `csharp.html` e `php.html` — backend e mercado corporativo.
5. `mobile.html` — app conectado à API do infográfico.
6. `grade.html` — organizar o TCC integrando todas as partes.
