// app/_services/firebase.ts
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAFMOs5kDZiycAMutWPwFd_8PRpLwyT9EE",
  authDomain: "lotify-bc16d.firebaseapp.com",
  projectId: "lotify-bc16d",
  storageBucket: "lotify-bc16d.appspot.com",
  messagingSenderId: "631978232114",
  appId: "1:631978232114:ios:740bb152f11b486a3b6f2b"
};

// Uygulama zaten varsa yeniden oluşturma
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);