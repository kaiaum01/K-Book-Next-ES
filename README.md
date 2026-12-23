# K-Book-Next-ES

**Versão 1.1.0 · R36S · EmulationStation · Várias proporções**

O K-Book-Next-ES abre com 78 artes de consoles e coleções. O visual clássico do Artbook está disponível no mesmo tema. Você pode trocar o conjunto inteiro ou combinar as artes de um com as cores e fontes do outro.

<p align="center">
  <img src="_inc/systems/snes.png" width="18%" alt="Super Nintendo">
  <img src="_inc/systems/psx.png" width="18%" alt="PlayStation">
  <img src="_inc/systems/gba.png" width="18%" alt="Game Boy Advance">
  <img src="_inc/systems/dreamcast.png" width="18%" alt="Dreamcast">
  <img src="_inc/systems/n64.png" width="18%" alt="Nintendo 64">
</p>

## Tela e barra de ajuda

Em **Proporção da tela**, selecione o formato mais próximo do seu aparelho. O padrão atende ao R36S (4:3). Há perfis para telas quadradas, verticais, largas e ultralargas. O tema usa coordenadas proporcionais e limites de tamanho para preservar a forma dos ícones. Em resoluções extremas os textos podem ficar pequenos. A seleção do perfil é manual.

Em **Barra de ajuda**, use **Centralizada** para agrupar os comandos no centro, **Ajustada à tela** para distribuir os comandos na largura disponível ou **Oculta** para escondê-los.

- Na seleção de sistemas, pressione **Y** para pesquisar. Se necessário, ative **Todos os jogos** nas coleções automáticas do EmulationStation.
- Na lista de jogos, pressione **SELECT** e escolha a busca ou o filtro disponível no sistema. Os atalhos dependem do firmware. O tema exibe as instruções e mantém o mapeamento do aparelho.

