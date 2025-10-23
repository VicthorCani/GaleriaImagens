import React, { useRef } from 'react';
import {
  Modal,
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ImageItem } from '../src/types/ImageTypes';

interface ImageModalProps {
  visible: boolean;
  image: ImageItem | null;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({
  visible,
  image,
  onClose,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      slideAnim.setValue(50);
    }
  }, [visible]);

  if (!image) return null;

  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Animated.View 
          style={[
            styles.modalContent,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.gradientHeader}
          >
            <View style={styles.header}>
              <Text style={styles.imageTitle}>{image.title}</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={onClose}
              >
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </LinearGradient>

          <ScrollView style={styles.scrollContent}>
            <Image
              source={{ uri: image.uri }}
              style={[styles.fullImage, { width: screenWidth * 0.9 }]}
              resizeMode="contain"
            />
            
            <View style={styles.infoContainer}>
              <Text style={styles.description}>{image.description}</Text>
              
              <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                  <Ionicons name="image-outline" size={20} color="#667eea" />
                  <Text style={styles.detailText}>400x400 px</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="time-outline" size={20} color="#667eea" />
                  <Text style={styles.detailText}>Agora</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="location-outline" size={20} color="#667eea" />
                  <Text style={styles.detailText}>Galeria</Text>
                </View>
              </View>
            </View>
          </ScrollView>

          <LinearGradient
            colors={['#f8f9fa', '#e9ecef']}
            style={styles.footer}
          >
            <TouchableOpacity style={styles.actionButton}>
              <View style={styles.iconCircle}>
                <Ionicons name="heart-outline" size={18} color="#ff6b6b" />
              </View>
              <Text style={styles.actionText}>Favoritar</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <View style={styles.iconCircle}>
                <Ionicons name="share-social-outline" size={18} color="#667eea" />
              </View>
              <Text style={styles.actionText}>Compartilhar</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <View style={styles.iconCircle}>
                <Ionicons name="download-outline" size={18} color="#51cf66" />
              </View>
              <Text style={styles.actionText}>Download</Text>
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 25,
    overflow: 'hidden',
    maxWidth: '100%',
    maxHeight: '90%',
    width: '100%',
  },
  gradientHeader: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  closeButton: {
    padding: 4,
  },
  scrollContent: {
    maxHeight: '70%',
  },
  fullImage: {
    height: 300,
    alignSelf: 'center',
    marginVertical: 20,
  },
  infoContainer: {
    padding: 20,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  detailItem: {
    alignItems: 'center',
    padding: 10,
  },
  detailText: {
    marginTop: 5,
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    overflow: 'hidden',
  },
  actionButton: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  actionText: {
    marginTop: 8,
    fontSize: 12,
    color: '#495057',
    fontWeight: '600',
  },
});

export default ImageModal;