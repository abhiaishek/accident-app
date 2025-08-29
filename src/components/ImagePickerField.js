
import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function ImagePickerField({ label, imageUris, setImageUris, limit = 5, error }) {
  
  const pick = async () => {
    try {
      
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          'Permission Required',
          'Please grant permission to access your photo library to upload images.',
          [{ text: 'OK' }]
        );
        return;
      }

      
      if (imageUris.length >= limit) {
        Alert.alert('Limit Reached', `You can only upload up to ${limit} images.`);
        return;
      }

      
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true, 
        aspect: [4, 3], 
        quality: 0.8,
        allowsMultipleSelection: false, 
      });

      console.log('ImagePicker result:', result);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        console.log('Selected asset:', asset);
        
        
        const newImageUris = [...imageUris, asset.uri];
        setImageUris(newImageUris);
        console.log('Updated imageUris:', newImageUris);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const remove = (idx) => {
    try {
      const updatedUris = imageUris.filter((_, index) => index !== idx);
      setImageUris(updatedUris);
      console.log('Removed image at index:', idx);
      console.log('Updated imageUris:', updatedUris);
    } catch (error) {
      console.error('Error removing image:', error);
    }
  };

  
  const takePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          'Permission Required',
          'Please grant permission to access your camera.',
          [{ text: 'OK' }]
        );
        return;
      }

      if (imageUris.length >= limit) {
        Alert.alert('Limit Reached', `You can only upload up to ${limit} images.`);
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setImageUris([...imageUris, asset.uri]);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  const showImageOptions = () => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        { text: 'Camera', onPress: takePhoto },
        { text: 'Photo Library', onPress: pick },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label} ({imageUris.length}/{limit})
      </Text>
      
      
      {imageUris.length > 0 && (
        <View style={styles.row}>
          {imageUris.map((uri, idx) => (
            <View key={`${uri}-${idx}`} style={styles.thumbWrap}>
              <Image 
                source={{ uri }} 
                style={styles.thumb}
                onError={(e) => {
                  console.error('Image load error:', e.nativeEvent.error);
                }}
              />
              <Pressable 
                onPress={() => remove(idx)} 
                style={styles.remove}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={styles.removeText}>×</Text>
              </Pressable>
            </View>
          ))}
        </View>
      )}

      
      {imageUris.length < limit && (
        <View style={styles.buttonContainer}>
          <Pressable onPress={showImageOptions} style={styles.addBtn}>
            <Text style={styles.buttonText}>Add Image</Text>
          </Pressable>
        </View>
      )}

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  label: { fontWeight: '600', marginBottom: 6, fontSize: 14 },
  row: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8,
    marginBottom: 8
  },
  thumbWrap: { 
    position: 'relative', 
    marginRight: 4, 
    marginBottom: 4 
  },
  thumb: { 
    width: 80, 
    height: 80, 
    borderRadius: 8,
    backgroundColor: '#f3f4f6' 
  },
  remove: { 
    position: 'absolute', 
    top: -8, 
    right: -8, 
    backgroundColor: '#ef4444', 
    borderRadius: 12, 
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2
  },
  removeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  buttonContainer: {
    marginTop: 6
  },
  addBtn: { 
    backgroundColor: '#2563eb', 
    padding: 12, 
    borderRadius: 8, 
    alignSelf: 'flex-start',
    minWidth: 100,
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontWeight: '600'
  },
  error: { 
    color: '#ef4444', 
    marginTop: 4,
    fontSize: 12
  },
  
  buttonRow: {
    flexDirection: 'row',
    gap: 8
  },
  libraryBtn: {
    backgroundColor: '#2563eb'
  },
  cameraBtn: {
    backgroundColor: '#16a34a'
  }
});