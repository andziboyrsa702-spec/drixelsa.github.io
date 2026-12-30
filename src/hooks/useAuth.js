import {useEffect,useState} from 'react';
import {onAuthStateChanged} from 'firebase/auth';
import {auth} from '../config/firebase-auth.js';

export default function useAuth(){
  const [user,setUser]=useState(undefined);

  useEffect(()=>{
    let active=true;
    const apply=value=>{if(active)setUser(value)};

    // Firebase emits the persisted session once its local auth state is ready.
    // authStateReady provides the same readiness signal without an arbitrary
    // timeout that could briefly treat a returning customer as signed out.
    const unsubscribe=onAuthStateChanged(auth,apply,()=>apply(null));
    if(typeof auth.authStateReady==='function'){
      auth.authStateReady().then(()=>{
        if(active)setUser(auth.currentUser||null);
      }).catch(()=>{});
    }

    return()=>{
      active=false;
      unsubscribe();
    };
  },[]);

  return user;
}
