import React,{useEffect,useState} from 'react';
import {useLocation} from 'react-router-dom';

// Keep route CSS split to avoid collisions, but don't make the page JavaScript
// wait for the stylesheet request. The page mounts behind a lightweight loader
// while both resources load in parallel.
const cssFor=path=>{
 if(/\/t\//.test(path))return import('../styles/product.css');
 if(/\/cart$/.test(path))return import('../styles/cart.css');
 if(/\/checkout$/.test(path))return import('../styles/checkout.css');
 if(/\/member\/(?:profile|orders)(?:\/|$)/.test(path))return import('../styles/account.css');
 if(/\/member\/(?:login|drixel-callback)(?:\/|$)/.test(path))return import('../styles/auth.css');
 if(/\/order-confirmation\//.test(path))return import('../styles/order-confirmation.css');
 if(/\/admin(?:\/|$)/.test(path))return import('../styles/admin-react.css');
 return Promise.resolve();
};
const loaded=new Set();
export default function RouteStyles({children}){
 const {pathname}=useLocation();
 const [loadedPath,setLoadedPath]=useState(()=>loaded.has(pathname)?pathname:null);
 const ready=loaded.has(pathname)||loadedPath===pathname;
 useEffect(()=>{
  let live=true;
  if(loaded.has(pathname)){setLoadedPath(pathname);return()=>{live=false}};
  cssFor(pathname).then(()=>{
   loaded.add(pathname);
   if(live)setLoadedPath(pathname);
  }).catch(error=>{
   console.error('DRIXEL route style failed to load',pathname,error);
   // A failed optional route stylesheet must not leave the store inaccessible.
   if(live)setLoadedPath(pathname);
  });
  return()=>{live=false};
 },[pathname]);
 return <>
  <div style={{display:ready?'contents':'none'}} aria-hidden={!ready}>{children}</div>
  {!ready&&<div role="status" aria-live="polite" style={{minHeight:'100dvh',display:'flex',alignItems:'center',justifyContent:'center',background:'#fff',color:'#111',fontFamily:'Arial, sans-serif',letterSpacing:'.1em'}}>
   <div style={{textAlign:'center'}}><strong style={{fontSize:26,letterSpacing:'-.06em'}}>DRIXEL</strong><p style={{fontSize:11,letterSpacing:'.18em',marginTop:18}}>OPENING THE STORE</p></div>
  </div>}
 </>;
}
