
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
import { useEffect, useState, useMemo } from 'react';
import { useFirestore } from '../provider';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export function useCollection<T>(path: string, order?: string, field?: string, value?: string) {
  const db = useFirestore();
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const collectionQuery = useMemo(() => {
    if (!db) return null;

    const collectionRef = collection(db, path);
    const queryConstraints = [];
    if (field && value) {
      queryConstraints.push(where(field, '==', value));
    }
    if (order) {
      queryConstraints.push(orderBy(order));
    }
    return query(collectionRef, ...queryConstraints);
  }, [db, path, order, field, value]);


  useEffect(() => {
    if (!collectionQuery) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = onSnapshot(
      collectionQuery,
      (snapshot) => {
        const documents = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as T[];
        setData(documents);
        setLoading(false);
      },
      (err) => {
         const permissionError = new FirestorePermissionError({
            path: path,
            operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [collectionQuery, path]);

  return { data, loading, error };
}
