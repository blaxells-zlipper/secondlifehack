import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, radius, shadow, type } from '../theme';
import { deleteItem, getRecentItems, getUserItems, RecycledItem } from '../services/firebaseService';
import { useAppStore } from '../store/useAppStore';

export const ProfileScreen = () => {
  const navigation = useNavigation();
  const { user, setUser } = useAppStore();
  const [activeTab, setActiveTab] = useState<'datos' | 'publicaciones'>('datos');
  const [items, setItems] = useState<RecycledItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);

  useEffect(() => {
    if (activeTab === 'publicaciones') fetchItems();
  }, [activeTab, isAdminMode]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const data = isAdminMode ? await getRecentItems(100) : user ? await getUserItems(user.uid) : [];
      setItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (itemId: string) => {
    try {
      await deleteItem(itemId);
      setItems(current => current.filter(item => item.id !== itemId));
    } catch {
      alert('No se pudo eliminar.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 18 }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ paddingVertical: 8, paddingRight: 12 }}>
          <Text style={[type.body, { color: colors.leafDark, fontWeight: '800' }]}>Volver</Text>
        </TouchableOpacity>
        <Text style={[type.section, { color: colors.text }]}>{isAdminMode ? 'Panel admin' : 'Perfil'}</Text>
        <TouchableOpacity onPress={() => setUser(null)} style={{ paddingVertical: 8, paddingLeft: 12 }}>
          <Text style={[type.body, { color: colors.danger, fontWeight: '800' }]}>Salir</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={activeTab === 'publicaciones' ? items : []}
        keyExtractor={item => item.id!}
        contentContainerStyle={{ padding: 18, paddingBottom: 120, gap: 16 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={{ gap: 16 }}>
            <View style={[{ backgroundColor: colors.surface, borderRadius: radius.xl, padding: 18, alignItems: 'center' }, shadow.card]}>
              <View style={[{ width: 86, height: 86, borderRadius: 43, backgroundColor: colors.leaf, alignItems: 'center', justifyContent: 'center' }, shadow.lift]}>
                <Text style={{ color: '#fff', fontSize: 34, fontWeight: '900' }}>{user?.displayName?.charAt(0).toUpperCase() || 'U'}</Text>
              </View>
              <Text style={[type.title, { color: colors.text, marginTop: 14 }]}>{user?.displayName || 'Usuario'}</Text>
              <Text style={[type.body, { color: colors.muted }]}>{user?.email || 'Sin correo'}</Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TabButton label="Datos" active={activeTab === 'datos' && !isAdminMode} onPress={() => { setActiveTab('datos'); setIsAdminMode(false); }} />
              <TabButton label="Publicaciones" active={activeTab === 'publicaciones' && !isAdminMode} onPress={() => { setActiveTab('publicaciones'); setIsAdminMode(false); }} />
              {user?.role === 'admin' && (
                <TabButton label="Admin" active={isAdminMode} onPress={() => { setActiveTab('publicaciones'); setIsAdminMode(true); }} />
              )}
            </View>

            {activeTab === 'datos' && !isAdminMode ? (
              <View style={[{ backgroundColor: colors.surface, borderRadius: radius.lg, padding: 16, gap: 12 }, shadow.card]}>
                <InfoRow label="Nombre" value={user?.displayName || 'Usuario'} />
                <InfoRow label="Email" value={user?.email || 'Sin correo'} />
                <InfoRow label="Rol" value={user?.role || 'user'} />
              </View>
            ) : loading ? (
              <ActivityIndicator color={colors.leaf} />
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <View style={[{ flexDirection: 'row', backgroundColor: colors.surface, borderRadius: radius.lg, padding: 10, gap: 12, alignItems: 'center' }, shadow.card]}>
            <Image source={{ uri: item.imageUrl }} style={{ width: 70, height: 70, borderRadius: radius.md, backgroundColor: colors.line }} />
            <View style={{ flex: 1 }}>
              <Text numberOfLines={1} style={[type.body, { color: colors.text, fontWeight: '900' }]}>{item.title}</Text>
              <Text style={[type.caption, { color: colors.leafDark, marginTop: 4 }]}>{item.location}</Text>
            </View>
            <TouchableOpacity onPress={() => handleDelete(item.id!)} style={{ borderWidth: 1, borderColor: '#fecaca', borderRadius: radius.sm, paddingHorizontal: 10, paddingVertical: 8 }}>
              <Text style={[type.caption, { color: colors.danger }]}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          activeTab === 'publicaciones' && !loading ? (
            <Text style={[type.body, { color: colors.muted, textAlign: 'center', marginTop: 20 }]}>No hay publicaciones todavia.</Text>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

const TabButton = ({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) => (
  <TouchableOpacity
    onPress={onPress}
    style={{
      flex: 1,
      paddingVertical: 12,
      borderRadius: radius.md,
      alignItems: 'center',
      backgroundColor: active ? colors.leaf : colors.surface,
      borderWidth: 1,
      borderColor: active ? colors.leaf : colors.line,
    }}
  >
    <Text style={[type.caption, { color: active ? '#fff' : colors.muted }]}>{label}</Text>
  </TouchableOpacity>
);

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 4 }}>
    <Text style={[type.body, { color: colors.muted }]}>{label}</Text>
    <Text numberOfLines={1} style={[type.body, { color: colors.text, fontWeight: '900', flex: 1, textAlign: 'right' }]}>{value}</Text>
  </View>
);
