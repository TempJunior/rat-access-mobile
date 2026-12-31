# Rat Access App

### Aplicativo mobile para cadastro e controle de acesso por reconhecimento facial

O usuário se cadastra com nome, email e uma foto do rosto. Depois, para entrar, informa o email e tira uma nova foto: o app mostra se o acesso foi liberado ou negado.

O app só captura os dados e exibe o resultado. A decisão é feita por outros dois projetos:

```text
rat-access-app  ──►  rat-gatekeeper-api  ──►  rat-like-face-engine
 (este projeto)       (decide o acesso)        (processa os rostos)
                             │
                             ▼
                         PostgreSQL
```

| Projeto | Responsabilidade |
|---|---|
| [rat-gatekeeper-api](https://github.com/TempJunior/rat-gatekeeper-api) | Guarda os usuários e decide o acesso. É a única API que o app chama |
| [rat-like-face-api](https://github.com/TempJunior/rat-like-face-api) | Gera e compara os vetores faciais (embeddings) |

# Funcionalidades

- **Tela inicial:** apresenta o projeto e leva para o app.
- **Cadastrar:** envia nome, email e foto para registrar um usuário.
- **Entrar:** envia email e foto, e abre a pista ou nega o acesso com um susto.
- **Pista:** tela interna, só abre quando a API devolve `allowed: true`. Tem um rato dançando em pixel art, com música.
- **Sem rolagem:** a câmera se ajusta ao espaço livre para tudo caber na tela.
- **Câmera frontal:** pede a permissão e tira a foto dentro do próprio app.
- **Mensagens de erro:** mostra o motivo devolvido pela Gatekeeper, como email já cadastrado ou nenhum rosto na foto.

# Stack

| Tecnologia | Versão | Uso |
|---|---|---|
| Expo | SDK 58 | Plataforma e ferramentas de desenvolvimento |
| React Native | 0.88 | Interface mobile |
| React | 19.3 | Componentes e estado |
| TypeScript | 6.0 | Linguagem |
| Expo Router | 58 | Rotas e proteção da tela interna |
| expo-image | 58 | Fotos de fundo e animação do rato |
| expo-audio | 58 | Som do susto e música da pista |
| expo-camera | 58 | Permissão e captura da foto |
| expo-file-system | 58 | Leitura da foto para o envio |
| Docker | Node 22 | Servidor de desenvolvimento em container |

# Variáveis de ambiente

| Variável | Onde fica | Quando usar | Descrição |
|---|---|---|---|
| `EXPO_PUBLIC_API_URL` | `.env` na raiz deste projeto | Sem Docker | URL da Gatekeeper, sem barra no final |
| `HOST_IP` | `.env` na pasta do `docker-compose.yml` | Com Docker | IP do seu computador na rede local |

As duas usam o **IP do computador na rede local**. Para descobrir o seu:

```bash
ipconfig                     # Windows: procure por "Endereço IPv4"
ipconfig getifaddr en0       # macOS
hostname -I                  # Linux
```

> [!IMPORTANT]
> Não use `localhost`. No celular, `localhost` é o próprio celular, e não o computador onde a API está rodando.

> [!WARNING]
> Variáveis com o prefixo `EXPO_PUBLIC_` ficam visíveis em texto puro no app compilado. Nunca coloque senhas ou chaves nelas.

# Como rodar o projeto

Nos dois modos, você precisa de:

- Um celular Android ou iOS na **mesma rede Wi-Fi** do computador.
- O **Expo Go** compatível com o **SDK 58**. A versão das lojas acompanha o SDK mais recente. Se aparecer `Project is incompatible with this version of Expo Go`, baixe a versão correta para Android em [expo.dev/go](https://expo.dev/go) ou veja as [opções para iPhone](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/).

## 1. Rodando localmente, sem Docker

Você precisa do Node.js 22.13 ou superior da linha 22 (ou 24.3+ da linha 24) e da Gatekeeper rodando na porta `8080`. Para subi-la, siga o [README da Gatekeeper](https://github.com/TempJunior/rat-gatekeeper-api).

1. Clone o repositório e instale as dependências:

```bash
git clone https://github.com/TempJunior/rat-access-mobile.git rat-access-app
cd rat-access-app
npm install
```

2. Crie um arquivo `.env` na raiz do projeto, trocando o IP pelo seu:

```env
EXPO_PUBLIC_API_URL=http://192.168.0.10:8080
```

3. Inicie o servidor de desenvolvimento:

```bash
npm start
```

4. Leia o QR Code do terminal com o Expo Go (Android) ou com a câmera (iPhone).

Se você mudar o `.env` com o app aberto, recarregue o app para usar o novo valor.

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor e mostra o QR Code |
| `npm run android` | Inicia e abre no emulador ou dispositivo Android |
| `npm run ios` | Inicia e abre no simulador iOS (apenas macOS) |

> [!NOTE]
> O script `npm run web` existe, mas a versão web ainda não funciona: faltam as dependências `react-dom` e `react-native-web`.

## 2. Rodando com Docker

O ***docker-compose.yml*** sobe o Postgres, a Engine, a Gatekeeper e o servidor do app juntos. Ele precisa ficar na **pasta que contém os três repositórios**:

```text
cara-de-rato-app/
├── .env
├── docker-compose.yml
├── rat-access-app/
├── rat-gatekeeper-api/
└── rat-like-face-engine/
```

1. Crie a pasta e clone os repositórios. Os nomes das pastas são obrigatórios, pois são os que o compose procura:

```bash
mkdir cara-de-rato-app
cd cara-de-rato-app
git clone https://github.com/TempJunior/rat-access-mobile.git rat-access-app
git clone https://github.com/TempJunior/rat-gatekeeper-api.git
git clone https://github.com/TempJunior/rat-like-face-api.git rat-like-face-engine
```

2. Copie o compose para a pasta de fora:

```bash
cp rat-gatekeeper-api/docker-compose.yml .
```

3. Nessa mesma pasta, crie um arquivo `.env` com o IP do seu computador:

```env
HOST_IP=192.168.0.10
```

O compose usa esse valor para montar a `EXPO_PUBLIC_API_URL` e o endereço do QR Code. Não é preciso criar o `.env` dentro de `rat-access-app`.

4. Suba tudo:

```bash
docker compose up --build -d
```

O primeiro build demora mais, porque a imagem da Engine baixa o modelo facial.

5. Abra os logs do app e leia o QR Code com o celular:

```bash
docker compose logs -f react_native_app
```

| Serviço | Endereço no seu computador |
|---|---|
| Servidor do app (Metro) | `http://localhost:8081` |
| Gatekeeper | `http://localhost:8080` |
| Engine | `http://localhost:8002` (Swagger em `/docs`) |
| Postgres | `localhost:5434` |

Para parar tudo, mantendo os dados:

```bash
docker compose down
```

> [!NOTE]
> Use o compose em vez de rodar a imagem sozinha. O comando padrão do `Dockerfile` é `web`, que ainda não funciona. O compose troca esse comando por `start`.

# Como usar

1. Na tela inicial, toque em **Entrar no app**.
2. Na aba **Cadastrar**, preencha nome e email e permita o uso da câmera.
3. Toque no botão redondo para tirar a foto, com apenas um rosto no quadro, e depois em **Cadastrar**. Se não gostar da foto, toque em **Tirar outra foto**.
4. Na aba **Entrar**, informe o mesmo email, tire uma nova foto e toque em **Entrar**.
5. Se o rosto conferir, o app abre a pista. Se não, um rato bem feio pula na tela e aparece `Você foi pego, seu RATO!`. O botão **Sair** volta para a tela inicial.

O acesso vale só enquanto o app está aberto: ao recarregar, é preciso entrar de novo.

# Integração com a API

| Tela | Método | Rota | Campos |
|---|---|---|---|
| Cadastrar | POST | `/v1/people/register` | `name`, `email`, `file` |
| Entrar | POST | `/v1/access/check` | `email`, `file` |

Os dados são enviados como `multipart/form-data`. As respostas e os códigos de erro estão no [README da Gatekeeper](https://github.com/TempJunior/rat-gatekeeper-api).

# Estrutura do projeto

```text
rat-access-app/
├── app.json              # Configuração do Expo
├── Dockerfile
├── assets/               # Ícones, fotos de fundo e rato dançando
└── src/
    ├── app/              # Rotas (Expo Router)
    │   ├── _layout.tsx   # Fontes, sessão e rotas protegidas
    │   ├── index.tsx     # Tela inicial
    │   ├── entrar.tsx    # Verificação de acesso
    │   ├── cadastrar.tsx # Cadastro
    │   └── pista.tsx     # Tela interna, só com acesso liberado
    ├── api.ts            # Chamadas para a Gatekeeper
    ├── sessao.tsx        # Guarda se o acesso foi liberado
    ├── CameraFoto.tsx    # Permissão, captura e prévia da foto
    ├── Abas.tsx          # Troca entre Entrar e Cadastrar
    ├── Aviso.tsx         # Resultado e mensagens de erro
    ├── Susto.tsx         # Jump scare do acesso negado
    ├── Botao.tsx         # Botão padrão
    ├── Campo.tsx         # Campo de texto com rótulo
    ├── Tela.tsx          # Base das telas, com foto de fundo opcional
    ├── Texto.tsx         # Texto e título
    ├── imagens.ts        # Imagens usadas nas telas
    ├── estilos.ts        # Estilos compartilhados
    └── tema.ts           # Cores e fontes
```

# Problemas comuns

**`Nao consegui comunicar com o gatekeeper`**

1. No navegador do celular, abra `http://SEU_IP:8080/v1/health`. Deve aparecer `Api no ar`.
2. Se não abrir, confira se a Gatekeeper está rodando, se o celular está na mesma rede e se o firewall libera a porta `8080`.
3. Se abrir, confira o IP no `.env` e recarregue o app. O IP pode mudar ao trocar de rede.

**O QR Code não abre o app**

Confira se o firewall libera a porta `8081` e, no Docker, se o `HOST_IP` está correto. Depois de mudar o `HOST_IP`, rode `docker compose up -d` de novo.

**`Unable to resolve module` no Docker, depois de atualizar o projeto**

O container está com o `node_modules` antigo. Recrie com `docker compose up --build -V -d`.

# Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
