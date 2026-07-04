import React, { useCallback, useEffect, useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Camera, CheckCircle2, ImagePlus, MapPin, PackagePlus } from 'lucide-react-native';
import { colors, radius, shadow, type } from '../theme';
import { useAppStore } from '../store/useAppStore';
import { addItem, uploadImageAsync } from '../services/firebaseService';
import { MotionPressable } from '../components/MotionPressable';
import { AnimatedEntrance } from '../components/AnimatedEntrance';

export const AddObjectScreen = () => {
  const { user } = useAppStore();
  const setAddObjectSubmit = useAppStore(state => state.setAddObjectSubmit);
  const setIsPublishingObject = useAppStore(state => state.setIsPublishingObject);
  const navigation = useNavigation();
  const [title, setTitle] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [location, setLocation] = useState<'Lugar 1' | 'Lugar 2'>('Lugar 1');
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const handleSubmit = useCallback(async () => {
    if (loading) return;

    if (!title.trim() || !imageUri || !user) {
      alert('Completa el titulo y selecciona una imagen.');
      return;
    }

    setLoading(true);
    setIsPublishingObject(true);
    try {
      const url = await uploadImageAsync(imageUri);
      await addItem({ title: title.trim(), imageUrl: url, location, userId: user.uid });
      alert('Publicacion creada exitosamente.');
      navigation.goBack();
    } catch (error) {
      console.error(error);
      alert('No se pudo subir la imagen. Verifica que el servidor local de uploads este encendido.');
    } finally {
      setLoading(false);
      setIsPublishingObject(false);
    }
  }, [imageUri, loading, location, navigation, setIsPublishingObject, title, user]);

  useEffect(() => {
    setAddObjectSubmit(() => handleSubmit);
    return () => {
      setAddObjectSubmit(null);
      setIsPublishingObject(false);
    };
  }, [handleSubmit, setAddObjectSubmit, setIsPublishingObject]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingVertical: 12 }}>
          <MotionPressable
            onPress={() => navigation.goBack()}
            style={{
              width: 42,
              height: 42,
              borderRadius: 21,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.line,
            }}
            accessibilityRole="button"
            accessibilityLabel="Volver"
            sparkSize={62}
          >
            <ArrowLeft size={20} color={colors.leafDark} strokeWidth={2.6} />
          </MotionPressable>
          <Text style={[type.section, { color: colors.text }]}>Agregar objeto</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 122, gap: 18 }} showsVerticalScrollIndicator={false}>
          <AnimatedEntrance>
            <View
              style={[
                {
                  backgroundColor: colors.soil,
                  borderRadius: radius.xl,
                  padding: 18,
                  borderWidth: 1,
                  borderColor: '#41503f',
                  gap: 8,
                  overflow: 'hidden',
                },
                shadow.card,
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: colors.surfaceMint,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PackagePlus size={21} color={colors.leafDark} strokeWidth={2.5} />
                </View>
                <Text style={[type.caption, { color: colors.surfaceMint, textTransform: 'uppercase' }]}>Nueva publicacion</Text>
              </View>
              <Text style={[type.title, { color: colors.cream, marginTop: 6 }]}>Comparte algo util</Text>
              <Text style={[type.body, { color: '#d7ead1' }]}>
                Sube una foto clara, elige el punto y deja que otra persona lo encuentre.
              </Text>
            </View>
          </AnimatedEntrance>

          <AnimatedEntrance delay={80}>
            <MotionPressable
              onPress={pickImage}
              accessibilityRole="button"
              accessibilityLabel="Seleccionar imagen"
              sparkSize={112}
              style={[
                {
                  minHeight: 230,
                  borderRadius: radius.xl,
                  overflow: 'hidden',
                  backgroundColor: imageUri ? colors.surface : colors.surfaceMint,
                  borderWidth: 1,
                  borderColor: imageUri ? colors.line : '#bfe8b6',
                },
                shadow.card,
              ]}
            >
              {imageUri ? (
                <View>
                  <Image source={{ uri: imageUri }} style={{ width: '100%', height: 250 }} />
                  <View
                    style={{
                      position: 'absolute',
                      left: 12,
                      bottom: 12,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 7,
                      backgroundColor: colors.soil,
                      borderRadius: 999,
                      paddingHorizontal: 11,
                      paddingVertical: 7,
                    }}
                  >
                    <CheckCircle2 size={15} color={colors.mint} strokeWidth={2.5} />
                    <Text style={[type.caption, { color: colors.cream }]}>Foto lista</Text>
                  </View>
                </View>
              ) : (
                <View style={{ flex: 1, minHeight: 230, alignItems: 'center', justifyContent: 'center', padding: 22, gap: 11 }}>
                  <View
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 36,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: colors.surface,
                      borderWidth: 1,
                      borderColor: colors.line,
                    }}
                  >
                    <ImagePlus size={34} color={colors.leafDark} strokeWidth={2.4} />
                  </View>
                  <Text style={[type.title, { color: colors.text, textAlign: 'center' }]}>Sube una foto clara</Text>
                  <Text style={[type.body, { color: colors.moss, textAlign: 'center' }]}>
                    Muestra el objeto como lo recibiria otra persona.
                  </Text>
                </View>
              )}
            </MotionPressable>
          </AnimatedEntrance>

          <AnimatedEntrance delay={130}>
            <View style={{ gap: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <Camera size={16} color={colors.clay} strokeWidth={2.4} />
                <Text style={[type.caption, { color: colors.moss, textTransform: 'uppercase' }]}>Titulo</Text>
              </View>
              <TextInput
                style={[
                  {
                    backgroundColor: colors.surface,
                    borderRadius: radius.lg,
                    padding: 16,
                    fontSize: 17,
                    color: colors.text,
                    borderWidth: 1,
                    borderColor: colors.line,
                  },
                  shadow.soft,
                ]}
                placeholder="Ej. Caja organizadora"
                placeholderTextColor={colors.muted}
                value={title}
                onChangeText={setTitle}
              />
            </View>
          </AnimatedEntrance>

          <AnimatedEntrance delay={180}>
            <View style={{ gap: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <MapPin size={16} color={colors.clay} strokeWidth={2.4} />
                <Text style={[type.caption, { color: colors.moss, textTransform: 'uppercase' }]}>Ubicacion de reciclaje</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                {(['Lugar 1', 'Lugar 2'] as const).map(place => {
                  const active = location === place;
                  return (
                    <MotionPressable
                      key={place}
                      onPress={() => setLocation(place)}
                      style={[
                        {
                          flex: 1,
                          minHeight: 58,
                          borderRadius: radius.lg,
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexDirection: 'row',
                          gap: 8,
                          backgroundColor: active ? colors.leaf : colors.surface,
                          borderWidth: 1,
                          borderColor: active ? colors.leafDark : colors.line,
                        },
                        active ? shadow.lift : shadow.soft,
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Elegir ${place}`}
                    >
                      <MapPin size={16} color={active ? colors.cream : colors.muted} strokeWidth={2.4} />
                      <Text style={[type.body, { color: active ? colors.cream : colors.muted, fontWeight: '900' }]}>{place}</Text>
                    </MotionPressable>
                  );
                })}
              </View>
            </View>
          </AnimatedEntrance>
        </ScrollView>
      </KeyboardAvoidingView>

    </SafeAreaView>
  );
};
