# PENE · Dashboard

Aplicação web instalável (PWA) para consultar os dados do penetrómetro IoT PENE:
perfil médio de compactação por plano, detalhe de cada penetração e comparação de planos.

Os dados são lidos da folha de cálculo "PENE Data" através de uma implementação
só de leitura do Google Apps Script. A aplicação não escreve dados.

## Estrutura

| Ficheiro | Função |
|---|---|
| `index.html` | Aplicação (interface, gráficos, idiomas PT/EN) |
| `config.js` | Endereço dos dados (`API_URL`) e link da folha (`SHEET_URL`) |
| `manifest.webmanifest` | Nome, ícones e cores da aplicação instalada |
| `sw.js` | Funcionamento offline (página guardada e últimos dados vistos) |
| `icons/` | Ícones da aplicação |
| `lib/chart.umd.js` | Chart.js 4.4.1 (MIT) |

## Configuração

1. No Apps Script, criar uma implementação nova do tipo **Aplicação Web**, com
   descrição "Dashboard API", **Executar como: Eu** e **Acesso: Qualquer pessoa**.
   Esta implementação é separada da usada pelo equipamento.
2. Colar o URL dessa implementação em `config.js` → `API_URL`.
3. Colar o link da folha de cálculo em `config.js` → `SHEET_URL`.

## Publicação

GitHub → Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.

## Instalação

- **Android (Chrome):** abrir o endereço → menu ⋮ → *Instalar aplicação*.
- **iPhone (Safari):** abrir o endereço → Partilhar → *Adicionar ao ecrã principal*.
- **Computador (Chrome/Edge):** abrir o endereço → ícone de instalar na barra de endereço.

Ao publicar uma versão nova de `index.html`, aumentar `VERSAO` em `sw.js`
para os aparelhos receberem a atualização.
