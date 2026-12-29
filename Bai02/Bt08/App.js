// Bài 02 - Bt08: TravellingApp, kết hợp Stack, Drawer và Tab Navigation
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppStateProvider } from './data/AppState';
import DetailScreen from './screens/DetailScreen';
import { AboutScreen, ContactScreen, SettingsScreen } from './screens/DrawerScreens';
import FavoritesScreen from './screens/FavoritesScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import { FOAM, INK, PAGE, SOFT, TEAL } from './theme';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, primary: TEAL, background: PAGE } };

const tabIcon = (name) => ({ focused, color }) => <Ionicons name={focused ? name : `${name}-outline`} color={color} size={25} />;
const drawerIcon = (name) => ({ color }) => <Ionicons name={name} color={color} size={24} />;

// Ba màn hình chính
function Tabs() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: TEAL,
        tabBarInactiveTintColor: SOFT,
        tabBarLabelStyle: { fontSize: 12.5, lineHeight: 20, fontWeight: '700' },
        tabBarStyle: { height: 74 + bottom, paddingTop: 6, paddingBottom: 10 + bottom, backgroundColor: FOAM, borderTopWidth: 0 },
      }}
    >
      <Tab.Screen name="Trang chủ" component={HomeScreen} options={{ tabBarIcon: tabIcon('home') }} />
      <Tab.Screen name="Yêu thích" component={FavoritesScreen} options={{ tabBarIcon: tabIcon('heart') }} />
      <Tab.Screen name="Cá nhân" component={ProfileScreen} options={{ tabBarIcon: tabIcon('person') }} />
    </Tab.Navigator>
  );
}

// Menu trượt chứa các mục phụ
function Menu() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerPosition: 'right',
        drawerType: 'front',
        drawerActiveTintColor: '#FFFFFF',
        drawerActiveBackgroundColor: TEAL,
        drawerInactiveTintColor: INK,
        drawerLabelStyle: { fontSize: 17, fontWeight: '700' },
        drawerItemStyle: { borderRadius: 18, marginVertical: 3 },
        drawerStyle: { width: 290, backgroundColor: PAGE },
      }}
    >
      <Drawer.Screen name="Khám phá" component={Tabs} options={{ drawerIcon: drawerIcon('compass') }} />
      <Drawer.Screen name="Giới thiệu" component={AboutScreen} options={{ drawerIcon: drawerIcon('information-circle') }} />
      <Drawer.Screen name="Cài đặt" component={SettingsScreen} options={{ drawerIcon: drawerIcon('settings') }} />
      <Drawer.Screen name="Liên hệ" component={ContactScreen} options={{ drawerIcon: drawerIcon('chatbubble') }} />
    </Drawer.Navigator>
  );
}

// Stack ngoài cùng: trang chi tiết mở đè lên cả tab và menu
export default function App() {
  return (
    <AppStateProvider>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <NavigationContainer theme={theme}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Menu" component={Menu} options={{ title: 'TravellingApp' }} />
            <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết địa điểm' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </AppStateProvider>
  );
}
