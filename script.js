import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { 
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, 
  GoogleAuthProvider, signInWithPopup, signOut 
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { 
  getDatabase, ref, push, onChildAdded, remove, update 
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

// 🔧 Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBDNY00HaICUq9eluqyO4LrQmBnkTFRbYU",
  authDomain: "chat-app-d81e5.firebaseapp.com",
  projectId: "chat-app-d81e5",
  storageBucket: "chat-app-d81e5.firebasestorage.app",
  messagingSenderId: "239648372447",
  appId: "1:239648372447:web:26276ebe62c7888b09db6a",
  measurementId: "G-PQBPWB8M10"
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getDatabase(app);

// ============ SIGN UP ============
document.getElementById("sigUp-btn")?.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Signup Successfully 🎉");
      window.location.href = "./Username.html";
    })
    .catch((error) => alert(error.message));
});

// ============ LOGIN ============
document.getElementById("login-btn")?.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Login Successfully ✅");
      window.location.href = "./Username.html";
    })
    .catch((error) => alert(error.message));
});

// ============ CONTINUE WITH GOOGLE ============
document.getElementById("google-btn")?.addEventListener("click", () => {
  signInWithPopup(auth, provider)
    .then(() => {
      alert("Login Successfully with Google ✅");
      window.location.href = "./Username.html";
    })
    .catch((error) => alert(error.message));
});

// ============ LOGOUT ============
document.getElementById("logOut")?.addEventListener("click", () => {
  signOut(auth).then(() => {
    alert("Logged Out Successfully!");
    window.location.href = "./index.html";
  });
});

// ============ USERNAME PAGE ============
document.getElementById("userbtn")?.addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  if (!username) return alert("Please enter your name!");
  
  // Save username in localStorage
  localStorage.setItem("username", username);
  
  // Redirect to chat page
  window.location.href = "./chatApp.html";
});

// ============ CHAT PAGE ============
const username = localStorage.getItem("username");

window.sendMessage = function () {
  const message = document.getElementById("messageInput")?.value.trim();
  if (!message) return alert("Please type a message!");
  if (!username) return alert("Username not found, please re-login!");

  push(ref(db, "messages"), {
    name: username,
    text: message
  });

  document.getElementById("messageInput").value = "";
};

// Show messages
onChildAdded(ref(db, "messages"), (snapshot) => {
  let data = snapshot.val();
  let key = snapshot.key;
  let chatBox = document.getElementById("chat-box");
  if (!chatBox) return;

  let msgDiv = document.createElement("div");
  msgDiv.classList.add("message");

  msgDiv.innerHTML = `
    <b>${data.name}:</b> ${data.text}
    ${data.name === username ? `
      <button onclick="editMessage('${key}', '${data.text}')">✏️</button>
      <button onclick="deleteMessage('${key}')">🗑️</button>
    ` : ""}
  `;

  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
});

// Delete message
window.deleteMessage = function (key) {
  remove(ref(db, "messages/" + key));
  alert("Message deleted!");
  location.reload();
};

// Edit message
window.editMessage = function (key, oldText) {
  const newText = prompt("Edit your message:", oldText);
  if (newText && newText.trim() !== "") {
    update(ref(db, "messages/" + key), { text: newText });
    alert("Message updated!");
    location.reload();
  }
};
const chatBox = document.getElementById("chat-box");
chatBox.scrollTop = chatBox.scrollHeight;

//   import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
//   import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
//   import { getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,GoogleAuthProvider,
//   signInWithPopup,signOut,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
//   import { getDatabase, ref, set, onValue, onChildAdded, remove, update } from"https:www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

//   const firebaseConfig = {
//     apiKey: "AIzaSyBDNY00HaICUq9eluqyO4LrQmBnkTFRbYU",
//     authDomain: "chat-app-d81e5.firebaseapp.com",
//     projectId: "chat-app-d81e5",
//     storageBucket: "chat-app-d81e5.firebasestorage.app",
//     messagingSenderId: "239648372447",
//     appId: "1:239648372447:web:26276ebe62c7888b09db6a",
//     measurementId: "G-PQBPWB8M10"
//   };
//   const app = initializeApp(firebaseConfig);
//   const analytics = getAnalytics(app);
//   const auth = getAuth(app);
//   const provider = new GoogleAuthProvider();
//   const db = getDatabase(app);
//   // sign up 
// document.getElementById("sigUp-btn")?.addEventListener("click", () => {
//   const email = document.getElementById("email").value;
//   const password = document.getElementById("password").value;

//   createUserWithEmailAndPassword(auth, email, password)
//     .then(() => {
//       alert("SignUp Successfully 🎉");
//       window.location.href = "./Username.html";
//     })
//     .catch((error) => {
//       alert(error.message);
//     });
// });
// // login 
// document.getElementById("login-btn")?.addEventListener("click", () => {
//   const email = document.getElementById("email").value;
//   const password = document.getElementById("password").value;
//   signInWithEmailAndPassword(auth, email, password)
//     .then(() => {
//       alert("Loggin Successfully ✅");
//       window.location.href = "./Username.html";
//     })
//     .catch((error) => {
//       alert(error.message);
//     });
// });
// // contoinu google
// document.getElementById("google-btn")?.addEventListener("click" , () =>{
// signInWithPopup(auth , provider)
// .then(() =>{
//   alert('login Successfully')
//   window.location.href = "./Username.html"
// })
//     .catch((error) => {
//       alert(error.message);
//     });
// })
// // logout
// document.getElementById("logOut")?.addEventListener("click", () => {
//   signOut(auth)
//     .then(() => {
//       alert("Logged Out Successfully!");
//       window.location.href = "./index.html";
//     })
//     .catch((error) => {
//       alert(error.message);
//     });
// });
// const username = localStorage.getItem("username");
// window.sendMessage = function () {
//   const message = document.getElementById("messageInput").value.trim();
//   if (!message) return alert("Please type a message!");
//   if (!username) return alert("Username not found, please re-login!");

//   // Send message
//   push(ref(db, "messages"), {
//     name: username,
//     text: message
//   });

//   document.getElementById("messageInput").value = "";
// };

// // ✅ Display messages
// onChildAdded(ref(db, "messages"), (snapshot) => {
//   let data = snapshot.val();
//   let key = snapshot.key;
//   let chatBox = document.getElementById("chat-box");

//   let msgDiv = document.createElement("div");
//   msgDiv.classList.add("message");

//   // ✅ message text
//   msgDiv.innerHTML = `
//     <b>${data.name}:</b> ${data.text}
//     ${data.name === username ? `
//       <button onclick="editMessage('${key}', '${data.text}')">✏️</button>
//       <button onclick="deleteMessage('${key}')">🗑️</button>
//     ` : ""}
//   `;

//   chatBox.appendChild(msgDiv);
//   chatBox.scrollTop = chatBox.scrollHeight;
// });

// // ✅ Delete message
// window.deleteMessage = function (key) {
//   remove(ref(db, "messages/" + key));
//   alert("Message deleted!");
//   location.reload();
// };

// // ✅ Edit message
// window.editMessage = function (key, oldText) {
//   const newText = prompt("Edit your message:", oldText);
//   if (newText && newText.trim() !== "") {
//     update(ref(db, "messages/" + key), { text: newText });
//     alert("Message updated!");
//     location.reload();
//   }
// };
