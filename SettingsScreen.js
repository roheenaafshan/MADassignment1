import React from 'react';
import { View, Text, Switch, TouchableOpacity } from 'react-native';
import { globalStyles } from './globalStyles';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen({ setScreen, isDark, setIsDark }) {
  return (
    <View style={[globalStyles.container, { backgroundColor: isDark ? '#121212' : '#ffffff' }]}>
      
      
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 30 }}>
        <Text style={{ color: isDark ? '#fff' : '#000', fontSize: 20, marginRight: 15 }}>
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </Text>
        <Switch 
          value={isDark} 
          onValueChange={setIsDark} // Changes global background color
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={isDark ? "#007AFF" : "#f4f3f4"}
        />
      </View>

      <TouchableOpacity style={globalStyles.button} onPress={() => setScreen('home')}>
        <Ionicons name="home" size={24} color="white" />
        <Text style={globalStyles.buttonText}>Home</Text>
      </TouchableOpacity>
    </View>
  );
}