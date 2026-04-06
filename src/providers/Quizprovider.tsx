import { PropsWithChildren } from "react";
import { createContext } from "react";
import { useState, useEffect } from "react";
import { questions } from "../Question";
import { Question } from "../types";
import AsyncStorage from '@react-native-async-storage/async-storage';
type quizprovider={
    question?:Question,
    questidx:number,
    onpress:()=>void,
    selopt?:string,
    setsel:(opt:string)=>void;
    score:number;
    totalques:number,
    bestscore:number
}

export const quizcontext=createContext<quizprovider>({
    questidx:0,
    onpress:()=>{},
    setsel:()=>{},
    score:0,
    totalques:0,
    bestscore:0
});


 const Quizprovider=({children}:PropsWithChildren)=>{
    console.log('Quiz provider')
    const[questidx,setquestidx]=useState(0);
    const question=questions[questidx];
    const [selopt,setsel]=useState<string |undefined >();
    const[score,setscore]=useState(0);
    const isfinished= questidx>=questions.length;
    const [bestscore,setbestscore]=useState(0);

    useEffect(()=>{
        loadbestscore();
    },[])
 
useEffect(()=>{
if(isfinished==true && score>bestscore){setbestscore(score); bestscores(score);}
},[isfinished]);

    const restart=()=>{
        setquestidx(0);
        setsel(' ');
        setscore(0);
    }

     const onpress=()=>{
    if(isfinished){
        restart();
    } else {
        if(question && selopt==question.correctAnswer){
            setscore((currscore)=>currscore+1)
        }
        setquestidx(questidx+1);
    }
    }    

    const bestscores=async(value:number)=>{
        try {
            await AsyncStorage.setItem('bestscores',bestscore.toString() )
        } catch (error) {
            console.warn(error);
        }
    }

    const loadbestscore=async()=>{
        try {
           const value=await AsyncStorage.getItem('bestscores');
           if(value!=null){setbestscore(Number.parseInt(value) )}
        } catch (error) {
          console.log(error)  
        }
    }
    return(
        <quizcontext.Provider value={{question, questidx, onpress, selopt,setsel,score,totalques:questions.length, bestscore}}>{children}</quizcontext.Provider>
    )
} 

export default Quizprovider