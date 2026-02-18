import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, setDoc, doc, getDoc } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBJTmg6CifVPQghkQqrnuSLzbGV6_V0-qk",
  authDomain: "auth-project-ddff6.firebaseapp.com",
  projectId: "auth-project-ddff6",
  storageBucket: "auth-project-ddff6.firebasestorage.app",
  messagingSenderId: "1025018198149",
  appId: "1:1025018198149:web:92e3d73713ecb31162d1ec"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// SIGNUP
window.signup = async function () {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch("/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, password })
  });

  const data = await response.json();
  alert(data.message);
};

// LOGIN
window.login = async function () {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const response = await fetch("/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();

  if (data.message === "Login successful ✅") {
    window.location.href = "dashboard.html";
  } else {
    alert(data.message);
  }
};


// LOGOUT
window.logout = async function () {
  await signOut(auth);
  window.location.href = "index.html";
};

// PROTECT DASHBOARD + SHOW NAME
onAuthStateChanged(auth, async (user) => {
  if (window.location.pathname.includes("dashboard.html")) {
    if (user) {
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        document.getElementById("welcomeText").innerText =
          "Welcome, " + docSnap.data().name + " 🎉";
      }
    } else {
      window.location.href = "index.html";
    }
  }
});
