import { storage } from '../config/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

async function uriToBlob(uri) {
  const res = await fetch(uri);
  const blob = await res.blob();
  return blob;
}

export async function uploadImages(ticketNumber, imageUris) {
  const urls = [];
  for (let i = 0; i < imageUris.length; i++) {
    const uri = imageUris[i];
    const blob = await uriToBlob(uri);
    const imageRef = ref(storage, `incidents/${ticketNumber}/${i + 1}.jpg`);
    await uploadBytes(imageRef, blob);
    const url = await getDownloadURL(imageRef);
    urls.push(url);
  }
  return urls;
}
