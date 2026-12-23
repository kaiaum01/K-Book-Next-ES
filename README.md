# K-Book-Next-ES

**Versão 1.0.0 · R36S · EmulationStation · Tela 4:3**

O K-Book-Next-ES abre com 75 artes de consoles e coleções. O visual clássico do PH 9.0 está disponível no mesmo tema. Você pode trocar o conjunto inteiro ou combinar as artes de um com as cores e fontes do outro.

<p align="center">
  <img src="_inc/systems/snes.png" width="18%" alt="Super Nintendo">
  <img src="_inc/systems/psx.png" width="18%" alt="PlayStation">
  <img src="_inc/systems/gba.png" width="18%" alt="Game Boy Advance">
  <img src="_inc/systems/dreamcast.png" width="18%" alt="Dreamcast">
  <img src="_inc/systems/n64.png" width="18%" alt="Nintendo 64">
</p>

## Instalação

1. [Baixe a versão 1.0.0 pelo GitHub](https://github.com/kaiaum01/K-Book-Next-ES/archive/refs/tags/v1.0.0.zip) e extraia o ZIP.
2. Se a pasta extraída tiver um sufixo de versão, renomeie-a para `K-Book-Next-ES`. Guarde sua instalação anterior fora da pasta de temas para evitar a mistura de arquivos.
3. Copie a pasta para o diretório de temas do cartão, ao lado dos demais temas. Confira se `K-Book-Next-ES/theme.xml` está diretamente dentro dela.
4. Reinicie o EmulationStation e selecione **K-Book-Next-ES** nas configurações de interface.

## Como trocar o visual

Nas configurações do tema, abra **Tema** e selecione **K-Book-Next-ES** ou **PH 9.0**. Deixe **Cores** e **Fonte** em **Do tema** para que ambos acompanhem a seleção.

| Tema | Artes | Cores iniciais | Fonte inicial |
| --- | --- | --- | --- |
| K-Book-Next-ES (padrão) | [75 imagens](_inc/systems) | Default | Changa One Italic e Roboto |
| PH 9.0 | [292 arquivos, incluindo a imagem de reserva](_inc/ph9) | Art Book Next | PretendardGOV |

Para manter as artes do K-Book com as cores antigas, escolha **Tema → K-Book-Next-ES**, **Cores → PH 9.0 - SNES** e **Fonte → PH 9.0 - Oxygen**. As escolhas manuais permanecem ativas até você voltar a **Do tema**.

### 21 paletas e 11 opções de fonte

| Origem | Cores | Fontes |
| --- | --- | --- |
| K-Book | Default, Light, Steam OS, SNES, Famicom, OLED, Game Boy, Night City, CRT Amber, Dreamcast, PS2 Midnight, Nord Frost, Dracula e Outrun | K-Book-Next-ES, Modern Clean, Bold Poster, Editorial Serif, Cyber Tech, Arcade 8-Bit, Terminal Mono e Playful Handheld |
| PH 9.0 | Art Book Next, Art Book, Steam OS, SNES, Famicom, Black e Grayscale | PretendardGOV, NanumSquareNeo e Oxygen |

Também estão disponíveis três carrosséis, quatro layouts da lista de jogos, quatro tamanhos de fonte e atrasos de vídeo de 1, 2 ou 5 segundos. O símbolo de Bluetooth é manual e não controla conexões.

## Se faltar uma imagem

Confira se o nome do PNG corresponde ao identificador de tema do sistema. Por exemplo, para `snes`, use `snes.png` na pasta do conjunto selecionado. O K-Book usa a imagem de Todos os Jogos como reserva. O PH usa `_default.png`. As artes disponíveis não determinam quais jogos o aparelho consegue executar.

Esta edição usa a estrutura 4:3 do PH 9.0 e funciona sem servidor web. Os arquivos foram verificados em computador. A execução no R36S com dArkOS ainda precisa de teste no aparelho.

## Créditos e licença

O K-Book-Next-ES adapta o PH 9.0 e o [Art Book Next de Anthony Caccese](https://github.com/anthonycaccese/art-book-next-es). A base para ArkOS em 4:3 também faz referência a [Art Book Next JELOS](https://github.com/anthonycaccese/art-book-next-jelos), [nkahoang](https://github.com/nkahoang/es-theme-art-book-next-arkos) e [Jetup13](https://github.com/Jetup13/es-theme-sagaartbook).

- [Dan Patrick](https://archive.org/details/console-logos-professionally-redrawn-plus-official-versions) — base dos logos de sistemas.
- [Eduardo Tunni](https://www.fontsquirrel.com/fonts/changa) e [Vernon Adams](https://www.fontsquirrel.com/fonts/oxygen) — fontes Changa One e Oxygen.
- [NautiPuss](https://github.com/nautipuss) e [Font Awesome](https://fontawesome.com/search?o=r&m=free) — artes de coleções e ícones de metadados.
- [GenoCL](https://genocl.carrd.co/) — ideia do carrossel de várias artes.

Tema sob [CC BY-NC-SA 2.0](https://creativecommons.org/licenses/by-nc-sa/2.0/). Preserve os créditos, respeite a condição de uso não comercial e distribua adaptações sob a mesma licença. As fontes mantêm suas licenças próprias. Consulte os arquivos de licença em [fonts](_inc/fonts).
