# Filminis — Gerenciamento de Filmes

Projeto desenvolvido para a unidade curricular de Front-end da Escola e Faculdade de Tecnologia SENAI Roberto Mange.

**Aluna:** Ana Paula da Silva Leite  
**Turma:** 2DS-MB  
**Professora:** Mariany Morais

## Sobre o projeto

O Filminis é uma aplicação web para gerenciamento e consulta de filmes. O sistema permite explorar o catálogo, pesquisar títulos, aplicar filtros, visualizar informações detalhadas, cadastrar filmes e gerenciar o conteúdo conforme as permissões de cada usuário.

## Funcionalidades

- Página inicial e catálogo de filmes.
- Busca por título e filtros por gênero, ano, diretor e ator.
- Visualização de detalhes dos filmes.
- Cadastro de usuários e autenticação com JWT.
- Cadastro de filmes e aprovação de novos filmes por administradores.
- Edição e exclusão de filmes por administradores.
- Perfil do usuário e filmes favoritos.
- Validação de formulários.

## Tecnologias utilizadas

| Front-end | Back-end | Banco de dados |
| React, JavaScript, HTML, CSS, Vite, React Router | Python, HTTPServer, JWT, python-dotenv | MySQL |

## Requisitos para execução

Instale os seguintes programas antes de começar:

