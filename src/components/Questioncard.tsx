
import {View, Text, Image, StyleSheet } from 'react-native'
import Answer from './Answer'
import { Question } from '../types'
import Card from './Card'
import { questions } from '../Question'

import { useState,useEffect } from 'react'

type questioncard={
   question:Question
    
}
function Questioncard({question}:questioncard){

useEffect(()=>{

},[])


return (
       <Card title={question.title}>
        <View style={{gap:10}}>
            {question.options.map((option)=>{
                return <Answer key={option} option={option} />
            })}
        {/* <Answer option={props.question.options[0]} issel={props.question.options[0]===selopt} onpress={()=>onopt(props.question.options[0])}/>
        <Answer option={props.question.options[1]} issel={props.question.options[1]===selopt} onpress={()=>onopt(props.question.options[1])} />
        <Answer option={props.question.options[2]} issel={props.question.options[2]===selopt} onpress={()=>onopt(props.question.options[2])} />        
        <Answer option={props.question.options[3]} issel={props.question.options[3]===selopt} onpress={()=>onopt(props.question.options[3])}/> */}
        </View>
       

   </Card>

)
}



export default Questioncard