import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { firebase_key } from "../keys/firebase_key.js"

async function submit_teacher(name, course) {
    const app = initializeApp(firebase_key)
    const db = getFirestore(app)

    const teachersCollection = collection(db,"professores")
    const docRef = await addDoc(teachersCollection), {
        name,
        course
    }
    console.log("Now the teacher have been inserted on firebase db")
}

const teacherForm = document.getElementById("teacher-form")
teacherForm.addEventListener(
    "submit",
    async (event) => {
        event.preventDefault()
        const name = document.getElementById("name").value
        const course = document.getElementById("course").value

        try {
            await submit_teacher(name, course)
        } catch(error) {
            console.error("Failed on submitting teacher.")
            console.error(error)
        }
    }
)