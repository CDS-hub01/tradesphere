// Frontend-only demo identity. Never stores passwords; not secure authentication.
const AUTH_KEY="tradesphere_logged_in";
const USERS_KEY="tradesphere_demo_users";
const CURRENT_KEY="tradesphere_current_user";
const normalizeEmail=(email)=>String(email||"").trim().toLowerCase();
const readUsers=()=>{try{const value=JSON.parse(localStorage.getItem(USERS_KEY)||"[]");return Array.isArray(value)?value:[];}catch{return [];}};
const writeUsers=(users)=>{try{localStorage.setItem(USERS_KEY,JSON.stringify(users));return true;}catch{return false;}};
export const isLoggedIn=()=>{try{return localStorage.getItem(AUTH_KEY)==="true";}catch{return false;}};
export const getDemoUserByEmail=(email)=>readUsers().find(user=>normalizeEmail(user.email)===normalizeEmail(email))||null;
export const createDemoUser=({name,email})=>{const cleanName=String(name||"").trim(),cleanEmail=normalizeEmail(email);if(!cleanName||!cleanEmail)return null;const users=readUsers();if(users.some(user=>normalizeEmail(user.email)===cleanEmail))return null;const user={id:cleanEmail,name:cleanName,email:cleanEmail,createdAt:new Date().toISOString()};return writeUsers([...users,user])?user:null;};
export const getCurrentUser=()=>{if(!isLoggedIn())return null;try{return getDemoUserByEmail(localStorage.getItem(CURRENT_KEY));}catch{return null;}};
export const getUserInitials=(user=getCurrentUser())=>{if(!user?.name)return "U";const parts=user.name.trim().split(/\s+/).filter(Boolean);return (parts.length>1?parts[0][0]+parts[parts.length-1][0]:parts[0][0]).toUpperCase();};
export const login=(user)=>{try{if(!user?.email)return false;const saved=getDemoUserByEmail(user.email);if(!saved)return false;localStorage.setItem(CURRENT_KEY,saved.email);localStorage.setItem(AUTH_KEY,"true");return true;}catch{return false;}};
export const logout=()=>{try{localStorage.removeItem(AUTH_KEY);localStorage.removeItem(CURRENT_KEY);}catch{}};
export const requireAuth=()=>{if(!isLoggedIn())window.location.href="login.html";};
