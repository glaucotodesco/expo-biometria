import * as LocalAuthentication from 'expo-local-authentication';
import React, { useState } from 'react';
import { Alert, Button, Text, View } from 'react-native';

export default function BiometricAuthExample() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  async function handleBiometricAuth() {
    // Verifica se o dispositivo suporta biometria
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    if (!hasHardware) {
      Alert.alert('Erro', 'Dispositivo não suporta autenticação biométrica');
      return;
    }

    // Verifica se existe biometria cadastrada
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    if (!isEnrolled) {
      Alert.alert('Erro', 'Nenhuma biometria cadastrada no dispositivo');
      return;
    }

    // Tenta autenticar o usuário
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Autentique-se',
      fallbackLabel: 'Use a senha',
      cancelLabel: 'Cancelar',
    });

    if (result.success) {
      setIsAuthenticated(true);
      Alert.alert('Sucesso', 'Usuário autenticado com biometria!');
    } else {
      Alert.alert('Falha', 'Autenticação biométrica falhou ou foi cancelada');
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {isAuthenticated ? (
        <Text style={{ fontSize: 20, marginBottom: 20 }}>Bem-vindo!</Text>
      ) : (
        <>
          <Text style={{ fontSize: 18, marginBottom: 20 }}>Autenticação Biométrica</Text>
          <Button title="Autenticar" onPress={handleBiometricAuth} />
        </>
      )}
    </View>
  );
}
