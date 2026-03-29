import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  StatusBar,
  SafeAreaView,
} from 'react-native';
// import { AdMobBanner, AdMobInterstitial } from 'expo-ads-admob';
import config from './config/app.json';
import content from './content/data.json';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const currentItem = content[currentIndex];

  const nextItem = () => {
    setCurrentIndex((prev) => (prev + 1) % content.length);
    
    // Mostrar anuncio cada 5 frases
    if ((currentIndex + 1) % 5 === 0) {
      // AdMobInterstitial.showAdAsync();
      console.log('🎯 Momento para mostrar anuncio intersticial');
    }
  };

  const prevItem = () => {
    setCurrentIndex((prev) => (prev - 1 + content.length) % content.length);
  };

  const shareItem = async () => {
    try {
      await Share.share({
        message: currentItem.text,
        title: config.name,
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const toggleFavorite = () => {
    const itemId = currentItem.id;
    if (favorites.includes(itemId)) {
      setFavorites(favorites.filter(id => id !== itemId));
    } else {
      setFavorites([...favorites, itemId]);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: config.primary }]}>
      <StatusBar backgroundColor={config.primary} barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{config.name}</Text>
        <Text style={styles.headerSubtitle}>{config.category}</Text>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.card}>
          <Text style={styles.quoteText}>{currentItem.text}</Text>
          
          <View style={styles.actions}>
            <TouchableOpacity 
              style={[styles.actionButton, { backgroundColor: config.primary }]}
              onPress={toggleFavorite}
            >
              <Text style={styles.actionButtonText}>
                {favorites.includes(currentItem.id) ? '❤️' : '🤍'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionButton, { backgroundColor: config.primary }]}
              onPress={shareItem}
            >
              <Text style={styles.actionButtonText}>📤</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Navigation */}
      <View style={styles.navigation}>
        <TouchableOpacity 
          style={[styles.navButton, { backgroundColor: config.primary }]}
          onPress={prevItem}
        >
          <Text style={styles.navButtonText}>← Anterior</Text>
        </TouchableOpacity>
        
        <View style={styles.counter}>
          <Text style={styles.counterText}>
            {currentIndex + 1} de {content.length}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.navButton, { backgroundColor: config.primary }]}
          onPress={nextItem}
        >
          <Text style={styles.navButtonText}>Siguiente →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 5,
  },
  content: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    minHeight: 200,
    justifyContent: 'center',
  },
  quoteText: {
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'center',
    color: '#333',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
  },
  actionButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 20,
  },
  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'white',
  },
  navButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  navButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  counter: {
    flex: 1,
    alignItems: 'center',
  },
  counterText: {
    fontSize: 14,
    color: '#666',
  },
});