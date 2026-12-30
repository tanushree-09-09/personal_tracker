// Cross-device sync for the tracker
if(ON){let ready=false,timer,busy=false;
const push=()=>doc_('data','app').set({name:USER.name,at:S.at,json:JSON.stringify(S)}).catch(()=>{});
save=()=>{S.at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(ready){clearTimeout(timer);timer=setTimeout(push,800)}};
async function load(u){let id=u.email.split('@')[0],local=users()[id];KEY=local?local.key:BASE+'_'+id;USER={id,name:local?local.name:id};S=Object.assign(fresh(),read(KEY));
try{let d=(await doc_('data','app').get({source:'server'})).data();ready=true;if(d){USER.name=d.name;if(d.at>=(S.at||0))S=Object.assign(fresh(),JSON.parse(d.json));else push()}else{USER.name=u.displayName||USER.name;save()}}catch(e){ready=false;alert('Offline: showing what is saved on this device.')}
S.goals=S.goals||[];S.me?draw():setup()}
enter=async(f,isNew)=>{let v=Object.fromEntries(new FormData(f));try{if(isNew){busy=true;let c=await au.createUserWithEmailAndPassword(mail(v.user),v.pass);await c.user.updateProfile({displayName:v.name.trim()});busy=false;await load(c.user)}else await au.signInWithEmailAndPassword(mail(v.user),v.pass)}catch(e){busy=false;alert(why(e))}};
logout=()=>au.signOut().then(()=>location.reload());
$('#app').innerHTML='<p>Opening…</p>';$('#nav').innerHTML='';
au.onAuthStateChanged(u=>{if(busy)return;u?load(u):auth(false)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&au.currentUser&&ready&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))load(au.currentUser)})}
