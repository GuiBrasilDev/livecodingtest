# Sistema de Produtos (.NET + React)

## Descrição
Projeto de exemplo para listar e editar produtos, com backend em .NET 8 e frontend em React (Vite).

## Pré-requisitos
- .NET 8 SDK instalado
- Node.js (versão recomendada 18 ou superior)
- npm (gerenciador de pacotes do Node)

## Como rodar o backend (.NET)
1. Abra o terminal na pasta do projeto backend (onde está o arquivo `.csproj`).
2. Execute:
3. O backend estará disponível em `http://localhost:5047` (ou porta informada no terminal).

## Como rodar o frontend (React)
1. Abra outro terminal na pasta do frontend (onde está o arquivo `package.json`).
2. Execute:
(Apenas na primeira vez, para instalar as dependências)
3. Depois, execute:
4. O frontend estará disponível em `http://localhost:5173`.

## Configurando o Proxy (Vite)
Para conectar o frontend ao backend, adicione ao arquivo `vite.config.js`:

## Testando
- Acesse `http://localhost:5173` no navegador.
- O frontend irá consumir a API do backend normalmente.

## Observações
- O backend usa dados em memória, sem banco de dados.
- Para editar ou adicionar produtos, altere o código do controller.

---

Siga esses passos e qualquer pessoa conseguirá abrir, rodar e testar o projeto facilmente!
