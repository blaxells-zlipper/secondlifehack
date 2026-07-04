import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View } from 'react-native';
import { Home, PackageSearch, Plus, UploadCloud } from 'lucide-react-native';
import { HomeScreen } from '../screens/HomeScreen';
import { AddObjectScreen } from '../screens/AddObjectScreen';
import { ObjectsScreen } from '../screens/ObjectsScreen';
import { colors, radius, shadow, type } from '../theme';
import { MotionPressable } from '../components/MotionPressable';
import { useAppStore } from '../store/useAppStore';

export type BottomTabParamList = {
  Inicio: undefined;
  Agregar: undefined;
  Objetos: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

type TabIconProps = {
  focused: boolean;
  label: string;
  icon: typeof Home;
  isPrimary?: boolean;
};

const TabIcon = ({ focused, label, icon: Icon, isPrimary }: TabIconProps) => {
  const activeColor = isPrimary ? colors.cream : colors.leafDark;
  const inactiveColor = colors.muted;

  return (
    <View
      style={[
        styles.tabPill,
        focused && styles.tabPillActive,
        isPrimary && styles.primaryPill,
        isPrimary && focused && styles.primaryPillActive,
      ]}
    >
      <Icon size={21} color={focused ? activeColor : inactiveColor} strokeWidth={2.55} />
      <Text
        numberOfLines={1}
        style={[
          type.caption,
          styles.tabLabel,
          { color: focused ? activeColor : inactiveColor },
          isPrimary && { color: colors.cream },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

export const BottomTabNavigator = () => {
  const { addObjectSubmit, isPublishingObject } = useAppStore();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabItem,
        tabBarButton: props => (
          <MotionPressable
            accessibilityRole="button"
            accessibilityState={props.accessibilityState}
            accessibilityLabel={props.accessibilityLabel}
            testID={props.testID}
            onPress={props.onPress as any}
            onLongPress={props.onLongPress as any}
            style={styles.tabButton}
            sparkSize={68}
          >
            {props.children}
          </MotionPressable>
        ),
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Inicio" icon={Home} />,
        }}
      />
      <Tab.Screen
        name="Agregar"
        component={AddObjectScreen}
        options={{
          tabBarButton: props => (
            <MotionPressable
              accessibilityRole="button"
              accessibilityState={props.accessibilityState}
              accessibilityLabel={props.accessibilityLabel}
              testID={props.testID}
              onPress={props.accessibilityState?.selected ? () => addObjectSubmit?.() : (props.onPress as any)}
              onLongPress={props.onLongPress as any}
              style={styles.tabButton}
              sparkSize={68}
            >
              {props.children}
            </MotionPressable>
          ),
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              label={focused ? (isPublishingObject ? 'Publicando' : 'Publicar') : 'Agregar'}
              icon={focused ? UploadCloud : Plus}
              isPrimary
            />
          ),
        }}
      />
      <Tab.Screen
        name="Objetos"
        component={ObjectsScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} label="Objetos" icon={PackageSearch} />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    right: 18,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    height: 76,
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 8,
    borderTopWidth: 0,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow.card,
  },
  tabItem: {
    height: 60,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  tabPill: {
    minWidth: 88,
    height: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabPillActive: {
    backgroundColor: colors.surfaceMint,
    borderWidth: 1,
    borderColor: '#bde8b7',
  },
  primaryPill: {
    backgroundColor: colors.leaf,
    borderWidth: 1,
    borderColor: colors.leafDark,
  },
  primaryPillActive: {
    backgroundColor: colors.soil,
    borderColor: colors.soil,
  },
  tabLabel: {
    fontSize: 11,
    lineHeight: 14,
  },
});
