// Bài 02 - Bt10: ShoppingApp, giỏ hàng mini với Redux
// Sinh viên: Phạm Ngọc Hiếu - MSSV: CDCNTT18B12 - Lớp: CDCNTT18B
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import DetailScreen from './screens/DetailScreen';
import ProductListScreen from './screens/ProductListScreen';
import store from './store';
import { PAGE } from './theme';

const Stack = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: PAGE } };

// Provider bọc ngoài điều hướng nên mọi màn hình dùng chung một giỏ hàng
export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style="auto" />
        <NavigationContainer theme={theme}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: 'ShoppingApp' }} />
            <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết sản phẩm' }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Giỏ hàng' }} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Thanh toán' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}
