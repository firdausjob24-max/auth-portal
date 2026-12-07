'use strict';
const $ = id => document.getElementById(id);
const forms = [...document.querySelectorAll('form')];
const status = $('auth-status');
const setStatus = s => { status.textContent = s; };
const disable = b => forms.forEach(f => f.querySelector('button[type=submit]').disabled=b);
let client, user=null, busy=false;
function route(){
  const reg=location.hash==='#register';
  $('login').hidden=!!user||reg;
  $('register').hidden=!!user||!reg;
  $('account').hidden=!user;
  document.querySelector('.tabs').hidden=!!user;
  $('login-tab').setAttribute('aria-current',reg?'false':'page');
  $('register-tab').setAttribute('aria-current',reg?'page':'false');
  $('account-name').textContent=user?.user_metadata?.full_name||'Your account';
  $('account-email').textContent=user?.email||'';
  document.title='Auth Portal — '+(user?'Account':reg?'Register':'Sign in');
}
window.addEventListener('hashchange',route);
route();
disable(true);
document.querySelectorAll('.reveal').forEach(b=>b.addEventListener('click',()=>{
 const f=$(b.dataset.target); const show=f.type==='password';f.type=show?'text':'password';b.textContent=show?'Hide':'Show';b.setAttribute('aria-pressed',String(show));b.setAttribute('aria-label',show?'Hide password':'Show password');
}));
function match(){ $('confirm').setCustomValidity($('confirm').value && $('confirm').value!==$('register-password').value?'Passwords must match.':''); }
$('confirm').addEventListener('input',match);$('register-password').addEventListener('input',match);
$('name').addEventListener('input',()=> $('name').setCustomValidity($('name').value.trim()?'':'Enter your full name.'));
function clearPasswords(form){form.querySelectorAll('.password input').forEach(f=>{f.value='';f.type='password';});form.querySelectorAll('.reveal').forEach(b=>{b.textContent='Show';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Show password');});match();}
async function verifiedUser(){const {data,error}=await client.auth.getUser();user=error?null:data.user;route();}
for(const form of forms){
 form.addEventListener('input',()=>{form.querySelector('.notice').textContent='';});
 form.addEventListener('submit',async e=>{
 e.preventDefault();if(!client||busy||!form.reportValidity())return;
 busy=true;disable(true);const msg=form.querySelector('.notice');msg.textContent='Please wait…';
 const reg=form.id==='register-form';
 try{
 const email=$(reg?'register-email':'login-email').value.trim();
 const password=$(reg?'register-password':'login-password').value;
 const result=reg?await client.auth.signUp({email,password,options:{data:{full_name:$('name').value.trim()},emailRedirectTo:'https://auth-portal-beryl.vercel.app/'}}):await client.auth.signInWithPassword({email,password});
 if(result.error)throw result.error;
 clearPasswords(form);
 if(result.data.session){await verifiedUser();msg.textContent=user?'':'Could not verify session. Please sign in again.';}
 else msg.textContent='If registration is available for this address, check your email for a confirmation link. Then sign in.';
 }catch(err){msg.textContent=err.message||'Authentication failed. Please try again.';}
 finally{busy=false;disable(false);}
 });
}
$('logout').addEventListener('click',async()=>{if(!client||busy)return;busy=true;$('logout').disabled=true;try{const {error}=await client.auth.signOut();if(error)throw error;user=null;location.hash='#login';route();setStatus('Signed out.');}catch(err){setStatus(err.message||'Sign out failed.');}finally{busy=false;$('logout').disabled=false;}});
(async()=>{
 try{
 const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.7/+esm');
 client=createClient('https://lpkokppklputkicedmnh.supabase.co',"sb_publishable_si3DZ2tbcZn3J_5H0xhsrg_U1Ii1b5B");
 client.auth.onAuthStateChange((event,session)=>{if(!session){user=null;route();}else setTimeout(()=>verifiedUser().catch(()=>{user=null;route();}),0);});
 await verifiedUser();disable(false);setStatus('Connected to Supabase Auth');
 }catch(err){setStatus('Authentication service unavailable. Reload to try again.');disable(true);}
})();
