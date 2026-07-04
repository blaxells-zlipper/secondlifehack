import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boxes, Leaf, MapPin, PackageSearch, Search } from 'lucide-react-native';
import { colors, radius, shadow, type } from '../theme';
import { getItemsByLocation, RecycledItem } from '../services/firebaseService';
import { MotionPressable } from '../components/MotionPressable';
import { ObjectSkeletonGrid } from '../components/ObjectSkeleton';
import { AnimatedEntrance } from '../components/AnimatedEntrance';

type LocationFilter = 'Todos' | 'Lugar 1' | 'Lugar 2';

const FILTERS: Array<{ label: LocationFilter; icon: typeof Search }> = [
  { label: 'Todos', icon: Search },
  { label: 'Lugar 1', icon: MapPin },
  { label: 'Lugar 2', icon: MapPin },
];

export const ObjectsScreen = () => {
  const [items, setItems] = useState<RecycledItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<LocationFilter>('Todos');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setItems([]);
    getItemsByLocation(filter === 'Todos' ? undefined : filter)
      .then(data => {
        if (active) setItems(data);
      })
      .catch(error => console.error(error))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filter]);

  const renderItem = ({ item, index }: { item: RecycledItem; index: number }) => (
    <AnimatedEntrance delay={index * 42} distance={10} style={{ width: '48%', marginBottom: 14 }}>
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
        <Image source={{ uri: item.imageUrl }} style={{ width: '100%', height: 138, backgroundColor: colors.surfaceSoft }} />
        <View style={{ padding: 12, gap: 9 }}>
          <Text numberOfLines={2} style={[type.subtitle, { color: colors.text, fontSize: 15, lineHeight: 20 }]}>
            {item.title}
          </Text>
          <View
            style={{
              alignSelf: 'flex-start',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
              backgroundColor: colors.surfaceMint,
              borderRadius: 999,
              paddingHorizontal: 10,
              paddingVertical: 5,
            }}
          >
            <MapPin size={12} color={colors.leafDark} strokeWidth={2.5} />
            <Text style={[type.caption, { color: colors.leafDark }]}>{item.location}</Text>
          </View>
        </View>
      </View>
    </AnimatedEntrance>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={loading ? [] : items}
        keyExtractor={item => item.id!}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ padding: 18, paddingBottom: 122, gap: 16 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={{ gap: 16 }}>
            <AnimatedEntrance>
              <View
                style={[
                  {
                    backgroundColor: colors.soil,
                    borderRadius: radius.xl,
                    padding: 18,
                    borderWidth: 1,
                    borderColor: '#41503f',
                    overflow: 'hidden',
                  },
                  shadow.card,
                ]}
              >
                <View
                  style={{
                    position: 'absolute',
                    right: -18,
                    top: -22,
                    width: 124,
                    height: 124,
                    borderRadius: 62,
                    backgroundColor: 'rgba(143,227,164,0.14)',
                  }}
                />
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: colors.surfaceMint,
                    }}
                  >
                    <PackageSearch size={21} color={colors.leafDark} strokeWidth={2.4} />
                  </View>
                  <Text style={[type.caption, { color: colors.surfaceMint, textTransform: 'uppercase' }]}>Mercado circular</Text>
                </View>
                <Text style={[type.title, { color: colors.cream, marginTop: 14 }]}>Objetos disponibles</Text>
                <Text style={[type.body, { color: '#d7ead1', marginTop: 4 }]}>Filtra por punto de reciclaje y encuentra algo util sin perder tiempo.</Text>
              </View>
            </AnimatedEntrance>

            <AnimatedEntrance delay={80}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {FILTERS.map(({ label, icon: Icon }) => {
                  const active = filter === label;
                  return (
                    <MotionPressable
                      key={label}
                      onPress={() => setFilter(label)}
                      accessibilityRole="button"
                      accessibilityLabel={`Filtrar por ${label}`}
                      style={[
                        {
                          flex: 1,
                          minHeight: 46,
                          borderRadius: radius.md,
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexDirection: 'row',
                          gap: 6,
                          backgroundColor: active ? colors.leaf : colors.surface,
                          borderWidth: 1,
                          borderColor: active ? colors.leaf : colors.line,
                        },
                        active ? shadow.lift : shadow.soft,
                      ]}
                    >
                      <Icon size={15} color={active ? colors.cream : colors.muted} strokeWidth={2.5} />
                      <Text style={[type.caption, { color: active ? colors.cream : colors.muted }]}>{label}</Text>
                    </MotionPressable>
                  );
                })}
              </View>
            </AnimatedEntrance>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <Boxes size={18} color={colors.clay} strokeWidth={2.4} />
                <Text style={[type.section, { color: colors.text }]}>Catalogo</Text>
              </View>
              {loading && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <ActivityIndicator color={colors.leaf} size="small" />
                  <Text style={[type.caption, { color: colors.moss }]}>Cargando objetos</Text>
                </View>
              )}
            </View>
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <ObjectSkeletonGrid count={6} imageHeight={138} />
          ) : (
            <AnimatedEntrance style={{ paddingVertical: 46, alignItems: 'center', gap: 10 }}>
              <View
                style={{
                  width: 74,
                  height: 74,
                  borderRadius: 37,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: colors.surfaceMint,
                  borderWidth: 1,
                  borderColor: colors.line,
                }}
              >
                <Leaf size={34} color={colors.leafDark} strokeWidth={2.4} />
              </View>
              <Text style={[type.section, { color: colors.text }]}>Nada por aqui aun</Text>
              <Text style={[type.body, { color: colors.muted, textAlign: 'center' }]}>Prueba otro filtro o agrega el primer objeto.</Text>
            </AnimatedEntrance>
          )
        }
      />
    </SafeAreaView>
  );
};
