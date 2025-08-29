// services/cloudinary.js
const CLOUDINARY_CLOUD_NAME = 'dm5sx3ib7'; // Replace with your cloud name
const CLOUDINARY_UPLOAD_PRESET = 'incident-app'; // Replace with your upload preset
const CLOUDINARY_API_KEY = '916486112471274'; // Replace with your API key

/**
 * Upload a single image to Cloudinary
 * @param {string} imageUri - Local image URI
 * @param {string} folder - Folder name in Cloudinary (optional)
 * @param {string} publicId - Custom public ID (optional)
 * @returns {Promise<Object>} - Cloudinary response object
 */
export const uploadImageToCloudinary = async (imageUri, folder = 'incidents', publicId = null) => {
  try {
    console.log('Uploading image to Cloudinary:', imageUri);

    // Create form data
    const formData = new FormData();
    
    // Add the image file
    formData.append('file', {
      uri: imageUri,
      type: 'image/jpeg',
      name: `image_${Date.now()}.jpg`,
    });
    
    // Add upload parameters
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    formData.append('cloud_name', CLOUDINARY_CLOUD_NAME);
    
    if (folder) {
      formData.append('folder', folder);
    }
    
    if (publicId) {
      formData.append('public_id', publicId);
    }
    
    // Add additional parameters
    formData.append('resource_type', 'image');
    formData.append('quality', 'auto:good'); // Automatic quality optimization
    formData.append('fetch_format', 'auto'); // Automatic format optimization

    // Upload to Cloudinary
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`Upload failed: ${response.status} - ${errorData}`);
    }

    const result = await response.json();
    console.log('Cloudinary upload successful:', result.secure_url);
    
    return {
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
      createdAt: result.created_at
    };

  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw new Error(`Failed to upload image: ${error.message}`);
  }
};

/**
 * Upload multiple images to Cloudinary
 * @param {string} ticketNumber - Incident ticket number
 * @param {string[]} imageUris - Array of local image URIs
 * @returns {Promise<Object[]>} - Array of Cloudinary response objects
 */
export const uploadImages = async (ticketNumber, imageUris) => {
  try {
    if (!imageUris || imageUris.length === 0) {
      console.log('No images to upload');
      return [];
    }

    console.log(`Uploading ${imageUris.length} images for ticket: ${ticketNumber}`);

    const uploadPromises = imageUris.map((uri, index) => {
      const publicId = `${ticketNumber}_image_${index + 1}_${Date.now()}`;
      return uploadImageToCloudinary(uri, `incidents/${ticketNumber}`, publicId);
    });

    const results = await Promise.all(uploadPromises);
    console.log('All images uploaded successfully:', results.length);
    
    return results;

  } catch (error) {
    console.error('Error uploading multiple images:', error);
    throw error;
  }
};

/**
 * Delete an image from Cloudinary
 * @param {string} publicId - Public ID of the image to delete
 * @returns {Promise<Object>} - Deletion response
 */
export const deleteImageFromCloudinary = async (publicId) => {
  try {
    const formData = new FormData();
    formData.append('public_id', publicId);
    formData.append('api_key', CLOUDINARY_API_KEY);
    
    // For deletion, you'll need to generate a signature
    // This is typically done on your backend for security
    // For now, this is a placeholder - implement backend endpoint for deletion
    
    console.log('Image deletion not fully implemented - requires backend signature');
    throw new Error('Image deletion requires backend implementation for security');

  } catch (error) {
    console.error('Error deleting image:', error);
    throw error;
  }
};

/**
 * Generate optimized image URL with transformations
 * @param {string} publicId - Public ID of the image
 * @param {Object} transformations - Cloudinary transformations
 * @returns {string} - Optimized image URL
 */
export const getOptimizedImageUrl = (publicId, transformations = {}) => {
  const {
    width = 'auto',
    height = 'auto',
    crop = 'fill',
    quality = 'auto:good',
    format = 'auto'
  } = transformations;

  const transformString = `w_${width},h_${height},c_${crop},q_${quality},f_${format}`;
  
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformString}/${publicId}`;
};

/**
 * Get thumbnail URL for an image
 * @param {string} url - Original Cloudinary URL
 * @param {number} size - Thumbnail size (default: 150)
 * @returns {string} - Thumbnail URL
 */
export const getThumbnailUrl = (url, size = 150) => {
  if (!url || !url.includes('cloudinary.com')) {
    return url; // Return original if not a Cloudinary URL
  }
  
  // Insert transformation parameters into the URL
  const transformation = `w_${size},h_${size},c_fill,q_auto:good,f_auto`;
  return url.replace('/upload/', `/upload/${transformation}/`);
};

// Configuration validation
export const validateCloudinaryConfig = () => {
  const missingConfig = [];
  
  if (!CLOUDINARY_CLOUD_NAME || CLOUDINARY_CLOUD_NAME === 'your_cloud_name') {
    missingConfig.push('CLOUDINARY_CLOUD_NAME');
  }
  
  if (!CLOUDINARY_UPLOAD_PRESET || CLOUDINARY_UPLOAD_PRESET === 'your_upload_preset') {
    missingConfig.push('CLOUDINARY_UPLOAD_PRESET');
  }
  
  if (missingConfig.length > 0) {
    throw new Error(`Missing Cloudinary configuration: ${missingConfig.join(', ')}`);
  }
  
  return true;
};