[Guia de navegação do R36S](https://handhelds.wiki/R36S_ArkOS_Menu_Navigation)

## Logo de abertura

Escolha **Logo de abertura** para alternar entre DavOS (padrão), EmulationStation, K-Book Clássica, K-Book Órbita e K-Book Pixel. A logo aparece somente na inicialização. Reinicie o EmulationStation para ver a abertura, se a versão instalada aceitar as opções em `splash.xml`. Essa opção é independente dos logos dos consoles e da tela de boot do firmware.

## Tamanhos na barra de status

Nas opções do tema, escolha o tamanho de cada grupo. Os valores em pixels consideram a tela de 640 × 480 do R36S. Em outras resoluções, o tamanho é proporcional.

| Opção | Tamanhos em px | Padrão |
| --- | --- | --- |
| Relógio | 12, 14, 16, 18, 20 | 14 px |
| Bateria e Wi-Fi | 14, 16, 18, 19, 20, 22, 24 | 19 px |
| Bluetooth | 14, 16, 18, 20, 22, 24 | 16 px |

A bateria e o Wi-Fi usam o mesmo indicador. O tamanho corresponde à altura disponível para o ícone, incluindo as margens internas. Para ver o relógio, selecione a barra completa. Para ver o Bluetooth, ative o símbolo nas opções do tema.

## Barra de status e desempenho

As artes do pacote têm até 480 pixels de altura para a tela do R36S.

- **Barra de status** — fundo transparente com os indicadores e o relógio à direita. Escolha Completa, Sem relógio ou Oculta. Ative também o relógio e a bateria nas configurações do EmulationStation. A porcentagem e o formato de hora dependem do firmware.
- **Barra de ajuda** — fundo transparente. Escolha Centralizada, Ajustada à tela ou Oculta. Os ícones e comandos em português mudam entre a seleção de sistemas e a lista de jogos.
- **Som de navegação** — K-Book, Suave, Clássico ou Desligado.
- **Transição do carrossel** — instantânea ou suave, quando suportada pelo sistema.
- **Bluetooth** — símbolo manual. O tema não controla conexões.

## Instalação

1. Extraia o ZIP do tema em uma pasta nova.
2. Mantenha o nome `K-Book-Next-ES`. Guarde sua instalação anterior fora da pasta de temas para evitar a mistura de arquivos.
3. Copie a pasta para o diretório de temas do cartão, ao lado dos demais temas. Confira se `K-Book-Next-ES/theme.xml` está diretamente dentro dela.
4. Reinicie o EmulationStation e selecione **K-Book-Next-ES** nas configurações de interface.

## Como trocar o visual

Nas configurações do tema, abra **Tema** e selecione **K-Book-Next-ES** ou **Artbook**. A fonte inicial é **Roboto** com tamanho **Pequena**. Deixe **Cores** e **Fonte** em **Do tema** para que ambos acompanhem a seleção.

| Tema | Artes | Cores iniciais | Fonte inicial |
| --- | --- | --- | --- |
| K-Book-Next-ES (padrão) | [78 imagens](_inc/systems) | Default | Roboto |
| Artbook | [292 arquivos, incluindo a imagem de reserva](_inc/ph9) | Art Book Next | PretendardGOV |

Para manter as artes do K-Book com as cores antigas, escolha **Tema → K-Book-Next-ES**, **Cores → Artbook - SNES** e **Fonte → Artbook - Oxygen**. As escolhas manuais permanecem ativas até você voltar a **Do tema**.

### 21 paletas e 12 opções de fonte

| Origem | Cores | Fontes |
| --- | --- | --- |
| K-Book | Default, Light, Steam OS, SNES, Famicom, OLED, Game Boy, Night City, CRT Amber, Dreamcast, PS2 Midnight, Nord Frost, Dracula e Outrun | Roboto, K-Book-Next-ES, Modern Clean, Bold Poster, Editorial Serif, Cyber Tech, Arcade 8-Bit, Terminal Mono e Playful Handheld |
| Artbook | Art Book Next, Art Book, Steam OS, SNES, Famicom, Black e Grayscale | PretendardGOV, NanumSquareNeo e Oxygen |

Também estão disponíveis três carrosséis, quatro layouts da lista de jogos, quatro tamanhos de fonte e atrasos de vídeo de 1, 2 ou 5 segundos. O símbolo de Bluetooth é manual e não controla conexões.

## Se faltar uma imagem

Confira se o nome do PNG corresponde ao identificador de tema do sistema. Por exemplo, para `snes`, use `snes.png` na pasta do conjunto selecionado. O K-Book usa a imagem de Todos os Jogos como reserva. O PH usa `_default.png`. As artes disponíveis não determinam quais jogos o aparelho consegue executar.

Esta edição usa a estrutura 4:3 do Artbook e funciona sem servidor web. Os arquivos foram verificados em computador. A execução no R36S com dArkOS ainda precisa de teste no aparelho.

## Créditos e licença

Logo [EmulationStation](https://github.com/Aloshi/EmulationStation/blob/master/data/resources/splash.svg) adaptada para fundo preto. Consulte a [licença do projeto original](_inc/brand/EmulationStation-LICENSE.txt).

O K-Book-Next-ES adapta o PH 9.0 e o [Art Book Next de Anthony Caccese](https://github.com/anthonycaccese/art-book-next-es). A base para ArkOS em 4:3 também faz referência a [Art Book Next JELOS](https://github.com/anthonycaccese/art-book-next-jelos), [nkahoang](https://github.com/nkahoang/es-theme-art-book-next-arkos) e [Jetup13](https://github.com/Jetup13/es-theme-sagaartbook).

- [Dan Patrick](https://archive.org/details/console-logos-professionally-redrawn-plus-official-versions) — base dos logos de sistemas.
- [Eduardo Tunni](https://www.fontsquirrel.com/fonts/changa) e [Vernon Adams](https://www.fontsquirrel.com/fonts/oxygen) — fontes Changa One e Oxygen.
- [NautiPuss](https://github.com/nautipuss) e [Font Awesome](https://fontawesome.com/search?o=r&m=free) — artes de coleções e ícones de metadados.
- [GenoCL](https://genocl.carrd.co/) — ideia do carrossel de várias artes.

Tema sob [CC BY-NC-SA 2.0](https://creativecommons.org/licenses/by-nc-sa/2.0/). Preserve os créditos, respeite a condição de uso não comercial e distribua adaptações sob a mesma licença. As fontes mantêm suas licenças próprias. Consulte os arquivos de licença em [fonts](_inc/fonts).
