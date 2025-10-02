
'use client';

import {
  onSnapshot,
  query,
  collection,
  where,
  type Query,
  type DocumentData,
  orderBy,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useFirestore } from '../provider';

export function useCollection<T>(path: string, order?: string, field?: string, value?: string) {
  const db = useFirestore();
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }

    let q: Query<DocumentData>;
    const collectionRef = collection(db, path);
    
    const queryConstraints = [];
    if (field && value) {
      queryConstraints.push(where(field, '==', value));
    }
    if (order) {
      queryConstraints.push(orderBy(order));
    }

    q = query(collectionRef, ...queryConstraints);
    
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const documents = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as T[];
        setData(documents);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
        console.error(`Error fetching collection ${path}:`, err);
      }
    );

    return () => unsubscribe();
  }, [db, path, field, value, order]);

  return { data, loading, error };
}
