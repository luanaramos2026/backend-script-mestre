# backend-base-em
API RESTful em Node.js, Express, PostgreSQL e Sequelize usando arquitetura em n-camadas.

Instale dependências com `npm install`, configure `.env` e execute `npm start`.

Fluxo: Cliente → Routes → Controller → Service → DTO → Repository → Model → PostgreSQL.


# GitHub

Criar repositório:

git init
git add .
git commit -m "Projeto inicial"
git branch -M main
git remote add origin URL_DO_REPOSITORIO
git push -u origin main


# Clonar em outro computador

git clone URL_DO_REPOSITORIO
cd backend-base-em
npm install
copiar .env
npm start


# Windows

Instalação:

scripts/windows/install.bat

Executar:

scripts/windows/start.bat


# Linux

Dar permissão:

chmod +x scripts/linux/*.sh

Instalar:

./scripts/linux/install.sh

Executar:

./scripts/linux/start.sh


# Power BI

A API pode ser consumida usando conexão Web ou conexão direta PostgreSQL.
Exemplos de análises:

- temperatura média por estação
- variação de umidade durante o dia
- comparação entre regiões


# Faixas de análise

Temperatura:

- abaixo de 20°C: baixa
- 20°C até 30°C: moderada
- acima de 30°C: elevada


Umidade:

- abaixo de 30%: baixa
- 30% até 70%: normal
- acima de 70%: alta


# Melhorias futuras

- autenticação
- Docker
- Swagger
- testes automatizados
- dashboard web
