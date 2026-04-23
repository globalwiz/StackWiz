import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth'
import { getFirestore, doc, getDoc, setDoc, collection, getDocs, query, deleteDoc } from 'firebase/firestore'
import type { User, SavedStack } from '../types'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider()

export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider)
  const user = result.user

  const userRef = doc(db, 'users', user.uid)
  const userSnap = await getDoc(userRef)

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      createdAt: new Date().toISOString(),
    } as User)
  }
  return user
}

export const logout = () => signOut(auth)

export const saveStack = async (userId: string, stackId: string) => {
  const savedStackRef = doc(db, 'users', userId, 'savedStacks', stackId)
  await setDoc(savedStackRef, {
    stackId,
    savedAt: new Date().toISOString(),
  })
}

export const loadUserStacks = async (userId: string): Promise<SavedStack[]> => {
  const q = query(collection(db, 'users', userId, 'savedStacks'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({
    id: doc.id,
    userId,
    ...doc.data(),
  } as SavedStack))
}

export const deleteStack = async (userId: string, stackId: string) => {
  const stackRef = doc(db, 'users', userId, 'savedStacks', stackId)
  await deleteDoc(stackRef)
}

export const seedOutcomesAndTools = async () => {
  const { outcomes, tools, stacks } = await import('./seedData')

  for (const outcome of outcomes) {
    await setDoc(doc(db, 'outcomes', outcome.id), outcome)
  }

  for (const tool of tools) {
    await setDoc(doc(db, 'tools', tool.id), tool)
  }

  for (const stack of stacks) {
    await setDoc(doc(db, 'stacks', stack.id), stack)
  }
}
