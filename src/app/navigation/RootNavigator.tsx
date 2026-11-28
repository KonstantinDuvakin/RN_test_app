import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../../features/auth/screens/LoginScreen';
import { TasksScreen } from '../../features/tasks/screens/TasksScreen';
import { authMMKV } from '../../shared/storage/authStorage';
import { useMMKVString } from 'react-native-mmkv';
import { lazy, Suspense } from 'react';
import { ActivityIndicator, View } from 'react-native';

function withLazy(
  factory: () => Promise<{ default: React.ComponentType<any> }>,
) {
  const C = lazy(factory);
  return (props: any) => (
    <Suspense
      fallback={
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <ActivityIndicator />
        </View>
      }
    >
      <C {...props} />
    </Suspense>
  );
}

const FeedScreen = withLazy(() =>
  import('../../features/feed/screens/FeedScreen').then(m => ({
    default: m.FeedScreen,
  })),
);
const TaskDetailScreen = withLazy(() =>
  import('../../features/tasks/screens/TaskDetailScreen').then(m => ({
    default: m.TaskDetailScreen,
  })),
);

const Stack = createNativeStackNavigator();

export function RootNavigator() {
  const [accessToken] = useMMKVString('accessToken', authMMKV);
  const isLoggedIn = !!accessToken;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {isLoggedIn ? (
          <>
            <Stack.Screen name="Tasks" component={TasksScreen} />
            <Stack.Screen
              name="TaskDetail"
              component={TaskDetailScreen}
              options={{ title: 'Задача' }}
            />
            <Stack.Screen
              name="Feed"
              component={FeedScreen}
              options={{ title: 'Лента' }}
            />
          </>
        ) : (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
