# Taurivan — um produto KosterTI

Site estático com páginas independentes do Taurivan, com a identidade visual e as regras de layout do [site da KosterTI](https://www.kosterti.com/index.html).

Abra `index.html` no navegador ou sirva a pasta localmente:

```sh
python3 -m http.server 8000
```

Acesse `http://localhost:8000`. Não exige instalação de dependências nem etapa de build.

## Páginas e navegação

Cada assunto tem seu próprio arquivo HTML, seguindo a estrutura de navegação do site KosterTI:

| Página | Arquivo | Conteúdo |
| --- | --- | --- |
| Início | `index.html` | Carrossel e breve apresentação do produto |
| Plataforma | `plataforma.html` | Benefícios, componentes, instalação e atualizações |
| Módulos | `modulos.html` | Solvers, resultados, validações e workflows |
| Como funciona | `como-funciona.html` | As seis etapas de uso |
| Requisitos | `requisitos.html` | Sistemas, hardware e tabela completa por componente |
| Perguntas | `perguntas.html` | Licenciamento, dados, IA e suporte |
| Contato | `contato.html` | Informações comerciais e formulário para preparar a mensagem |
| Privacidade | `privacidade.html` | Tratamento dos dados preenchidos no site |

O menu usa links para arquivos HTML e destaca a página atual no desktop e no celular. Os arquivos abrem diretamente e funcionam em hospedagem estática, sem roteamento especial ou carregamento de conteúdo por JavaScript. Todas as páginas usam o mesmo cabeçalho, rodapé, CSS e script. O carrossel é inicializado apenas na página inicial; o formulário, apenas na página de contato.

## Identidade e dimensões

`assets/css/kosterti.css` é uma cópia local do [CSS original da KosterTI](https://www.kosterti.com/assets/css/style-canonical.css), consultado em 3 de dezembro de 2026. `style.css` complementa esse arquivo para o conteúdo do produto, acessibilidade e formulário de contato.

- Conteúdo com 92% da largura disponível, limitado a 1.120 px; a partir de 1.280, 1.536 e 1.920 px de tela, os limites passam a 1.240, 1.360 e 1.600 px.
- Cabeçalho de 110 px: logotipo de 60 px e espaçamento vertical de 25 px em cada lado.
- Azul `#0080c0`, amarelo `#fecc36` e fundo cinza `#e0e0e0`.
- Mesma família tipográfica: Cambria, Hoefler Text, Liberation Serif, Times e Times New Roman.
- Área principal e seções com 80 px de espaçamento vertical em cada lado.
- Carrossel com colunas na proporção 1,2 / 0,8, intervalo de 24 px e área mínima de 500 px em desktop (450 px em tablet).
- Cartão de imagem com 320 px de altura em desktop, 280 px em tablet e 240 px em celular.

O logotipo KosterTI, o favicon e as bandeiras foram obtidos do site de referência e são servidos localmente. O ícone das abas usa o favicon oficial da KosterTI em todas as páginas. O logotipo oficial do Taurivan veio do site do produto. `assets/img/taurivan-logo-branco-kosterti.svg` preserva o logotipo original; `assets/img/taurivan.svg` mantém sua geometria e adapta apenas o branco para o azul KosterTI, para uso no cartão branco. Textos e links de navegação são dedicados ao produto.

O carrossel permite navegação pelos indicadores, botões, teclas direcionais e gestos horizontais. Os slides fora de exibição ficam fora da navegação por teclado. O menu móvel fecha pelo botão, por Escape, pelo fundo ou ao escolher um link.

O formulário de contato prepara e copia uma mensagem; não envia nem armazena os dados. O e-mail exibido é o mesmo do rodapé oficial da KosterTI: `contact@kosterti.com`.

## Conteúdo do produto

As informações foram consultadas em 3 de dezembro de 2026 no [site indicado do Taurivan](https://taurivan.com.br/en/) e na sua versão oficial em português. As páginas locais preservam as informações da fonte:

- [Apresentação](https://taurivan.com.br/pt-BR/): integração ao FreeCAD, público e benefícios.
- [Plataforma](https://taurivan.com.br/pt-BR/plataforma/): servidor, estações, acesso pelo navegador, IA, instalação e atualizações.
- [Módulos](https://taurivan.com.br/pt-BR/modulos/): tabela completa com solvers e casos de validação publicados.
- [Como funciona](https://taurivan.com.br/pt-BR/como-funciona/): as seis etapas, da instalação aos resultados.
- [Requisitos](https://taurivan.com.br/pt-BR/requisitos/): sistemas, tabela completa por componente e configuração de referência.
- [Contato e licenciamento](https://taurivan.com.br/pt-BR/contato/) e [licenças de terceiros](https://taurivan.com.br/pt-BR/licencas-terceiros/).

O status **Taurivan 0.1 — em desenvolvimento** acompanha a apresentação e o rodapé. Visualização 3D e simulação rápida por IA mantêm a indicação específica de desenvolvimento. Os números de validação são os publicados pela fonte para os casos indicados; os requisitos são estimativas da versão 0.1. Nenhum benchmark do produto foi executado neste projeto. A galeria original ainda não possui imagens de simulação, por isso não foram criados resultados ou capturas fictícios.

As tabelas permitem rolagem horizontal em telas menores. A tabela completa de requisitos fica visível na página dedicada a requisitos.

## Verificação

Comparação realizada no Chrome com a referência: cabeçalho, largura do conteúdo, área principal, grade e cartão de imagem com dimensões idênticas em desktop. Larguras responsivas comparadas em 375, 768, 1.024, 1.280, 1.440, 1.600 e 1.920 px. Layout adicionalmente conferido em 320, 390 e 2.560 px, sem transbordamento horizontal ou imagens ausentes. Navegação móvel, controles do carrossel, teclado e formulário verificados no navegador. As páginas independentes também foram verificadas por acesso direto, links de navegação, destaque da página atual, histórico do navegador, imagens e tabelas responsivas.
