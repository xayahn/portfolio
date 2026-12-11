import { removeReport } from '../../sample';
import React, { useState, useEffect } from 'react';
import { 
  View, Text, Image, StyleSheet, ScrollView, 
  TouchableOpacity, Alert, ActivityIndicator, SafeAreaView 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getItem } from '../storage'; // Ensure this points to your storage.js

const API_URL = 'https://lostandfound-backend-mlj7.onrender.com/api'; 



const DetailScreen = ({ route, navigation }) => {
  const item = route.params?.item;

  if (!item) return <Text>This report is unavailable.</Text>;
  const loading = false;
  const handleDelete = () => { removeReport(item.id); navigation.goBack(); };
  // CHECK OWNERSHIP
  const isOwner = item.created_by === 1;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {item.image_data && <View style={styles.imageContainer}><Image source={{uri:item.image_data}} style={styles.image} resizeMode="contain"/></View>}

        <View style={styles.contentContainer}>
          <Text style={styles.title}>{item.name || item.title || "Item"}</Text>
          <Text style={styles.status}>{item.status}</Text>
          <Text style={styles.description}>{item.description}</Text>
          
          <View style={styles.divider}/>
          <Text style={{fontWeight:'bold'}}>Contact:</Text>
          <Text>{item.contact}</Text>
        </View>
      </ScrollView>

      {/* DELETE BUTTON */}
      {isOwner && (
        <View style={styles.footer}>
            <TouchableOpacity style={styles.deleteButton} onPress={handleDelete} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.deleteButtonText}>DELETE POST</Text>}
            </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F9FC' },
  scrollContent: { paddingBottom: 100 },
  imageContainer: { width: '100%', height: 300, backgroundColor: '#E1E4E8' },
  // FIX: Removed resizeMode from here
  image: { width: '100%', height: '100%' }, 
  contentContainer: { padding: 20, backgroundColor: 'white', marginTop: -20, borderRadius: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  status: { color: 'red', fontWeight: 'bold', marginBottom: 10 },
  description: { fontSize: 16, color: '#333' },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 15 },
  footer: { position: 'absolute', bottom: 0, width: '100%', padding: 20, backgroundColor: 'white' },
  deleteButton: { backgroundColor: 'red', padding: 15, borderRadius: 10, alignItems: 'center' },
  deleteButtonText: { color: 'white', fontWeight: 'bold' }
});



export default DetailScreen;