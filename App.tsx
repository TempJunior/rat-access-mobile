import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CameraFoto } from './src/CameraFoto';
import { useState } from 'react';
import { estilos } from './src/estilos';
import { TelaCadastro } from './src/TelaCadastro';
import { Button } from 'react-native';
import { TelaEntrar } from './src/TelaEntrar';

export default function App() {
  const [tela, setTela] = useState<'entrar' | 'cadastro'>('entrar');

  return (
    <ScrollView contentContainerStyle={estilos.tela} keyboardShouldPersistTaps="handled">
      <View style={estilos.menu}>
        <Button color="#2563eb" title="Entrar" onPress={() => setTela('entrar')} />
        <Button color="#2563eb" title="Cadastrar" onPress={() => setTela('cadastro')} />
      </View>
      {tela === 'entrar' ? <TelaEntrar /> : <TelaCadastro />}
      <StatusBar style="auto" />
    </ScrollView>
  );
}
