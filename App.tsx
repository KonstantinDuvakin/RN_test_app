/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { ThemeProvider } from './src/shared/theme/ThemeContext.tsx';
import { ModalProvider } from './src/shared/modal/ModalProvider.tsx';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { persister, queryClient } from './src/shared/query/queryClient.ts';
import * as Sentry from '@sentry/react-native';

import './src/app/bootstrap.ts';

Sentry.init({
  dsn: 'https://ba3154ef988240ff2390674cc19cbe56@o4512510636130304.ingest.us.sentry.io/4512510657101824',
});

function App() {
  return (
    <ThemeProvider>
      <ModalProvider>
        <SafeAreaProvider>
          <PersistQueryClientProvider
            client={queryClient}
            persistOptions={{
              persister,
              maxAge: 1000 * 60 * 60 * 24, // кэш с диска старше 24ч не восстанавливаем
              buster: 'v1', // меняешь схему данных → бампаешь строку → старый persist выбрасывается
            }}
            onSuccess={() => queryClient.resumePausedMutations()}
          >
            <RootNavigator />
          </PersistQueryClientProvider>
        </SafeAreaProvider>
      </ModalProvider>
    </ThemeProvider>
  );
}

export default App;