- [Git](https://git-scm.com/)
- [Python](https://www.python.org/downloads/) 3 (recomendado 3.12)
- [Node.js](https://nodejs.org/) 22.12 ou superior, em versão LTS compatível com Vite 8, com npm
- [MySQL Community Server](https://dev.mysql.com/downloads/mysql/) 8.0 ou superior
- [MySQL Workbench](https://dev.mysql.com/downloads/workbench/) (recomendado)
- Visual Studio Code (opcional)

Verifique as instalações pelo terminal:

```bash
git --version
python --version
node --version
npm --version
```

## Como executar o projeto

### 1. Clonar os repositórios

Abra o terminal na pasta em que deseja armazenar o projeto e execute:

```bash
git clone https://github.com/AnaSilvaLeite/Filminis_Ana.git
git clone https://github.com/marianymorais/Filminis-BACK.git
```

Os arquivos `.env` serão criados nos próximos passos.

### 2. Criar e importar o banco de dados

Certifique-se de que o serviço MySQL esteja em execução.

1. Abra o MySQL Workbench e conecte-se ao servidor local usando o usuário e a senha configurados na instalação do MySQL.
2. Selecione **File > Open SQL Script**.
3. Abra o arquivo `BancoFilminis.sql`
4. Execute todo o script utilizando o botão de raio na barra de ferramentas.
5. Atualize a lista **Schemas** e verifique a existência do banco `filme_ana`.


### 3. Configurar o backend

Em um terminal PowerShell, partindo da pasta que contém os dois repositórios:

```powershell
cd Filminis-BACK/FILMESERVER
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```


#### Configurar o arquivo .env do backend

Na pasta `FILMESERVER`, copie o arquivo `.env.example` para `.env`:

Abra o arquivo `.env` e configure:

```env
HOST=localhost
PORT=8000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=filme_ana
DB_USER=root
DB_PASSWORD=SUA_SENHA_DO_MYSQL
```

Substitua `DB_USER` e `DB_PASSWORD` pelos dados de acesso ao seu servidor MySQL. A senha do MySQL não é a mesma senha utilizada para entrar no Filminis. Caso a instalação local não tenha senha, utilize `DB_PASSWORD=`.

Mantenha o MySQL na porta padrão 3306: a função de conexão consultada do backend utiliza a porta padrão do conector MySQL.

### 4. Iniciar o backend

Com o ambiente virtual ativo e dentro da pasta `FILMESERVER`, execute:

```bash
python server.py
```

A API estará disponível no endereço:

```text
http://localhost:8000
```

Para verificar a comunicação com o banco, abra no navegador:

```text
http://localhost:8000/filme?id=1
```

Uma resposta JSON com os dados do filme indica que o endpoint está acessível e que a consulta ao banco foi realizada.

**Mantenha esse terminal aberto durante a utilização do sistema.**

### 5. Configurar o frontend

Abra um segundo terminal na pasta que contém os repositórios e execute:

```bash
cd Filminis_Ana
npm install
```

Crie um arquivo chamado `.env` na raiz do frontend, na mesma pasta do `package.json`, com o seguinte conteúdo:

```env
VITE_API_URL=http://localhost:8000
```

Essa variável define o endereço da API consumida pela aplicação React. Caso o backend seja executado em outro endereço compatível, ajuste a variável e reinicie o Vite.

### 6. Iniciar o frontend

Execute no terminal do frontend:

```bash
npm run dev
```

Acesse o endereço indicado pelo Vite no terminal, normalmente:

```text
http://localhost:5173
```

O navegador poderá ser aberto automaticamente. Para o funcionamento completo, mantenha o MySQL, o backend e o frontend em execução simultaneamente.

## Usuários de demonstração

Utilize as contas de teste do banco de dados da entrega:

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Administrador | `admin@example.com` | `admin` |
| Usuário comum | `usuario@gmail.com` | `user` |

### Administrador

Pode consultar o catálogo, cadastrar filmes, analisar e aprovar novos cadastros, editar e excluir filmes.

### Usuário comum

Pode consultar o catálogo, pesquisar, utilizar os filtros, acessar o perfil, favoritar filmes e enviar novos cadastros para aprovação. Não possui permissão para editar diretamente ou excluir filmes do catálogo.

As permissões seguem os endpoints disponibilizados pelo backend da professora. As contas acima são destinadas exclusivamente à demonstração local e não devem ser utilizadas em produção.

## Roteiro de teste

1. Acesse a página inicial e confira a listagem de filmes.
2. Realize uma busca por título e teste os filtros disponíveis.
3. Abra a página de detalhes de um filme.
4. Entre com a conta de usuário comum.
5. Cadastre um filme de teste e confira o perfil e os favoritos.
6. Saia da conta e entre como administrador.
7. Acesse as pendências e aprove o cadastro realizado.
8. Confira o filme no catálogo, edite suas informações e teste a exclusão do filme criado para demonstração.

## Outros comandos do frontend

```bash
npm run build
npm run preview
npm run lint
```

- `build`: gera os arquivos de produção na pasta `dist`.
- `preview`: permite visualizar localmente o build após sua geração.
- `lint`: executa a análise estática do código com ESLint.

## Solução de problemas

| Problema | Solução |
| Python ou npm não reconhecido | Confira a instalação e o PATH; abra novamente o terminal. |
| PowerShell bloqueia a ativação do ambiente virtual | Utilize o Prompt de Comando com `venv\Scripts\activate.bat` ou execute diretamente `venv\Scripts\python.exe`. |
| Erro de conexão com MySQL | Confira se o serviço está ativo, a porta 3306 e as credenciais do `.env`. |
| Banco de dados não encontrado | Importe o arquivo SQL e confirme `DB_NAME=filme_ana`. |
| Erro ao importar o SQL | Utilize MySQL 8.0 ou superior, compatível com a collation `utf8mb4_0900_ai_ci`. |
| Frontend não conecta à API | Confira se `python server.py` está em execução e revise `VITE_API_URL`. |
| Porta 5173 ocupada | Utilize o endereço alternativo indicado no terminal do Vite. |
| Porta 8000 ocupada | Encerre o outro processo que utiliza essa porta antes de iniciar a API. |
| Login inválido | Confira se as contas foram importadas corretamente e se está utilizando o banco da entrega. |
| Imagens não carregam | Verifique a conexão com a internet e a disponibilidade das URLs das imagens. |

## Segurança e configuração

Não publique os arquivos `.env` contendo credenciais reais. Inclua `.env` e `.env.local` no `.gitignore`, caso ainda não estejam presentes. Mantenha somente exemplos de configuração sem senhas reais no repositório.

## Repositórios

- Front-end: [AnaSilvaLeite/Filminis_Ana](https://github.com/AnaSilvaLeite/Filminis_Ana)
- Back-end fornecido pela professora: [marianymorais/Filminis-BACK](https://github.com/marianymorais/Filminis-BACK)

---

Desenvolvido por **Ana Paula da Silva Leite — 2DS-MB**, SENAI Roberto Mange
