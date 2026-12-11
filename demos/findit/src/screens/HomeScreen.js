import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, Text, FlatList, TouchableOpacity, TextInput, RefreshControl, 
  SafeAreaView, StatusBar, ActivityIndicator, ScrollView, Alert, Platform 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { listReports } from '../../sample';

import { API_URL } from '../config/api';
import { styles } from '../styles/globalStyles';
import { COLORS } from '../styles/colors';
import { timeAgo } from '../utils/helpers';

export default function HomeScreen({ navigation, logout }) {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [username, setUsername] = useState('Student');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = [
    { id: 'ALL', name: 'All', icon: 'apps' },
    { id: 'ID', name: 'IDs', icon: 'card-account-details' },
    { id: 'ELEC', name: 'Tech', icon: 'cellphone' },
    { id: 'KEY', name: 'Keys', icon: 'key' },
    { id: 'BOOK', name: 'Books', icon: 'book-open-variant' },
    { id: 'CLOTH', name: 'Clothing', icon: 'tshirt-crew' },
    { id: 'OTHER', name: 'Other', icon: 'help-circle' },
  ];

  const fetchItems = useCallback(() => {
    setLoading(true);
    const rows=listReports();
    setItems(rows); filterData(rows, search, selectedCategory);
    setLoading(false); setRefreshing(false);
  }, []);

  useEffect(() => {
    fetchItems();
    return navigation.addListener('focus', fetchItems);
  }, [navigation, fetchItems]);

  const filterData = (data, searchText, category) => {
    let result = data;
    if (category !== 'ALL') {
      result = result.filter(item => item.category === category);
    }
    if (searchText) {
      result = result.filter(item => {
        const itemData = `${item.title} ${item.location} ${item.description}`.toUpperCase();
        return itemData.indexOf(searchText.toUpperCase()) > -1;
      });
    }
    setFilteredItems(result);
  };

  const handleSearch = (text) => {
    setSearch(text);
    filterData(items, text, selectedCategory);
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    filterData(items, search, catId);
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
        logout();
        return;
    }
    Alert.alert("Log Out", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log Out", style: "destructive", onPress: logout }
    ]);
  };

  const renderItem = ({ item }) => {
    let iconName = "help-circle-outline";
    if (item.category === 'ID') iconName = "card-account-details-outline";
    if (item.category === 'ELEC') iconName = "cellphone";
    if (item.category === 'KEY') iconName = "key-variant";
    if (item.category === 'BOOK') iconName = "book-open-variant";
    if (item.category === 'CLOTH') iconName = "tshirt-crew-outline";

    return (
      <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('Detail', { item })}
        activeOpacity={0.8}
      >
        <View style={styles.cardLeft}>
          <View style={[styles.iconBox, { backgroundColor: item.status === 'LOST' ? COLORS.lightRed : COLORS.lightGreen }]}>
            <MaterialCommunityIcons name={iconName} size={24} color={item.status === 'LOST' ? COLORS.accent : COLORS.green} />
          </View>
        </View>
        <View style={styles.cardContent}>
          <View style={styles.cardTopRow}>
            <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
            {item.status === 'LOST' ? 
              <View style={[styles.statusPill, {backgroundColor: COLORS.lightRed}]}><Text style={{color: COLORS.accent, fontSize: 10, fontWeight:'bold'}}>LOST</Text></View> 
              : 
              <View style={[styles.statusPill, {backgroundColor: COLORS.lightGreen}]}><Text style={{color: COLORS.green, fontSize: 10, fontWeight:'bold'}}>FOUND</Text></View>
            }
          </View>
          <Text style={styles.cardLoc}>📍 {item.location}</Text>
          <Text style={styles.timeText}>{timeAgo(item.created_at)}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      <View style={styles.modernHeader}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.usernameText}>{username}</Text>
        </View>
        
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={{marginRight: 10}} />
        <TextInput 
          style={styles.searchInput} 
          placeholder="Search items..." 
          value={search} 
          onChangeText={handleSearch} 
        />
      </View>

      <View style={{ height: 50, marginBottom: 10 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingHorizontal: 15}}>
          {categories.map((cat) => (
            <TouchableOpacity 
              key={cat.id} 
              style={[
                styles.filterChip, 
                selectedCategory === cat.id && styles.filterChipActive
              ]} 
              onPress={() => handleCategorySelect(cat.id)}
            >
              <MaterialCommunityIcons 
                name={cat.icon} 
                size={16} 
                color={selectedCategory === cat.id ? 'white' : '#666'} 
                style={{marginRight: 5}}
              />
              <Text style={[
                styles.filterText, 
                selectedCategory === cat.id && styles.filterTextActive
              ]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {loading && !refreshing ? (
        <ActivityIndicator size="large" color={COLORS.primary} style={{marginTop: 50}} />
      ) : (
        <FlatList 
          data={filteredItems} 
          renderItem={renderItem} 
          keyExtractor={item => item.id.toString()} 
          contentContainerStyle={{ padding: 15, paddingBottom: 100 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => {setRefreshing(true); fetchItems();}} colors={[COLORS.primary]} />}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="clipboard-text-off-outline" size={60} color="#ddd" />
              <Text style={styles.emptyText}>No items found.</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Add')}>
        <MaterialCommunityIcons name="plus" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}