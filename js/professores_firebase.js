import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { firebase_key } from "../keys/firebase_key.js"

//Funçao de listagem de professores
async function list_teachers() {
    
    const app = initializeApp(firebase_key)
    const db = getFirestore(app)

    const teachersCollection = collection(db,"professores")
    const snapshot = await getDocs(teachersCollection)

    const teachersDiv = document.getElementById("teachers-list")
    const ul = document.createElement("ul")

    snapshot.forEach(
        (teacher) => {
            //console.log(`${teacher.data().nome} - ${teacher.data().curso}`)
            const li = document.createElement("li")
            const strong = document.createElement("strong")
            strong.textContent = teacher.data().nome
            const em = document.createElement("em")
            em.textContent = " - " + teacher.data().curso
            li.appendChild(strong)
            li.appendChild(em)
            ul.appendChild(li)
        }
    )

    teachersDiv.appendChild(ul)
}

//Click Event
const listBtn = document.getElementById("btn-list-teachers")
listBtn.addEventListener(
    "click",
    async () => {
        try {
            await list_teachers();
        }catch(error) {
            console.error("Deu ruim, não achei os cara.")
            console.error(error)
        }
    }
);