/* Placeholder used until Task 5 adds js/notifications.js (real reminders, sounds and browser notifications).
   Keeps the shared page shell working without notification features. */
const Prefs={get:()=>({assign:true,exam:true,chat:true,sound:true,tone:'chime',vol:.6,...S.get(key('prefs'),{})}),set:p=>S.set(key('prefs'),p)};
const Notify={start(){},ask(){return Promise.resolve()},fire(){},chime(){}};
