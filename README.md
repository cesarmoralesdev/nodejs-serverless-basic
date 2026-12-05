npm init -y

git init

npx tsc --init
    elegir y


database

usaremos el orm prisma

npm install -D tsx

npm install prisma@7 dotenv --save-dev

npm install @prisma/client@7 @prisma/adapter-better-sqlite3

npx prisma init

npx prisma migrate dev --name init

npx prisma generate

npx prisma db push

npm install @prisma/adapter-pg pg
npm install -D @types/pg
npm install @nestjs/config


DATABASE_URL_LOCAL="postgresql://postgres:postgres@localhost:5499/nestdb?schema=public"


npm install -g neon@latest

npm install @neon/config @neon/functions hono pg

neon link

ver imagen de despliegue, donde sale que opciones elegimos

neon dev

neon functions deploy users --src src/index.ts

ejemplo de console:
Function users
URL            https://br-divine-sky-bd4kwirn-users.compute.c-8.us-east-2.aws.neon.tech/
Deployment ID  1
Status         completed
Runtime        nodejs24
Memory         2048 MiB
Created At     2026-12-05T07:12:25.260887Z





