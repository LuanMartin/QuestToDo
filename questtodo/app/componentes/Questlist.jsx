import React from 'react'
import QuestItem from './Questitem'

export default function Questlist({quest,saveEditQuest,saveConcludedQuest,deleteQuest}) {
  return (
    <div className='flex flex-col gap-3 w-full'>
      {
        quest.map((quest)=> (
          <QuestItem
          quest={quest}
          key={quest.id}
          saveEditQuest={saveEditQuest}
          saveConcludedQuest={saveConcludedQuest}
        deleteQuest={deleteQuest}
        />
        ))
      }
    </div>
  )
}
