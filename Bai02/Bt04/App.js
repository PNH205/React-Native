// Bài 02 - Bt04: MultiScreenApp, ứng dụng nhiều màn hình với Stack và Tab Navigation
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import DetailScreen from './screens/DetailScreen';
import HomeScreen from './screens/HomeScreen';
import ListScreen from './screens/ListScreen';
import ProfileScreen from './screens/ProfileScreen';
import { LIME, PAGE, SOFT, SURFACE } from './theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const theme = { ...DarkTheme, colors: { ...DarkTheme.colors, background: PAGE, card: SURFACE } };

const tabIcon = (name) => ({ focused, color, size }) => (
  <Ionicons name={focused ? name : `${name}-outline`} color={color} size={size} />
);

// Ba tab ở cuối màn hình
function Tabs() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: LIME,
        tabBarInactiveTintColor: SOFT,
        tabBarLabelStyle: { fontSize: 12.5, lineHeight: 18, fontWeight: '600' },
        // Cộng thêm phần an toàn ở đáy máy để nhãn không bị che
        tabBarStyle: { height: 66 + bottom, paddingTop: 6, paddingBottom: 8 + bottom, backgroundColor: SURFACE, borderTopWidth: 0 },
      }}
    >
      <Tab.Screen name="Trang chủ" component={HomeScreen} options={{ tabBarIcon: tabIcon('home') }} />
      <Tab.Screen name="Danh sách" component={ListScreen} options={{ tabBarIcon: tabIcon('list') }} />
      <Tab.Screen name="Cá nhân" component={ProfileScreen} options={{ tabBarIcon: tabIcon('person') }} />
    </Tab.Navigator>
  );
}

// Stack bọc ngoài Tab: màn hình chi tiết mở đè lên toàn bộ các tab
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer theme={theme}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Tabs" component={Tabs} options={{ title: 'MultiScreenApp' }} />
          <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
