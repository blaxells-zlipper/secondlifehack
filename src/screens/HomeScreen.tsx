import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Clock3, Leaf, MapPin, Recycle, Sparkles, UserRound } from 'lucide-react-native';
import { colors, radius, shadow, type } from '../theme';
import { getCachedRecentItems, getRecentItems, RecycledItem } from '../services/firebaseService';
import { useAppStore } from '../store/useAppStore';
import { MotionPressable } from '../components/MotionPressable';
import { ObjectSkeletonGrid } from '../components/ObjectSkeleton';
import { AnimatedEntrance } from '../components/AnimatedEntrance';

const TIPS = [
  'Una botella reciclada puede iluminar un foco por 4 horas.',
  'Separar antes de botar hace que el reciclaje sea mucho mas efectivo.',
  'Reusar una prenda evita agua, energia y transporte innecesario.',
  'El aluminio reciclado ahorra hasta 95% de energia.',
  'Un objeto compartido puede tener una segunda vida en el campus.',
];

export const HomeScreen = () => {
  const navigation = useNavigation();
  const { user } = useAppStore();
  const [items, setItems] = useState<RecycledItem[]>(getCachedRecentItems());
  const [loading, setLoading] = useState(items.length === 0);
  const [tipIndex, setTipIndex] = useState(0);
  const hasLoadedOnce = useRef(items.length > 0);

  useFocusEffect(
    React.useCallback(() => {
      let active = true;
      setLoading(true);
      getRecentItems(6)
        .then(data => {
          if (active) {
            setItems(data);
            hasLoadedOnce.current = true;
          }
        })
        .catch(error => console.error('Error fetching items', error))
        .finally(() => {
          if (active) setLoading(false);
        });
      return () => {
        active = false;
      };
    }, [])
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % TIPS.length);
    }, 5200);
    return () => clearInterval(interval);
  }, []);

  const renderItem = ({ item, index }: { item: RecycledItem; index: number }) => (
    <AnimatedEntrance delay={index * 45} distance={10} style={{ width: '48%', marginBottom: 14 }}>
      <View
        style={[
          {
            backgroundColor: colors.surface,
            borderRadius: radius.lg,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: colors.line,
          },
          shadow.soft,
        ]}
      >
        <Image source={{ uri: item.imageUrl }} style={{ width: '100%', height: 124, backgroundColor: colors.surfaceSoft }} />
        <View style={{ padding: 12, gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <MapPin size={13} color={colors.leafDark} strokeWidth={2.5} />
            <Text numberOfLines={1} style={[type.caption, { color: colors.leafDark }]}>
              {item.location}
            </Text>
          </View>
          <Text numberOfLines={2} style={[type.subtitle, { color: colors.text, fontSize: 15, lineHeight: 20 }]}>
            {item.title}
          </Text>
        </View>
      </View>
    </AnimatedEntrance>
  );

  const showSkeleton = loading && items.length === 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={showSkeleton ? [] : items}
        keyExtractor={item => item.id!}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ padding: 18, paddingBottom: 122, gap: 16 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={{ gap: 18 }}>
            <AnimatedEntrance>
              <View
                style={[
                  {
                    backgroundColor: colors.surface,
                    borderRadius: radius.xl,
                    padding: 18,
                    borderWidth: 1,
                    borderColor: colors.line,
                  },
                  shadow.card,
                ]}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14 }}>
                  <View style={{ flex: 1, gap: 10 }}>
                    <View
                      style={{
                        alignSelf: 'flex-start',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 6,
                        backgroundColor: colors.surfaceMint,
                        borderRadius: 999,
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                      }}
                    >
                      <Recycle size={14} color={colors.leafDark} strokeWidth={2.6} />
                      <Text style={[type.caption, { color: colors.leafDark, textTransform: 'uppercase' }]}>Comunidad circular</Text>
                    </View>
                    <View>
                      <Text style={[type.title, { color: colors.text }]}>Hola, {user?.displayName?.split(' ')[0] || 'Nadie'}</Text>
                      <Text style={[type.accent, { color: colors.clay, marginTop: 2 }]}>Dale otra vida a lo que aun sirve.</Text>
                    </View>
                    <Text style={[type.body, { color: colors.muted }]}>Encuentra objetos utiles, comparte los tuyos y mira que acaba de llegar al campus.</Text>
                  </View>
                  <MotionPressable
                    onPress={() => (navigation as any).navigate('Profile')}
                    accessibilityRole="button"
                    accessibilityLabel="Abrir perfil"
                    style={[
                      {
                        width: 58,
                        height: 58,
                        borderRadius: 29,
                        backgroundColor: colors.soil,
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                      shadow.lift,
                    ]}
                  >
                    {user?.displayName ? (
                      <Text style={{ color: colors.cream, fontSize: 23, fontWeight: '900' }}>
                        {user.displayName.charAt(0).toUpperCase()}
                      </Text>
                    ) : (
                      <UserRound size={25} color={colors.cream} strokeWidth={2.6} />
                    )}
                  </MotionPressable>
                </View>
              </View>
            </AnimatedEntrance>

            <AnimatedEntrance delay={80}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                    <Clock3 size={18} color={colors.clay} strokeWidth={2.4} />
                    <Text style={[type.section, { color: colors.text }]}>Ultimos objetos agregados</Text>
                  </View>
                  <Text style={[type.body, { color: colors.muted, marginTop: 2 }]}>Lo mas nuevo aparece aqui apenas termina de cargar.</Text>
                </View>
                {loading && (
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 6,
                      backgroundColor: colors.cream,
                      borderRadius: 999,
                      paddingHorizontal: 10,
                      paddingVertical: 7,
                      borderWidth: 1,
                      borderColor: colors.line,
                    }}
                  >
                    <ActivityIndicator color={colors.leaf} size="small" />
                    <Text style={[type.caption, { color: colors.moss }]}>Cargando</Text>
                  </View>
                )}
              </View>
            </AnimatedEntrance>
          </View>
        }
        ListEmptyComponent={
          showSkeleton ? (
            <ObjectSkeletonGrid count={4} imageHeight={124} />
          ) : (
            <AnimatedEntrance style={{ paddingVertical: 38, alignItems: 'center', gap: 10 }}>
              <View
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: colors.surfaceMint,
                  borderWidth: 1,
                  borderColor: colors.line,
                }}
              >
                <Leaf size={34} color={colors.leafDark} strokeWidth={2.4} />
              </View>
              <Text style={[type.section, { color: colors.text }]}>Todavia no hay objetos</Text>
              <Text style={[type.body, { color: colors.muted, textAlign: 'center' }]}>
                Publica el primero y aparecera aqui en segundos.
              </Text>
            </AnimatedEntrance>
          )
        }
        ListFooterComponent={
          <AnimatedEntrance delay={120} style={{ paddingTop: items.length ? 4 : 0 }}>
            <View
              style={[
                {
                  backgroundColor: colors.surfaceMint,
                  padding: 16,
                  borderRadius: radius.lg,
                  borderWidth: 1,
                  borderColor: '#c7e9be',
                  gap: 8,
                },
                shadow.soft,
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <Sparkles size={16} color={colors.leafDark} strokeWidth={2.4} />
                <Text style={[type.caption, { color: colors.leafDark, textTransform: 'uppercase' }]}>Sabias que?</Text>
              </View>
              <Text style={[type.body, { color: colors.moss }]}>{TIPS[tipIndex]}</Text>
            </View>
          </AnimatedEntrance>
        }
      />
    </SafeAreaView>
  );
};
