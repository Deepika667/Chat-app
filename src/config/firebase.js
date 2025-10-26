
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
import { doc, getFirestore, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";



const firebaseConfig = {
  apiKey: "AIzaSyCdP8ClfirtC6LN2xL09U1nXQ6sq3uZLQk",
  authDomain: "chat-app-gs-dcb0d.firebaseapp.com",
  projectId: "chat-app-gs-dcb0d",
  storageBucket: "chat-app-gs-dcb0d.firebasestorage.app",
  messagingSenderId: "116351750391",
  appId: "1:116351750391:web:25c6dc5c104f1a5f8c83f2",
  measurementId: "G-PEJWR7L0YD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

const signup = async(username,email,password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth,email,password);
        const user = res.user;
        await setDoc(doc(db,"users", user.uid),{
            id:user.uid,
            username:username.toLowerCase(),
            email,
            name:"",
            avatar:"",
            bio:"Hey, There i am using chat-app",
            lastseen:Date.now()


        })
        await setDoc(doc(db,"chats", user.uid),{
            chatData:[]
        })
    } catch (error) {
        console.error(error)
        toast.error(error.code)
    }
}

export {signup}