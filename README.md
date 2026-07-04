# Second Life Hack

App Expo para donar, publicar y descubrir objetos reutilizables dentro de una comunidad estudiantil.

## Requisitos

- Node.js
- Expo development build
- Android SDK configurado para builds locales

## Configuracion local

1. Copia `.env.example` a `.env`.
2. Completa las variables de Firebase, Google OAuth y el servidor local de imagenes.
3. Coloca tu `google-services.json` en la raiz del proyecto para builds Android locales.

Los archivos `.env`, `google-services.json`, `android/local.properties` y las carpetas nativas generadas no se suben al repositorio.

## Comandos utiles

```bash
npm install
npm run upload-server
npx expo start --dev-client --tunnel --port 8082 -c
```

Para generar una development build Android:

```bash
npx expo run:android --port 8082
```
