import React from 'react';
import { Text, TouchableOpacity, ImageBackground } from 'react-native';
import { globalStyles } from './globalStyles';

export default function HomeScreen({ setScreen }) {
  return (
    <ImageBackground 
     source={{ uri: 'https://images.unsplash.com/photo-1508780709619-79562169bc64' }}
      style={globalStyles.container}
    >
      <Text style={[globalStyles.title, { color: 'white' }]}>Student App</Text>
      
      <TouchableOpacity style={globalStyles.button} onPress={() => setScreen('profile')}>
        <Text style={globalStyles.buttonText}>Go to Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={globalStyles.button} onPress={() => setScreen('settings')}>
        <Text style={globalStyles.buttonText}>Go to Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={globalStyles.button} onPress={() => setScreen('contact')}>
        <Text style={globalStyles.buttonText}>Go to Contact</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
}