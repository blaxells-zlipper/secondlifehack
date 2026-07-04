export const requirePublicEnv = (name: string) => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
};

export const publicEnv = {
  firebaseApiKey: requirePublicEnv('EXPO_PUBLIC_FIREBASE_API_KEY'),
  firebaseAuthDomain: requirePublicEnv('EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN'),
  firebaseProjectId: requirePublicEnv('EXPO_PUBLIC_FIREBASE_PROJECT_ID'),
  firebaseStorageBucket: requirePublicEnv('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET'),
  firebaseMessagingSenderId: requirePublicEnv('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID'),
  firebaseAppId: requirePublicEnv('EXPO_PUBLIC_FIREBASE_APP_ID'),
  firebaseMeasurementId: requirePublicEnv('EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID'),
  googleWebClientId: requirePublicEnv('EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID'),
  googleAndroidClientId: requirePublicEnv('EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID'),
  googleIosClientId: requirePublicEnv('EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID'),
  googleAndroidReversedClientId: requirePublicEnv('EXPO_PUBLIC_GOOGLE_ANDROID_REVERSED_CLIENT_ID'),
  googleIosReversedClientId: requirePublicEnv('EXPO_PUBLIC_GOOGLE_IOS_REVERSED_CLIENT_ID'),
  uploadServerUrl: process.env.EXPO_PUBLIC_UPLOAD_SERVER_URL || 'http://localhost:3001',
};
