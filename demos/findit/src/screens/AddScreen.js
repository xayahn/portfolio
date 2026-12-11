import { addReport } from '../../sample';
import React, { useState } from 'react';
import { 
  View, Text, TouchableOpacity, TextInput, ActivityIndicator, Alert, ScrollView, Image, StyleSheet 
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

// 1. IMPORT THE HELPER
import { getItem } from '../storage'; 

import { API_URL } from '../config/api';
import { styles } from '../styles/globalStyles';
import { COLORS } from '../styles/colors';

export default function AddScreen({ navigation }) {
  const [form, setForm] = useState({ 
    title: '', description: '', location: '', contact: '', status: 'LOST', category: 'OTHER', 
    image: null 
  });
  const [loading, setLoading] = useState(false);

  const categories = [
    { id: 'ID', name: 'ID / Card', icon: 'card-account-details-outline' },
    { id: 'ELEC', name: 'Electronics', icon: 'cellphone' },
    { id: 'KEY', name: 'Keys', icon: 'key-variant' },
    { id: 'BOOK', name: 'Book / Doc', icon: 'book-open-variant' },
    { id: 'CLOTH', name: 'Clothing', icon: 'tshirt-crew-outline' },
    { id: 'OTHER', name: 'Other', icon: 'help-circle-outline' },
  ];

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      alert("Permission to access camera roll is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      setForm({ ...form, image: result.assets[0] });
    }
  };

  const submit = async () => {
    // Basic validation
    if (!form.title || !form.location || !form.contact) {
      return Alert.alert("Missing Info", "Please fill in Title, Location, and Contact.");
    }

    setLoading(true);
    try {
      let imageDataBase64 = null;
      if (form.image) {
        const response = await fetch(form.image.uri);
        const blob = await response.blob();
        const reader = new FileReader();
        
        imageDataBase64 = await new Promise((resolve, reject) => {
          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
      }

      // Prepare JSON payload
      const payload = {
        title: form.title,
        description: form.description,
        location: form.location,
        contact: form.contact,
        status: form.status,
        category: form.category,
        image_data: imageDataBase64,
      };

      addReport(payload);
      navigation.goBack();
    } catch (error) {
      console.error("Upload Error:", error);
      Alert.alert("Error", "Network error or server unreachable.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.formContainer}>
      <Text style={styles.formHeader}>Report an Item</Text>
      
      {/* IMAGE PREVIEW */}
      <View style={{alignItems: 'center', marginBottom: 20}}>
        <TouchableOpacity onPress={pickImage} style={localStyles.imageBox}>
          {form.image ? (
            <Image source={{ uri: form.image.uri }} style={localStyles.previewImage} />
          ) : (
            <View style={{alignItems: 'center'}}>
              <MaterialCommunityIcons name="camera-plus" size={40} color={COLORS.primary} />
              <Text style={{color: COLORS.primary, marginTop: 5}}>Add Photo</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Type Selector */}
      <View style={styles.typeSelector}>
        <TouchableOpacity 
          style={[styles.typeBtn, form.status === 'LOST' && { backgroundColor: COLORS.accent }]} 
          onPress={() => setForm({...form, status: 'LOST'})}
        >
          <Text style={[styles.typeText, form.status === 'LOST' && { color: 'white' }]}>LOST</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.typeBtn, form.status === 'FOUND' && { backgroundColor: COLORS.green }]} 
          onPress={() => setForm({...form, status: 'FOUND'})}
        >
          <Text style={[styles.typeText, form.status === 'FOUND' && { color: 'white' }]}>FOUND</Text>
        </TouchableOpacity>
      </View>

      <TextInput style={styles.input} placeholder="Item Name" value={form.title} onChangeText={t => setForm({...form, title: t})} />
      <TextInput style={styles.input} placeholder="Location" value={form.location} onChangeText={t => setForm({...form, location: t})} />
      <TextInput style={styles.input} placeholder="Contact Info" value={form.contact} onChangeText={t => setForm({...form, contact: t})} />
      <TextInput style={[styles.input, {height: 80}]} multiline placeholder="Description" value={form.description} onChangeText={t => setForm({...form, description: t})} />
      
      <Text style={{marginBottom: 10, fontWeight: 'bold', color: '#666'}}>Category:</Text>
      <View style={{flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20}}>
        {categories.map(cat => (
          <TouchableOpacity 
            key={cat.id} 
            style={[styles.catChip, form.category === cat.id && { backgroundColor: COLORS.primary }]} 
            onPress={() => setForm({...form, category: cat.id})}
          >
            <MaterialCommunityIcons name={cat.icon} size={16} color={form.category === cat.id ? 'white' : '#666'} />
            <Text style={[styles.catText, form.category === cat.id && { color: 'white' }]}> {cat.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.submitBtn} onPress={submit} disabled={loading}>
        {loading ? <ActivityIndicator color="white" /> : <Text style={styles.submitBtnText}>SUBMIT REPORT</Text>}
      </TouchableOpacity>
      <View style={{height: 50}} />
    </ScrollView>
  );
}

const localStyles = StyleSheet.create({
  imageBox: {
    width: '100%', height: 200, backgroundColor: '#F5F7FA', borderRadius: 15,
    borderWidth: 2, borderColor: '#E1E8ED', borderStyle: 'dashed',
    justifyContent: 'center', alignItems: 'center'
  },
  previewImage: { width: '100%', height: '100%', borderRadius: 13 }
});