import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  NativeModules,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, BadgeCheck, Leaf, Recycle, Sparkles } from 'lucide-react-native';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { useAppStore } from '../store/useAppStore';
import { colors, radius, shadow, type } from '../theme';
import { MotionPressable } from '../components/MotionPressable';
import { AnimatedEntrance } from '../components/AnimatedEntrance';
import { publicEnv } from '../config/env';

WebBrowser.maybeCompleteAuthSession();

export const LandingScreen = () => {
  const { setUser } = useAppStore();
  const [loading, setLoading] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [displayName, setDisplayName] = React.useState('');

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: publicEnv.googleWebClientId,
    webClientId: publicEnv.googleWebClientId,
    androidClientId: publicEnv.googleAndroidClientId,
    iosClientId: publicEnv.googleIosClientId,
    redirectUri: Platform.select({
      android: `${publicEnv.googleAndroidReversedClientId}:/oauthredirect`,
      ios: `${publicEnv.googleIosReversedClientId}:/oauthredirect`,
      default: undefined,
    }),
    selectAccount: true,
  });

  const enterDemoMode = () => {
    setUser({
      uid: 'demo-user',
      email: 'estudiante@tecsup.edu.pe',
      displayName: 'Estudiante Tecsup',
      photoURL: null,
      role: 'user',
    });
  };

  React.useEffect(() => {
    const signInWithGoogleToken = async () => {
      if (response?.type !== 'success') {
        if (response?.type === 'error') {
          console.error('Google auth error', response);
          alert('Google rechazo el inicio de sesion. Revisa la configuracion OAuth.');
        }
        setLoading(false);
        return;
      }

      const idToken = response.params.id_token;

      if (!idToken) {
        console.error('Google response without id_token', response);
        alert('Google no devolvio un token valido.');
        setLoading(false);
        return;
      }

      try {
        const credential = GoogleAuthProvider.credential(idToken);
        const userCredential = await signInWithCredential(auth, credential);
        const firebaseUser = userCredential.user;

        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || 'Estudiante Tecsup',
          photoURL: firebaseUser.photoURL,
          role: 'user',
        });
      } catch (error) {
        console.error('Firebase Google credential error', error);
        alert('Firebase no acepto el login de Google. Revisa que Google este habilitado.');
      } finally {
        setLoading(false);
      }
    };

    signInWithGoogleToken();
  }, [response, setUser]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      if (Platform.OS === 'android') {
        if (!NativeModules.RNGoogleSignin) {
          alert('Google Sign-In requiere instalar la nueva development build de Android.');
          return;
        }

        const { GoogleSignin } = require('@react-native-google-signin/google-signin') as typeof import('@react-native-google-signin/google-signin');

        GoogleSignin.configure({
          webClientId: publicEnv.googleWebClientId,
        });

        await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
        const result = await GoogleSignin.signIn();

        if (result.type !== 'success' || !result.data.idToken) {
          setLoading(false);
          return;
        }

        const credential = GoogleAuthProvider.credential(result.data.idToken);
        const userCredential = await signInWithCredential(auth, credential);
        const firebaseUser = userCredential.user;

        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || 'Estudiante Tecsup',
          photoURL: firebaseUser.photoURL,
          role: 'user',
        });
        return;
      }

      await promptAsync();
    } catch (error) {
      console.error('Auth prompt error', error);
      alert('No se pudo iniciar sesion con Google.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (mode: 'login' | 'register') => {
    const cleanEmail = email.trim();
    const cleanName = displayName.trim();

    if (!cleanEmail || !password || (mode === 'register' && !cleanName)) {
      alert('Completa los datos para continuar.');
      return;
    }

    if (password.length < 6) {
      alert('La contrasena debe tener al menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const userCredential =
        mode === 'register'
          ? await createUserWithEmailAndPassword(auth, cleanEmail, password)
          : await signInWithEmailAndPassword(auth, cleanEmail, password);

      if (mode === 'register') {
        await updateProfile(userCredential.user, { displayName: cleanName });
      }

      setUser({
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: userCredential.user.displayName || cleanName || 'Estudiante Tecsup',
        photoURL: userCredential.user.photoURL,
        role: 'user',
      });
    } catch (error) {
      console.error('Email auth error', error);
      alert('No se pudo iniciar sesion o registrar. Revisa que Email/Password este habilitado en Firebase.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <AnimatedEntrance>
            <View style={styles.brandCard}>
              <View style={styles.badgeRow}>
                <View style={styles.logoBadge}>
                  <Recycle size={36} color={colors.leafDark} strokeWidth={2.6} />
                </View>
                <View style={styles.badgeTextWrap}>
                  <Text style={styles.kicker}>Campus circular</Text>
                  <Text style={styles.brandName}>Tecsup Recicla</Text>
                </View>
              </View>
              <Text style={styles.title}>Dale nueva vida a lo que aun sirve.</Text>
              <Text style={styles.subtitle}>
                Dona, descubre y mueve objetos utiles dentro de la comunidad.
              </Text>
              <View style={styles.factRow}>
                <View style={styles.factPill}>
                  <Leaf size={15} color={colors.leafDark} strokeWidth={2.4} />
                  <Text style={styles.factText}>reusar</Text>
                </View>
                <View style={styles.factPill}>
                  <Sparkles size={15} color={colors.clay} strokeWidth={2.4} />
                  <Text style={[styles.factText, { color: colors.clay }]}>compartir</Text>
                </View>
              </View>
            </View>
          </AnimatedEntrance>

          <AnimatedEntrance delay={90}>
            <View style={styles.authContainer}>
              <View style={styles.authHeader}>
                <BadgeCheck size={20} color={colors.leafDark} strokeWidth={2.4} />
                <Text style={styles.authPrompt}>Entra a tu comunidad</Text>
              </View>

              {Platform.OS === 'ios' ? (
                <View style={styles.form}>
                  <TextInput
                    style={styles.input}
                    placeholder="Nombre"
                    placeholderTextColor={colors.muted}
                    value={displayName}
                    onChangeText={setDisplayName}
                    autoCapitalize="words"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Correo"
                    placeholderTextColor={colors.muted}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Contrasena"
                    placeholderTextColor={colors.muted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                  />
                  <MotionPressable
                    style={[styles.primaryButton, loading && styles.buttonDisabled]}
                    onPress={() => handleEmailAuth('register')}
                    disabled={loading}
                    accessibilityRole="button"
                  >
                    {loading ? <ActivityIndicator color={colors.cream} /> : <Text style={styles.primaryButtonText}>Crear cuenta</Text>}
                  </MotionPressable>
                  <MotionPressable
                    style={styles.secondaryButton}
                    onPress={() => handleEmailAuth('login')}
                    disabled={loading}
                    accessibilityRole="button"
                  >
                    <Text style={styles.secondaryButtonText}>Ya tengo cuenta</Text>
                  </MotionPressable>
                </View>
              ) : (
                <MotionPressable
                  style={[styles.googleButton, (loading || !request) && styles.buttonDisabled]}
                  onPress={handleGoogleLogin}
                  disabled={loading || !request}
                  accessibilityRole="button"
                  sparkSize={92}
                >
                  <View style={styles.googleIcon}>
                    <Text style={styles.googleG}>G</Text>
                  </View>
                  <Text style={styles.googleButtonText}>
                    {loading ? 'Conectando...' : 'Continuar con Google'}
                  </Text>
                  {loading ? <ActivityIndicator color={colors.leafDark} /> : <ArrowRight size={18} color={colors.leafDark} strokeWidth={2.6} />}
                </MotionPressable>
              )}

              <MotionPressable
                style={styles.demoButton}
                onPress={enterDemoMode}
                accessibilityRole="button"
                sparkSize={76}
              >
                <Sparkles size={16} color={colors.clay} strokeWidth={2.4} />
                <Text style={styles.demoButtonText}>Entrar en modo demo</Text>
              </MotionPressable>
            </View>
          </AnimatedEntrance>

          <Text style={styles.footer}>Hecho para reciclar mas y desperdiciar menos.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    padding: 18,
    paddingBottom: 28,
    justifyContent: 'space-between',
    gap: 20,
  },
  brandCard: {
    backgroundColor: colors.soil,
    borderRadius: radius.xl,
    padding: 20,
    borderWidth: 1,
    borderColor: '#42513f',
    overflow: 'hidden',
    ...shadow.card,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBadge: {
    width: 66,
    height: 66,
    borderRadius: 22,
    backgroundColor: colors.surfaceMint,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-5deg' }],
  },
  badgeTextWrap: {
    flex: 1,
    gap: 2,
  },
  kicker: {
    ...type.caption,
    color: colors.mint,
    textTransform: 'uppercase',
  },
  brandName: {
    ...type.section,
    color: colors.cream,
  },
  title: {
    ...type.hero,
    color: colors.cream,
    marginTop: 24,
  },
  subtitle: {
    ...type.body,
    color: '#d7ead1',
    marginTop: 8,
  },
  factRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 18,
  },
  factPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  factText: {
    ...type.caption,
    color: colors.leafDark,
    textTransform: 'uppercase',
  },
  authContainer: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 14,
    ...shadow.card,
  },
  authHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  authPrompt: {
    ...type.section,
    color: colors.text,
    textAlign: 'center',
  },
  form: {
    width: '100%',
    gap: 10,
  },
  input: {
    width: '100%',
    backgroundColor: colors.cream,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: colors.text,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.line,
  },
  primaryButton: {
    backgroundColor: colors.leaf,
    padding: 16,
    borderRadius: radius.md,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    ...type.subtitle,
    color: colors.cream,
  },
  secondaryButton: {
    backgroundColor: colors.surfaceMint,
    padding: 14,
    borderRadius: radius.md,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#c7e9be',
  },
  secondaryButtonText: {
    ...type.caption,
    color: colors.leafDark,
    fontSize: 14,
  },
  googleButton: {
    minHeight: 58,
    flexDirection: 'row',
    backgroundColor: colors.cream,
    borderRadius: radius.lg,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow.soft,
  },
  buttonDisabled: {
    opacity: 0.72,
  },
  googleIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleG: {
    fontSize: 18,
    fontWeight: '900',
    color: '#4285F4',
  },
  googleButtonText: {
    ...type.subtitle,
    color: colors.text,
    flexShrink: 1,
  },
  demoButton: {
    minHeight: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#f7e9cf',
    borderWidth: 1,
    borderColor: colors.line,
  },
  demoButtonText: {
    ...type.caption,
    color: colors.clay,
    fontSize: 14,
  },
  footer: {
    ...type.caption,
    color: colors.muted,
    textAlign: 'center',
  },
});
