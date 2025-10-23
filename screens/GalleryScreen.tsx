import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import ImageGrid from '../components/ImageGrid';
import ImageModal from '../components/ImageModal';
import DeleteModal from '../components/DeleteModal';
import { ImageItem } from '../src/types/ImageTypes';

const GalleryScreen = () => {
  const [images, setImages] = useState<ImageItem[]>([
    {
      id: '1',
      uri: 'https://i.pinimg.com/736x/07/9d/04/079d047f42e334f38762a7dc77e4b578.jpg',
      title: 'BMW M4',
      description: 'Um bela obra de arte Alemã!'
    },
    {
      id: '2',
      uri: 'data:image/jpeg;base64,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',
      title: 'BMW 320i',
      description: 'A beleza da engenharia automotiva!'
    },
    {
      id: '3',
      uri: 'https://carrosbemmontados.com.br/wp-content/uploads/2023/09/Audi-RS-7-Sportback-2023-1.jpg.webp',
      title: 'Audi RS7',
      description: 'Apenas, CHEGUEI!'
    },
    {
      id: '4',
      uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgOYlcblS5pm29im961h_c54ODmbFJToyNGg&s',
      title: 'Honda Civic Si',
      description: 'Simplesmente o melhor VTEC e o mais doido!'
    },
    {
      id: '5',
      uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvFej0r9YFZq7qVxGf_7ewfix8iEEXW5AO-Q&s',
      title: 'Honda Civic',
      description: 'Respeita, o playboy chegou!'
    },
    {
      id: '6',
      uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHtaFsn2KDMXtSmuuPpM0NdjEvboBcRDWWLg&s',
      title: 'Lamborguini Aventador',
      description: 'Simplemente o Touro!'
    },
  ]);

  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
  const [imageToDelete, setImageToDelete] = useState<ImageItem | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);

  const handleImagePress = (image: ImageItem) => {
    setSelectedImage(image);
    setModalVisible(true);
  };

  const handleLongPress = (image: ImageItem) => {
    setImageToDelete(image);
    setDeleteModalVisible(true);
  };

  const deleteImage = (imageId: string) => {
    setImages(prevImages => prevImages.filter(image => image.id !== imageId));
    setDeleteModalVisible(false);
    setImageToDelete(null);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedImage(null);
  };

  const cancelDelete = () => {
    setDeleteModalVisible(false);
    setImageToDelete(null);
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={['transparent', 'rgba(255,255,255,0.1)']}
        style={styles.headerGradient}
      >
        <Text style={styles.title}>Cani Galeria</Text>
        <Text style={styles.subtitle}>
          Toque para ver detalhes • Pressione para opções
        </Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{images.length}</Text>
            <Text style={styles.statLabel}>Imagens</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>9</Text>
            <Text style={styles.statLabel}>Categorias</Text>
          </View>
        </View>
      </LinearGradient>
      
      <ImageGrid
        images={images}
        onImagePress={handleImagePress}
        onImageLongPress={handleLongPress}
      />

      <ImageModal
        visible={modalVisible}
        image={selectedImage}
        onClose={closeModal}
      />

      <DeleteModal
        visible={deleteModalVisible}
        image={imageToDelete}
        onConfirm={() => imageToDelete && deleteImage(imageToDelete.id)}
        onCancel={cancelDelete}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  headerGradient: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    padding: 12,
    paddingHorizontal: 20,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 10,
  },
});

export default GalleryScreen;