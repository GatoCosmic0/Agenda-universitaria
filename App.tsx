import React from 'react';
import { StyleSheet, View } from 'react-native';
import Actividades from './components/Actividades';

export default function App() {
  return (
     <View style={styles.container}>
      <Actividades/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
