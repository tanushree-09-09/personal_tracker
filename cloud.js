const ON=!!CONFIG.apiKey&&!!window.firebase;let au,fs;
if(ON){firebase.initializeApp(CONFIG);au=firebase.auth();fs=firebase.firestore()}
const mail=u=>u.trim().toLowerCase()+'@secretdiary.app';
const doc_=(c,id)=>fs.collection('users').doc(au.currentUser.uid).collection(c).doc(String(id));
const why=e=>/email-already/.test(e.code)?'That username is taken.':/invalid-(credential|login)|wrong-password|user-not-found/.test(e.code)?'Wrong username or password.':e.message;
