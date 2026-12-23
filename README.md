# K-Book-Next-ES

Tema para EmulationStation com um editor local para criar artes de consoles, testar combinações de cores e fontes e conferir o resultado em telas de diferentes proporções.

<p align="center">
  <img src="src/assets/images/console_snes_1798038638978.jpg" width="23%" alt="Super Nintendo">
  <img src="src/assets/images/console_psx_1798038641396.jpg" width="23%" alt="PlayStation">
  <img src="src/assets/images/console_gba_1798038640212.jpg" width="23%" alt="Game Boy Advance">
  <img src="src/assets/images/console_dreamcast_1798038641273.jpg" width="23%" alt="Dreamcast">
</p>

<p align="center"><em>Quatro das 75 imagens de origem da galeria, antes do recorte diagonal.</em></p>

[Instalar o tema](#instalar-o-tema) · [Abrir o Studio](#abrir-o-studio) · [Criar uma arte](#criar-uma-arte) · [Resolver problemas](#resolver-problemas)

## Instalar o tema

O [tema XML](theme.xml) foi desenvolvido para a família Batocera do EmulationStation, incluindo Batocera 40+, Knulli, ROCKNIX e RetroBat. **A compatibilidade com dArkOS no R36S ainda precisa de teste no aparelho.** Para simular a tela do R36S no Studio, selecione **4:3**.

1. No GitHub, escolha **Code → Download ZIP** e extraia o arquivo no computador.
2. Crie a pasta `K-Book-Next-ES` no diretório de temas da sua distribuição. Copie para ela os arquivos XML da raiz, `collections.info`, `_inc/` e `resources/`. Confira se o caminho final é `K-Book-Next-ES/theme.xml`.
3. Reinicie o EmulationStation, abra as configurações de interface e escolha **K-Book-Next-ES** como tema.
4. Em **Theme Configuration**, confira **Distribution** e **Aspect Ratio**. Para começar com as artes incluídas no repositório, escolha **System Artwork → Outline**. A opção **Default** ainda aponta para uma pasta ausente nesta versão.

O ZIP do código contém as 75 imagens de origem em [src/assets/images](src/assets/images). Para usar os recortes da galeria no console, siga as etapas abaixo.

## Abrir o Studio

Com Node.js e npm instalados, abra o terminal na pasta que contém [package.json](package.json) e execute

```sh
npm install
npm run dev
```

Acesse [localhost:3000](http://localhost:3000). Se definir a variável `PORT`, use a porta escolhida. O [servidor](server.ts) permite salvar e excluir artes e escuta em todas as interfaces de rede. Use-o em uma rede de confiança.

| Recurso do Studio | O que você pode testar |
| --- | --- |
| Galeria | 75 imagens de sistemas e coleções, incluindo Favoritos e Todos os jogos |
| Cores | 14 paletas, entre elas Game Boy, Night City, CRT Amber, Nord Frost e Outrun |
| Tipografia | 8 combinações de fontes e 4 tamanhos de texto |
| Tela | 16:9, 16:10, 4:3, 3:2 e 1:1 |
| Barra de status | Simulação de rede, bateria e Bluetooth |

As opções da prévia podem diferir das disponíveis no EmulationStation. O indicador Bluetooth do Studio simula o estado escolhido na tela.

## Criar uma arte

1. Escolha o sistema na galeria e abra o editor. Para testar com o Super Nintendo, use o identificador `snes`.
2. Escolha uma imagem da galeria ou envie um PNG, JPG ou WebP. Ajuste o enquadramento, o zoom e as cores dentro da máscara diagonal.
3. Clique em **Baixar PNG** para obter um recorte transparente de **454 × 1080 pixels**, ou em **Salvar no tema** para gravar `_inc/systems/artwork-custom/snes.png` no computador.
4. Para gerar o conjunto completo, clique em **Aplicar 75 novos ao Custom**. Faça uma cópia das artes personalizadas antes de executar essa ação. Arquivos com os mesmos identificadores serão substituídos.

### Levar os recortes ao console

O Studio salva os PNGs em [artwork-custom](_inc/systems/artwork-custom). O XML da raiz procura as personalizações em outro diretório. Copie os PNGs gerados para a pasta da sua distribuição e selecione **System Artwork → Custom**.

| Distribuição | Pasta de destino |
| --- | --- |
| Batocera ou Knulli | `/userdata/theme-customizations/art-book-next/artwork/` |
| ROCKNIX | `~/roms/_userdata/theme-customizations/art-book-next/artwork/` |
| RetroBat | `C:\RetroBat\emulationstation\.emulationstation\theme-customizations\art-book-next\artwork\` |

Mantenha o nome `art-book-next` nesse caminho. Ele é usado pela variável `themeCustomizationsPath` do XML. Para uma imagem de reserva, salve um PNG com o nome `_default.png` na mesma pasta.

## Resolver problemas

- **O tema não aparece** — confira se há uma pasta extra entre `K-Book-Next-ES` e `theme.xml`.
- **A arte de um sistema não aparece** — confira o identificador de tema no EmulationStation, inclusive maiúsculas e minúsculas. O nome do PNG deve corresponder a esse identificador.
- **A tela ficou incompleta após exportar** — restaure o [theme.xml da raiz](theme.xml). O botão **Exportar theme.xml** gera uma configuração parcial do Studio. Guarde a exportação separadamente para preservar os layouts de sistema, lista de jogos e menu.

## Desenvolvimento

Use `npm run lint` para conferir os tipos e `npm run build` para gerar a versão de produção da interface. Os [presets e sistemas](src/types/theme.ts), o [renderizador de artes](src/utils/artworkRenderer.ts) e o [exportador XML](src/utils/themeXml.ts) ficam separados dos layouts `aspect-ratio-*.xml`.

## Créditos e licença

O K-Book-Next-ES deriva do [Art Book Next de Anthony Caccese](https://github.com/anthonycaccese/art-book-next-es). O tema mantém a licença [Creative Commons BY-NC-SA 2.0](https://creativecommons.org/licenses/by-nc-sa/2.0/). Ao redistribuir adaptações, preserve os créditos, use a mesma licença e respeite a restrição de uso não comercial.

- [Dan Patrick](https://archive.org/details/console-logos-professionally-redrawn-plus-official-versions) — base da maioria dos logos de sistemas.
- [Eduardo Tunni](https://www.fontsquirrel.com/fonts/changa) — fonte Changa One.
- [NautiPuss](https://github.com/nautipuss) — artes de gêneros das coleções automáticas.
- [Font Awesome](https://fontawesome.com/search?o=r&m=free) — ícones de metadados.
- [tenlevels](https://www.reddit.com/user/tenlevels/) e f8less — conjunto Noir, inspirado no Epic Noir de chicuelo.
- [GenoCL](https://genocl.carrd.co/) — ideia de exibir várias artes na seleção de sistemas.
