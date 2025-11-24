import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { app } from '../Firebase/firebase.init';
import { AuthContext } from './AuthContext';

const auth = getAuth(app);

const googleProvider= new GoogleAuthProvider()

const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null)
    const [loading,setLoading]=useState(true)
    // console.log(user);
    
    const createUser=(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    
    const googleLogin=()=>{
        return signInWithPopup(auth,googleProvider)
    }


    const updateUser=(updateData)=>{
        return updateProfile(auth.currentUser,updateData)
    }

    const signInUser=(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }

    const signoutUser=()=>{
        setLoading(true)
        return signOut(auth)
    }

    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
            // console.log(currentUser);
            
            const loggedUser={email:currentUser.email}
            if(currentUser){
                fetch('http://localhost:3000/getToken',{
                    method:'POST',
                    headers:{'content-type':'application/json'},
                    body: JSON.stringify(loggedUser)
                })
                .then(res=>res.json())
                .then(data=>{
                    // console.log('after getting token',data);
                    localStorage.setItem('token',data.token)
                })
            }else{
                localStorage.removeItem('token')
            }
            setLoading(false)
        })
        return ()=>{
            unsubscribe()
        }
    },[])

    const authInfo={
        createUser,
        googleLogin,
        updateUser,
        signInUser,
        signoutUser,
        user,
        setUser,
        loading

    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;