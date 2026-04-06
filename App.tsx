import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Quizscreen from './src/app/Quizscreen';
import Quizprovider from './src/providers/Quizprovider';

export default function App() {
  return (
    <>
    <Quizprovider>
      <Quizscreen/>
    </Quizprovider>
      
      <StatusBar style="auto" />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
