
import { db } from '../config/firebase';
import {
  collection, addDoc, serverTimestamp,
  query, where, getDocs, orderBy, doc, getDoc
} from 'firebase/firestore';

const INCIDENTS = 'incidents';

export async function createIncident(incident) {
  const col = collection(db, INCIDENTS);
  const data = {
    ...incident,
    createdAt: serverTimestamp(),
  };
  const docRef = await addDoc(col, data);
  return { id: docRef.id, ...data };
}

export async function getIncidentById(id) {
  const snapshot = await getDoc(doc(db, INCIDENTS, id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}

export async function searchIncidents(filters = {}) {
  const col = collection(db, INCIDENTS);
  const clauses = [];
  
  
  console.log("Input filters:", filters);
  Object.keys(filters).forEach(key => {
    if (filters[key] !== undefined && filters[key] !== null && filters[key] !== '') {
      console.log(`Filter ${key}:`, filters[key], `(type: ${typeof filters[key]})`);
    }
  });
  
  
  if (filters.employeeId && filters.employeeId !== '') {
    clauses.push(where('employeeId', '==', filters.employeeId));
  }
  if (filters.emiratesId && filters.emiratesId !== '') {
    clauses.push(where('emiratesId', '==', filters.emiratesId));
  }
  if (filters.orgUnitCode && filters.orgUnitCode !== '') {
    clauses.push(where('orgUnitCode', '==', filters.orgUnitCode));
  }
  if (filters.sponsorCompanyCode && filters.sponsorCompanyCode !== '') {
    clauses.push(where('sponsorCompanyCode', '==', filters.sponsorCompanyCode));
  }

  let q;
  try {
    if (clauses.length > 0) {
      console.log("Building query with clauses:", clauses.length);
      q = query(col, ...clauses, orderBy('date', 'desc'));
    } else {
      console.log("No filters applied, getting all documents");
      q = query(col, orderBy('date', 'desc'));
    }

    console.log("Executing query...");
    const snap = await getDocs(q);
    console.log("Query executed successfully. Docs found:", snap.size);
    
    const results = [];
    snap.forEach((d) => {
      const data = d.data();
      console.log("Document data:", data); 
      results.push({ id: d.id, ...data });
    });
    
    console.log("Final results:", results.length);
    return results;
    
  } catch (error) {
    console.error("Query failed:", error);
    
    
    if (error.code === 'failed-precondition') {
      console.error("Composite index required. Check console for index creation link.");
    }
    
    
    try {
      console.log("Retrying without orderBy...");
      if (clauses.length > 0) {
        q = query(col, ...clauses);
      } else {
        q = col; 
      }
      
      const snap = await getDocs(q);
      console.log("Fallback query successful. Docs found:", snap.size);
      
      const results = [];
      snap.forEach((d) => results.push({ id: d.id, ...d.data() }));
      
      
      results.sort((a, b) => {
        if (!a.date || !b.date) return 0;
        return new Date(b.date) - new Date(a.date);
      });
      
      return results;
    } catch (fallbackError) {
      console.error("Fallback query also failed:", fallbackError);
      throw error; 
    }
  }
}


export async function debugIncidentFields() {
  const col = collection(db, INCIDENTS);
  const q = query(col, orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  
  if (snap.size > 0) {
    const firstDoc = snap.docs[0].data();
    console.log("Sample document fields:", Object.keys(firstDoc));
    console.log("Sample document:", firstDoc);
  } else {
    console.log("No documents found in collection");
  }
}