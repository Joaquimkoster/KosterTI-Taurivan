# Taurivan — um produto KosterTI

Site estático em português, inglês, espanhol e alemão, com inglês como idioma padrão e a identidade visual do [site da KosterTI](https://www.kosterti.com/index.html). Não exige dependências nem etapa de build.

Abra `index.html` diretamente no navegador ou sirva a pasta localmente:

```sh
python3 -m http.server 8000
```

Acesse `http://localhost:8000`.

## Apresentação nos monitores

As dez páginas carregam `viewport.js` antes dos demais scripts. Em computadores, incluindo janelas estreitas, e em telas a partir de 1.024 px de largura, a apresentação usa a referência de **2.495 × 1.324 px** fornecida pelo usuário e reduz ou amplia o conjunto pela menor razão entre a largura e a altura disponíveis. A composição fica centralizada; formatos de tela diferentes podem ter margens externas. Isso preserva os mesmos tamanhos relativos, quebras de linha e distâncias, sem alterar o CSS original do conteúdo.

O conteúdo é renderizado em um `iframe` do próprio site com esse viewport de referência. `i18n.js` e `script.js` inicializam somente dentro dele. Os links entre páginas abrem a janela principal; idioma, título, descrição e endereço são sincronizados. Vídeo, FAQ e formulário continuam sendo elementos HTML interativos. Respostas abertas e conteúdo que excede a referência permitem rolagem dentro da página.

Em celulares com toque abaixo de 1.024 px, o viewport interno acompanha o espaço real e usa o layout responsivo existente, mantendo texto legível e menu móvel. Redimensionar a janela preserva os campos preenchidos e as perguntas abertas. Sem JavaScript, o HTML original continua disponível. Se a hospedagem impedir a incorporação, o script retorna à apresentação responsiva nativa após 12 segundos.

## Idiomas e cabeçalho

O cabeçalho das dez páginas contém os botões **PT, EN, ES e DE**, após o link de contato. **Contact** segue a referência visual: contorno branco de 2 px, cantos arredondados e fundo transparente. O idioma ativo tem fundo branco e `aria-pressed="true"`; os botões têm nomes de idioma e funcionam por teclado.

`i18n.js` contém 195 entradas com traduções em português, espanhol e alemão; o HTML original fornece o inglês. A troca atualiza navegação, conteúdo, títulos, descrições, rótulos acessíveis, textos alternativos e mensagens do formulário e do vídeo. Preserva os elementos existentes, as perguntas abertas, os dados digitados e o consentimento marcado. Marcas, números dos indicadores e o assunto **Anfrage TAURIVAN** são mantidos. O vídeo e as marcas em imagens permanecem nos arquivos originais.

A escolha é guardada em `localStorage` e propagada por `?lang=pt`, `?lang=en`, `?lang=es` ou `?lang=de` nos links internos, preservando as âncoras. O parâmetro da URL tem prioridade sobre a preferência salva; sem escolha, o padrão é inglês. A navegação mantém o idioma mesmo quando o armazenamento está bloqueado. Os scripts são locais e funcionam ao abrir os arquivos diretamente; sem JavaScript, o conteúdo original em inglês continua disponível.

No layout nativo, a navegação completa aparece a partir de 1.440 px. Na apresentação proporcional, o viewport de referência mantém essa navegação em monitores a partir de 1.024 px de largura. O cabeçalho reproduz a estrutura e as medidas do [site principal da KosterTI](https://www.kosterti.com/), consultado em 8 de dezembro de 2026: container centralizado com limites de 1.120, 1.240, 1.360 e 1.600 px, logotipo seguido pelo menu com intervalo de 12 px e idiomas dentro da mesma navegação. Fontes, espaçamentos dos links e botão Contact seguem as faixas responsivas do CSS original; os idiomas têm 28 px de altura no desktop. Na faixa de 1.440 a 1.535 px, o espaçamento lateral dos dez links em alemão é reduzido para evitar transbordamento. Abaixo de 1.440 px, os idiomas continuam visíveis e as dez páginas ficam no menu expansível, que fecha por botão, Escape, fundo ou seleção de link.

## Páginas e navegação

A navegação desktop e móvel reúne nove páginas da Taurivan e o contato no site principal:

| Menu | Arquivo | Conteúdo |
| --- | --- | --- |
| Home | `index.html` | Hero e apresentação da plataforma aberta |
| Video | `video.html` | Vídeo de apresentação e contato sobre o primeiro caso de uso |
| Challenges | `challenges.html` | Tempo de iteração, quantidade de iterações e custo de crash tests |
| Benefits | `benefits.html` | Cinco diferenciais e projeções para um piloto com seis engenheiros |
| Maturity Path | `maturity-path.html` | Evolução em três estágios e exemplo empresarial anônimo |
| Why KosterTI? | `why-kosterti.html` | Experiência, serviços, implantação, escritórios e parceiros |
| Our Story | `our-story.html` | Origem, propósito da plataforma e presença internacional |
| Get Started | `get-started.html` | Quatro etapas para começar e período inicial de testes de 4 a 6 semanas |
| FAQ | `faq.html` | Sete perguntas expansíveis sobre a plataforma, custos, testes, dados, ferramentas, implantação e suporte |
| Contact | [Página de contato da KosterTI](https://www.kosterti.com/contato.html) | Contato no site principal, mantendo o idioma selecionado |

As antigas páginas de plataforma, módulos, funcionamento, requisitos, perguntas, contato e privacidade foram removidas. **Contact**, nos menus desktop e móvel, e os botões **Request a demo**, **Let's talk about your first use case.** e **Let's talk**, além do contato sobre custos na FAQ, abrem `https://www.kosterti.com/contato.html` na mesma aba. O idioma escolhido é propagado por `?lang=pt`, `?lang=en`, `?lang=es` ou `?lang=de`. O endereço `contact@kosterti.com` continua disponível para contato direto por e-mail.

Todas as páginas compartilham cabeçalho, rodapé, CSS e scripts. A navegação identifica a página atual com `aria-current`; o menu móvel fecha pelo botão, por Escape, pelo fundo ou ao escolher um link. Os links HTML funcionam diretamente e em hospedagem estática.

## Challenges: conteúdo e validação

A página usa os valores fornecidos pelo usuário a partir do material comercial:

| Indicador | Valor apresentado |
| --- | --- |
| Tempo por iteração de simulação de impacto | 3–5 dias |
| Iterações por componente | 8–12 |
| Custo por crash test físico | €50.000–€200.000 |

Os cartões são acompanhados do aviso **Commercial estimates · Validation pending** e de uma nota sobre a origem dos números. O material de apresentação disponível na página Video é indicado como contexto, sem tratá-lo como comprovação independente.

Antes da publicação, devem ser documentadas fontes originais ou justificativas, condições dos testes e aplicabilidade das faixas. Os valores ainda não foram validados de forma independente e não representam médias universais da indústria nem resultados medidos do Taurivan. A página não extrapola os valores para custos totais, economia, retorno financeiro ou promessas de desempenho.

## Benefits: diferenciais e projeções

A página apresenta os cinco diferenciais fornecidos: escolha de infraestrutura própria, Azure ou híbrida; liberdade em relação a um único fornecedor; ferramentas de trabalho familiares; acompanhamento da KosterTI durante implantação e uso; evolução para processos apoiados por IA.

O layout reutiliza os componentes `solution-card` e `card` do CSS original da KosterTI: títulos amarelos centralizados, fundo cinza, cartões brancos de 24 px de espaçamento interno e bordas discretas. Os cinco diferenciais ficam lado a lado a partir de 1.280 px; em telas intermediárias, usam três colunas, com os dois últimos cartões centralizados. Os resultados ficam em três cartões: simulações, crash tests e uma lista dos cenários de amortização. A largura usa os containers ampliados do site; no celular, os diferenciais são empilhados. Os textos dos indicadores são preservados.

As projeções seguem os valores mais recentes fornecidos pelo usuário:

| Indicador do piloto | Projeção |
| --- | --- |
| Simulações mais rápidas | 80–95% |
| Redução de crash tests | Aproximadamente 50% |
| Amortização com Azure | Aproximadamente 4 meses |
| Amortização com Dell | Aproximadamente 7 meses |
| Amortização com otimizações | Potencialmente 2 meses |

O contexto **Commercial projections for a pilot with six engineers** aparece junto dos indicadores. Os resultados são identificados como esperados, sem garantia, e dependentes do escopo, da infraestrutura e das otimizações do piloto. A página não apresenta as projeções como resultados medidos e validados de clientes. O cenário de dois meses mantém explicitamente a condição de otimizações; os cenários Azure e Dell ficam separados.

## Maturity Path

A página apresenta a evolução tecnológica em três cartões conectados:

1. **Classical Engineering:** ferramentas separadas, processos tradicionais e pouca integração.
2. **Digital Engineering:** integração de ferramentas, dados e equipes em uma plataforma compartilhada, com os pilotos da TAURIVAN explicitamente posicionados nesta etapa.
3. **Engineering 4.0:** processos avançados com inteligência artificial, automação e colaboração.

O percurso é horizontal no desktop e vertical no celular. Uma lista ordenada mantém a sequência acessível; as setas são decorativas e ficam fora da leitura assistiva.

O exemplo empresarial é apresentado como anônimo e ilustrativo, sem inventar um cliente identificado ou resultados medidos. Preserva as três fases do material: conectar dados, ferramentas e seis engenheiros em um piloto; expandir para outras unidades e linhas de produtos, com agentes de IA relacionando configurações de simulação e testes físicos em tempo real; evoluir para uma organização de desenvolvimento orientada por IA.

As três fases do exemplo ficam lado a lado a partir de 840 px, com textos centralizados e divisórias verticais discretas. Em telas menores, ficam empilhadas com divisórias horizontais, preservando a lista ordenada.

A página reutiliza cartões brancos, títulos amarelos centralizados e o quadro de texto com borda azul da KosterTI. Os grupos de conteúdo se distribuem pela altura disponível e crescem naturalmente quando necessário.

## Why KosterTI?

A página apresenta as informações fornecidas no briefing: mais de dez anos de experiência em HPC, simulação e inteligência artificial; atuação no setor automotivo; consultoria, infraestrutura, software, integração, treinamento e suporte. As possibilidades de implantação são local, Microsoft Azure e híbrida.

Os escritórios são exibidos em **Baar, Suíça**, e **Paulínia, Brasil**. Os rodapés das seis páginas foram atualizados com essas mesmas cidades, substituindo as referências regionais genéricas anteriores.

Os parceiros **NVIDIA, Dell, Microsoft, Canonical, Red Hat e Amazon DCV** são apresentados com seus logotipos, servidos localmente em `assets/img/partners/`. As imagens preservam as cores e proporções; o texto alternativo identifica cada marca. A identificação Amazon DCV acompanha o símbolo DCV. Não foram acrescentados níveis de parceria, certificações, clientes ou selos que não constavam no briefing.

O layout usa os cartões brancos e títulos amarelos do CSS original da KosterTI, com o quadro de implantação marcado por borda azul e as bandeiras locais dos escritórios. A página usa o layout fluido compartilhado pelo site, sem altura mínima fixa para o conteúdo.

Os logotipos usam estas fontes, consultadas em 7 de dezembro de 2026:

| Marca | Arquivo local | Origem |
| --- | --- | --- |
| NVIDIA | `nvidia.svg` | [Domínio oficial NVIDIA](https://www.nvidia.com/etc/designs/nvidiaGDC/clientlibs_base/images/NVIDIA-Logo.svg) |
| Dell Technologies | `dell.png` | [Arquivo do site KosterTI](https://www.kosterti.com/assets/img/DellTechnologiesLogo.png) |
| Microsoft | `microsoft.png` | [Domínio oficial Microsoft](https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png) |
| Canonical | `canonical.png` | [Arquivo do site KosterTI](https://www.kosterti.com/assets/img/CanonicalLogo.png) |
| Red Hat | `red-hat.png` | [Arquivo do site KosterTI](https://www.kosterti.com/assets/img/RedHatLogo.png) |
| Amazon DCV | `amazon-dcv.svg` | [Site oficial Amazon DCV](https://www.amazondcv.com/images/dcv.svg) |

Os arquivos PNG da KosterTI tiveram o excesso de margem transparente removido e foram reduzidos para a web, sem redesenhar as marcas. A galeria segue os fundos brancos e cantos de 12 px da página de parceiros da referência, com imagens em `object-fit: contain`.


## Get Started: como começar

A oitava página usa o título **Let's start your journey to Engineering 4.0.** e apresenta o processo em uma lista ordenada de quatro cartões:

1. **First Contact:** conversa inicial.
2. **Test Environment:** ambiente de testes.
3. **Pilot:** projeto-piloto.
4. **Rollout:** implantação definitiva.

O período inicial de **4–6 weeks** aparece em um quadro separado. Não há promessa de gratuidade, subsídio ou compensação de valores: as possibilidades comerciais mencionadas no briefing ficam fora da página até confirmação das condições. O botão **Let's talk** direciona para a página de contato do site principal da KosterTI, mantendo o idioma selecionado.

Os cartões ficam em quatro colunas no desktop, duas a partir de 640 px e uma no celular. A página mantém os componentes visuais, o cabeçalho e o rodapé, distribuindo os grupos de conteúdo pela altura disponível. Os menus desktop e móvel das oito páginas incluem **Get Started**, com indicação da página atual.

## FAQ

A nona página apresenta sete perguntas em inglês, na ordem definida no briefing: o que é a TAURIVAN, custos para começar, duração dos testes, controle dos dados, continuidade das ferramentas dos engenheiros, implantação e suporte.

O accordion usa elementos nativos `details` e `summary`, com foco visível, abertura por clique, Enter ou Espaço e indicadores de expandir/recolher. As perguntas começam fechadas e podem ser abertas de forma independente, inclusive sem JavaScript. A FAQ fica centralizada na área disponível, com o espaçamento inicial calculado a partir das perguntas recolhidas. Abrir uma resposta mantém o título e as perguntas anteriores na mesma posição, deslocando apenas as seguintes para baixo. O cálculo acompanha a largura, a altura e o idioma, sem recentralizar o bloco durante a expansão. Os cartões seguem o visual do site; ao expandir respostas, a página cresce naturalmente sem cortar o conteúdo.

A resposta sobre custos direciona para contato com a KosterTI para definição do escopo, infraestrutura e valores, sem inventar preços nem publicar as condições comerciais pendentes. O prazo inicial continua em **4–6 weeks**, e a implantação remete às quatro etapas de Get Started. O suporte é descrito como disponível em **four languages across two time zones**, sem nomear idiomas, fusos, horários de atendimento ou níveis de serviço que não foram fornecidos.

Os menus desktop e móvel das nove páginas incluem **FAQ**, com destaque da página atual.

## Contact

A navegação atual direciona o contato para o site principal da KosterTI. O arquivo local `contact.html` foi preservado, mas deixou de ser o destino dos menus e botões. A descrição abaixo documenta o formulário local já existente; o formulário hospedado no site principal não foi alterado.

A décima e última página principal mantém o conteúdo em inglês e usa linguagem formal para solicitar os dados e requisitos do visitante. O único responsável comercial apresentado é **CEO & Founder — KosterTI**, com o endereço `contact@kosterti.com`. Não foi acrescentado um nome próprio que não constava no briefing nem na referência consultada.

O formulário reutiliza a configuração pública do [formulário principal da KosterTI](https://www.kosterti.com/contato.html), consultado em 8 de dezembro de 2026. O destino informado no briefing é `contact@kosterti.com`; o destinatário é associado à chave existente no Web3Forms, sem configurar cópias para outros contatos. O assunto é exatamente **Anfrage TAURIVAN**. A integração segue a [referência oficial da API Web3Forms](https://docs.web3forms.com/getting-started/api-reference).

Campos obrigatórios: nome completo, e-mail, empresa, cargo, mensagem e consentimento de privacidade. A caixa de consentimento começa desmarcada. O aviso informa que os dados são enviados via Web3Forms para responder à solicitação e inclui links para as políticas oficiais da [KosterTI](https://www.kosterti.com/politica-privacidade.html?lang=en) e do [Web3Forms](https://web3forms.com/privacy), sem inventar regras de retenção, rastreamento ou garantias legais.

O formulário inclui um campo invisível contra spam, validação nativa do navegador, bloqueio de envios simultâneos e indicação acessível do estado de envio. O sucesso só é exibido após uma resposta HTTP válida com `success: true`; somente então os campos são limpos. Em falhas de rede, erro HTTP ou resposta inválida, os dados são preservados para nova tentativa. Sem JavaScript, o formulário usa POST e a página de confirmação do Web3Forms.

Nome, e-mail, empresa e cargo ficam em duas colunas a partir de 640 px; mensagem e consentimento ocupam toda a largura. Os menus desktop e móvel das dez páginas incluem **Contact** na última posição.

## Vídeo de apresentação

O arquivo `assets/video/taurivan-intro.mp4` contém a versão para web do vídeo fornecido. Tem 11.777.992 bytes (11,8 MB), contra 43.934.301 bytes do original (43,9 MB): redução de 73,2%. A compressão H.264 preserva a montagem completa, os 2.273 quadros, 1920 × 1080, 30 fps e 75,767 segundos. O áudio AAC foi copiado sem recodificação; o original não foi alterado.

A capa `assets/img/taurivan-video-opening.jpg` foi extraída da abertura aos 2 segundos, mostrando **Digital Engineering in Microsoft Azure: The Engineer’s Workflow in TAURIVAN.**. Tem 1280 × 720 e aproximadamente 77 KB.

O player oferece controles nativos, reprodução dentro da página em celulares (`playsinline`), `preload="none"` e nenhuma reprodução automática. O MP4 tem o índice antes dos dados de mídia (`faststart`). A reprodução funciona sem JavaScript; com o script ativo, falhas de mídia exibem uma mensagem no idioma selecionado.

O título, o vídeo e o botão ficam centralizados horizontal e verticalmente na área de fundo da página Video. Os espaçamentos superior e inferior acompanham a altura da janela, entre 24 e 36 px. Em desktop, o tamanho do player também considera a altura disponível para acomodar título, botão e rodapé.

## Identidade e dimensões

`assets/css/kosterti.css` é uma cópia local do CSS da KosterTI. `style.css` complementa o conteúdo do produto, acessibilidade, vídeo e indicadores.

- Conteúdo e rodapé usam uma largura fluida, com margem lateral de 16 a 80 px e limite de 1.760 px, evitando saltos de largura entre faixas de tela. O cabeçalho mantém os limites originais da KosterTI: 1.120, 1.240, 1.360 e 1.600 px.
- Cabeçalho de 110 px em telas maiores, com logotipo de 60 px e 25 px de espaçamento vertical em cada lado. Em telas abaixo de 360 px, logotipo e controles ficam mais compactos para caber sem cortes.
- Azul `#0080c0`, amarelo `#fecc36` e fundo cinza `#e0e0e0`.
- Tipografia Cambria, Hoefler Text, Liberation Serif, Times e Times New Roman.
- Hero com colunas 1,2 / 0,8 e área mínima responsiva de 320 a 460 px em desktop, com 320 px em tablet. Os intervalos entre cartões e colunas variam entre 16 e 32 px. No celular, texto e imagem ficam empilhados e centralizados.
- Cartão de imagem do Hero com 320 px de altura em desktop, 280 px em tablet e 240 px em celular, limitado a 590 px de largura.

Logotipos, favicon e bandeiras são servidos localmente. A página inicial mantém a apresentação de uma plataforma aberta nos quatro idiomas, sem citar FreeCAD na introdução. As páginas usam rolagem natural.

Todas as páginas usam o corpo com altura mínima de `100dvh` e a área principal flexível, sem reservar os antigos 1.120–1.840 px. Quando o conteúdo cabe, o rodapé fica no limite inferior da janela; conteúdo mais longo, telas menores, respostas abertas e mensagens do formulário geram rolagem natural, sem cortes. Cabeçalho e rodapé não encolhem. Os espaçamentos externos variam entre 24 e 36 px. Benefits, Maturity Path, Why KosterTI?, Our Story e Get Started mantêm seus grupos centralizados com intervalos de 24 px; a FAQ usa um espaçamento inicial de centralização que permanece estável ao abrir respostas. A altura e a rolagem podem diferir entre páginas conforme o conteúdo.

Os títulos de seção usam uma escala compartilhada de 24 a 36 px, e os subtítulos e cartões mantêm os mesmos alinhamentos em todas as larguras. O espaçamento superior adicional de Benefits diminui gradualmente nas telas menores. Maturity Path mantém o conjunto centralizado verticalmente, sem deslocamento superior adicional. Os resultados do piloto ocupam uma coluna no celular, duas em telas intermediárias e três no desktop; os outros grupos preservam a ordem e reorganizam suas colunas conforme o espaço disponível. O rodapé usa uma coluna em telas estreitas e duas entre 480 e 1.024 px, com bandeiras, textos e logotipo centralizados. Rótulos longos podem quebrar linha sem ultrapassar a tela.

## Verificação

A apresentação proporcional foi conferida no Chrome nas dez páginas, nos quatro idiomas e em nove tamanhos de tela (360 combinações): referência de 2.495 × 1.324 px, 1.600 × 674, 1.366 × 768, 1.920 × 1.080, 2.560 × 1.440, 3.440 × 1.440, 3.840 × 2.160, 960 × 720 e celular de 390 × 844 px. Nos computadores, as medidas internas e as quebras de linha permanecem iguais às da referência; a página inteira no estado inicial cabe na área disponível. Navegação, voltar, idiomas e metadados, âncoras, preservação da FAQ e do formulário ao redimensionar, vídeo em tela cheia, abertura direta dos arquivos e retorno ao layout nativo quando a incorporação é bloqueada passaram nas verificações. Nenhum formulário foi enviado.

A padronização responsiva foi conferida no Chrome em 24 combinações de largura e altura, de 280 × 653 a 3.840 × 2.160 px, incluindo celular na horizontal. As dez páginas nos quatro idiomas passaram nas verificações de transbordamento horizontal, limites do rodapé, imagens visíveis, seletores de idioma, navegação móvel, links de contato com idioma e ausência de exceções de JavaScript. A centralização e a estabilidade da FAQ ao expandir respostas foram reconferidas nos quatro idiomas em cinco tamanhos de tela.

A centralização da FAQ foi conferida nos quatro idiomas em cinco tamanhos de tela, de 390 × 844 a 2.495 × 1.440 px. A abertura e o fechamento das sete respostas mantêm o título e as perguntas anteriores parados; todas abertas simultaneamente continuam sem sobreposição ao rodapé. A estabilidade com a página já rolada também foi verificada em seis tamanhos de tela, de 320 × 568 a 1.440 × 2.000 px.

O cabeçalho foi comparado no Chrome com a página pública da KosterTI. Nas larguras de 1.440, 1.920 e 2.495 px, altura, largura do container, dimensões do logotipo, fonte e espaçamento dos links, medidas do Contact e altura dos idiomas correspondem à referência. As posições dos links seguintes variam conforme os dez rótulos da Taurivan. A versão final foi conferida nas dez páginas e quatro idiomas em 12 tamanhos de tela, de 320 × 568 a 2.495 × 1.440 px, sem transbordamento horizontal ou exceções de JavaScript.

Os quatro idiomas foram conferidos no Chrome nas dez páginas em nove combinações de largura e altura, de 320 × 568 a 2.495 × 1.440 px. Seletores, indicação do idioma ativo, títulos, links internos com idioma e âncoras, contorno do contato, menu responsivo e ausência de transbordamento horizontal e exceções de JavaScript verificados. Persistência entre páginas e em novas navegações, funcionamento com armazenamento bloqueado, preservação das perguntas abertas e dos dados do formulário e atualização de mensagens durante o envio foram testados. O envio foi simulado, sem mensagens reais.

O layout fluido foi conferido no Chrome nas dez páginas em 19 combinações de largura e altura, de 320 × 568 a 2.495 × 1.440 px. Em 1.920 × 1.080 e 2.495 × 1.440 px, todas as páginas no estado inicial ocupam exatamente a altura da janela, com o rodapé inteiro visível. Nas telas menores, o conteúdo cresce naturalmente, sem transbordamento horizontal ou sobreposição ao rodapé. Menus, campos obrigatórios, imagens visíveis e indicação da página ativa conferidos. As sete perguntas da FAQ foram abertas e fechadas individualmente em seis tamanhos de tela, com a página no topo e já rolada, sem mover o título ou as perguntas anteriores.

Os registros abaixo documentam verificações anteriores à substituição das alturas mínimas fixas pelo layout fluido. As antigas comparações de altura idêntica entre páginas não são uma regra do layout atual.

Contact conferida no Chrome com as dez páginas em 18 combinações de largura e altura, de 320 × 568 a 1.920 × 1.080 px, incluindo uma tela de 1.440 × 2.000 px. Conteúdo, assunto `Anfrage TAURIVAN`, responsável comercial único, campos obrigatórios, consentimento desmarcado, menus com dez entradas, destaque da página atual, links locais, rótulos e referências de acessibilidade verificados. Altura total e posição do rodapé iguais entre as dez páginas no estado inicial, sem transbordamento horizontal.

O envio foi testado com respostas simuladas no navegador: formulário vazio, e-mail inválido e falta de consentimento bloqueados; campo contra spam e envios duplicados bloqueados; sucesso com limpeza dos campos; erros HTTP, rejeição pelo serviço, falha de rede e JSON inválido com dados preservados; nova tentativa bem-sucedida. A configuração HTML sem JavaScript também foi conferida. Nenhum POST real ao Web3Forms foi feito nos testes; entrega de e-mail, restrições de domínio e configuração da conta do serviço não foram verificadas de ponta a ponta.

FAQ conferida no Chrome com as nove páginas em 18 combinações de largura e altura, de 320 × 568 a 1.920 × 1.080 px, incluindo uma tela de 1.440 × 2.000 px. As sete perguntas foram abertas por Enter e fechadas por Espaço; todas abertas simultaneamente permanecem sem cortes, transbordamento horizontal ou sobreposição ao rodapé. Conteúdo de testes e suporte, menus com nove entradas, destaque da página atual, menu móvel, imagens visíveis, links locais e referências de acessibilidade verificados. Com as perguntas recolhidas, altura total e posição do rodapé iguais entre as nove páginas.

Get Started conferida no Chrome com as oito páginas em 18 combinações de largura e altura, de 320 × 568 a 1.920 × 1.080 px, incluindo uma tela de 1.440 × 2.000 px. Título, ordem das quatro etapas, prazo de 4–6 semanas e ausência das condições comerciais pendentes verificados. Menus com oito entradas, destaque da página atual, abertura e fechamento por Escape no celular, imagens visíveis, links locais e referências de acessibilidade conferidos. Altura total e posição do rodapé iguais entre as oito páginas, sem transbordamento horizontal.

Os seis logotipos foram conferidos no Chrome em oito larguras: arquivos locais carregados, textos alternativos presentes e proporções preservadas. A altura total, o rodapé e a rolagem das seis páginas continuam iguais nas 18 combinações de tela testadas.

Why KosterTI? conferida no Chrome em oito larguras, com os dados de experiência, setor automotivo, seis serviços, três opções de implantação, dois escritórios e seis parceiros. Cidades dos rodapés, menu com seis entradas e referências de acessibilidade e arquivos locais conferidos. As seis páginas mantêm altura e rolagem idênticas nas 18 combinações de tela verificadas, sem cortes de conteúdo.

Maturity Path verificada no Chrome: três estágios na ordem correta, piloto na etapa Digital Engineering, duas setas na orientação adequada para cada tela e exemplo ilustrativo com seis engenheiros. Menu com seis entradas, indicação da página atual e referências de acessibilidade conferidos. A igualdade de altura e rolagem foi novamente testada nas seis páginas em 18 combinações de largura e altura, sem cortes de conteúdo.

Na página Benefits, os cinco diferenciais, as cinco projeções e o contexto do piloto com seis engenheiros foram conferidos contra a solicitação. Menu, destaque da página ativa, mensagens de resultados não garantidos e adaptação para celular e desktop verificados. Todos os links e referências de acessibilidade das seis páginas resolvem.

Altura total, posição do rodapé e distância máxima de rolagem idênticas nas seis páginas, verificadas no Chrome em 18 combinações de largura e altura, de 320 × 568 a 1.920 × 1.080 px, incluindo os limites das faixas responsivas e uma tela de 1.440 × 2.000 px. Conteúdo sem cortes e nenhum transbordamento horizontal.

As seis páginas foram verificadas no Chrome em 320, 390, 768, 1.024, 1.440 e 1.920 px: idioma inglês, um título principal por página, imagens carregadas, navegação com seis entradas, destaque da página atual, menu móvel e ausência de transbordamento horizontal ou exceções de JavaScript. Todos os links locais, âncoras e arquivos de mídia foram conferidos. Os botões de contato apontam para e-mail, sem referências às páginas removidas.

Na página Challenges, os três valores e seus avisos de validação pendente foram conferidos contra a solicitação. Essa verificação cobre a implementação e a transcrição; não comprova os números do material comercial.

O vídeo foi anteriormente conferido no Chrome: nenhuma solicitação ao MP4 antes da reprodução, reprodução em Full HD, avanço para 19, 38, 70 e 75,5 segundos e término do arquivo. Duração e quantidade de quadros foram comparadas com o original; os dados AAC reproduzíveis extraídos dos dois arquivos têm o mesmo SHA-256.

A página inicial também foi comparada com a referência pública da KosterTI em seis larguras. Cabeçalho, largura do conteúdo, grade, tamanho do título, cartão de imagem e espaçamentos correspondem à referência, com tolerância de 1 px. A altura total do Hero difere porque o Taurivan usa uma apresentação fixa e a referência inclui textos e controles de carrossel.
