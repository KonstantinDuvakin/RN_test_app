import { Text, View } from 'react-native';

export function ExpensiveTree() {
  console.log('🌳 ExpensiveTree render');
  // искусственная тяжесть, чтобы ре-рендер был заметен
  let x = 0;
  for (let i = 0; i < 30_000_000; i++) x += i;
  return (
    <View style={{ padding: 16 }}>
      <Text>Тяжёлое поддерево ({x % 7})</Text>
    </View>
  );
}
