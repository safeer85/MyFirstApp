import { Button, Text, View } from 'react-native';
import { useGreeting } from '../hooks/useGreeting';
import { styles } from './GreetingScreen.styles';

export function GreetingScreen() {
  const { name, greet } = useGreeting();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What is your name?</Text>
      <Text>{name}</Text>
      <Button title="Press me" onPress={greet} />
    </View>
  );
}
