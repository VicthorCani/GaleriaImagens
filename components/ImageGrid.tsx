import React from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import ImageItem from './ImageItem';
import { ImageItem as ImageItemType } from '../src/types/ImageTypes';

interface ImageGridProps {
  images: ImageItemType[];
  onImagePress: (image: ImageItemType) => void;
  onImageLongPress: (image: ImageItemType) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({
  images,
  onImagePress,
  onImageLongPress,
}) => {
  const numColumns = 2;
  const screenWidth = Dimensions.get('window').width;
  const imageSize = (screenWidth - 48) / numColumns;

  const renderItem = ({ item, index }: { item: ImageItemType; index: number }) => (
    <Animated.View
      style={{
        transform: [{
          scale: new Animated.Value(1)
        }]
      }}
    >
      <ImageItem
        image={item}
        size={imageSize}
        index={index}
        onPress={() => onImagePress(item)}
        onLongPress={() => onImageLongPress(item)}
      />
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
});

export default ImageGrid;