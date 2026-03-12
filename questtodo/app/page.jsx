"use client"
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, updateDoc } from "firebase/firestore";
import Image from "next/image";
import { useEffect, useState } from "react";
import { db } from "./firebase";
import Questlist from "./componentes/Questlist";
import AddQuest from "./componentes/addQuest";

export default function Home() {
 
  const [quests, setQuests]=useState ([])

  const questCollection = collection(db,"quests")

async function saveAddQuest(titulo,priority){
  await addDoc(questCollection, {
    title:titulo,
    status: "open",
    priority:priority,
    created_at:new Date().toISOString()
  })
        getQuests()

}

async function  getQuests(){
  const q = query(questCollection,orderBy("created_at","asc"))
  const data = await getDocs(q)
  const questList = data.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }))
 setQuests(questList)
}
  useEffect(() =>{
    getQuests()
  }, [])


async function saveConcludedQuest(quest){
  const questRef = doc(db,"quests",quest.id)
  await updateDoc(questRef, {
    status:"concluded"
  })
      getQuests()

}
async function saveEdiQuest(quest,title,priority){
    const questRef = doc(db,"quests",quest.id)
  await updateDoc(questRef,{
    title:title || quest.title,
    priority: priority || quest.priority || "Normal"
  })
      getQuests()

  }
async function deleteQuest(quest){
    const questRef = doc(db,"quests",quest.id)
  await deleteDoc(questRef)
  getQuests()
}
 const notConcludedQuest = quests.filter(((quest) => quest.status === "open")
)

 const ConcludedQuest = quests.filter(((quest) => quest.status ===   "concluded"))
  return (
    <div  className="flex h-screen items-center justify-center bg-blue-500"> 
      <div  className="bg-blue-300 shadow-lg rounded-lg p-12 w-[80%] min-h-[70%] max-h-screen overflow-auto">
        <p className="text-4xl font-work font-bold w-fit text-center">Quest to do</p>
        <AddQuest saveAddQuest={saveAddQuest}> </AddQuest>
        <p>Abertas</p>
        <Questlist 
        quest={notConcludedQuest}
        saveEditQuest={saveEdiQuest}
        saveConcludedQuest={saveConcludedQuest}
        deleteQuest={deleteQuest}
        ></Questlist>
        <p>Fechadas</p>
        <Questlist   
         quest={ConcludedQuest}
        saveEditQuest={saveEdiQuest}
        saveConcludedQuest={saveConcludedQuest}
        deleteQuest={deleteQuest}></Questlist>
      </div>
    </div>
  );
}
