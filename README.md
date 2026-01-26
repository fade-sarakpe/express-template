1_ in first step create folder for project and navigate to it 

```bash
mkdir express-template
cd express-template
yarn init -y
```
2_ install express 
```bash
yarn add express 
yarn add @types/express --dev
```

now you can run project with this command 
```bash
node src/app.js
```
--------------------------------------------------------------------

3_ add typescript
```bash
yarn add typescript ts-node --dev
yarn tsc --init
```
and change type to "module" in package.json

now you can run ``` yarn tsc ``` to compile ts file to js 
and write ``` node dist/app.js ``` to run project
- note: You must first define `dist` and `src` in your tsconfig.json.
and add script 'start & build' in package.json
```json
"scripts": {
    "start": "node dist/app.js",
    "build": "yarn tsc"
  }
```
--------------------------------------------------------------------

4_ add nodemon
```bash
yarn add nodemon --dev
```
and add script 'dev' in package.json
```json
"scripts": {
    "dev": "nodemon src/app.ts"
  }
```

---------------------------------------------------------------------

5_ add architecture

after add architecture and add server file 
change app file in package.json to server file
```json
  "scripts": {
    "build": "yarn tsc",
    "start": "yarn build && node dist/server.js",
    "dev": "nodemon src/server.ts"
  }
```
core: 
in first add routes.interface => add routes and inheritance from routes
create controller and make instance in routes
create class App in app.ts and create server to group the routes & start server

---------------------------------------------------------------------


6_ for dto using class-validator we need 3 package

```bash
yarn add class-validator class-transformer reflect-metadata
```
class-validator => for select type for property in dto => @IsString()
class-transformer => for transform plain object to class instance => plainToInstance(CreateUserDto, req.body)
reflect-metadata => for use decorator in dto => allow use @IsString()

and don`t forgot add this in tsconfig.json
```json
"compilerOptions": {
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true
  }
``` 
 
-----------------------------------------------------------------------

7_ After setting up the architecture and DTOs, we add centralized error handling.
   We create an AppError class to represent application-level errors and an errorMiddleware to handle them globally.
   The middleware is registered in app.ts.
   Whenever the application needs to throw a controlled error, we use:
   throw new AppError(400, "Error message").

------------------------------------------------------------------------

8_ We add logging to record application events and errors.
   ``` yarn add winston winston-transport```
   We use a logging library like Winston to log messages to the console or a file.
   Logging helps us understand application behavior and diagnose issues.

------------------------------------------------------------------------

9_ yarn add cors hpp helmet compression cookie-parser 

------------------------------------------------------------------------

10_ we add dotenv to load environment variables from a .env file.
``` yarn add dotenv ```
    and config folder to management environment variables

------------------------------------------------------------------------

11_ we add alias path in tsconfig.json
  ```json
  "compilerOptions": {
      "baseUrl": ".",
      "paths": {
        "@/*": ["src/*"]
      }
    }
  ```
  and add tsconfig-paths to resolve alias path in runtime
  ```bash
  yarn add tsconfig-paths
  ```
  and add script 'dev' in package.json
  ```json
  "scripts": {
      "dev": "nodemon -r tsconfig-paths/register src/server.ts"
    }
  ```
  and add tsc-alias to resolve alias path in compile time
  ```bash
  yarn add tsc-alias --dev
  ```
  and add script 'build' in package.json
  ```json
  "scripts": {
      "build": "yarn tsc && tsc-alias"
    }
  ```

  -----------------------------------------------------------

  ** if you have database and tables, you can use ``` npx prisma db pull ``` to generate prisma schema from database

  ** also update client
  ```bash
  generator client {
    provider = "prisma-client-js"
  }
 ```
  some command
  ```bash
    npx prisma migrate reset
    npx prisma migrate dev
    npx prisma generate
  ```
  -----------------------------------------------------------

  to connect from prisma to neon + migrate db 
  https://neon.com/docs/guides/prisma
  https://neon.com/docs/import/migrate-from-postgres

  -----------------------------------------------------------
