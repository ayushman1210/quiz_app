import {View, Image,Text, StyleSheet, Pressable} from 'react-native'
import { SafeAreaView } from 'react-native';
import Questioncard from '../components/Questioncard';
import {  questions } from '../Question';
import Card from '../components/Card';
 import CustomButton from '../components/CustomButton'; 
import { useState, useContext,useEffect,useRef} from 'react';
import { quizcontext } from '../providers/Quizprovider';
import { usetimer } from '../hooks/useTime';
import LottieView from 'lottie-react-native';
import Confetti from '../../assets/Confetti.json'


function Quizscreen(){
    const {question, questidx,onpress,score,totalques,bestscore}=useContext(quizcontext);

   const {time,settimer,cleartimer}=usetimer(20);

    useEffect(()=>{
         const clear=settimer();
         return ()=>{
            cleartimer(); 
         }
    },[question])

    useEffect(()=>{
if(time<=0){
     onpress();}
    },[time])
 
return (
    <SafeAreaView style={styles.page}>
    <View style={styles.container}>  
    {/* header */}
    <View>
    <Text style={styles.title}> Question {questidx+1} /{totalques}</Text>
    </View>
    {/* body */}
     {question ? <View>
    <Questioncard question={question}/> 
    <Text style={styles.time}>{time}</Text>
     </View>:(
        <>
        <LottieView style={StyleSheet.absoluteFill} autoPlay loop={false} source={Confetti}/>
     <Card title='Wohoo !!'>
        <Text>Your Score: {score}/{totalques}</Text>
        <Text>Best Score:{bestscore }</Text>
     </Card></>)}

    {/* footer */}
    <CustomButton title='Next' onPress={()=>onpress()}/>
    </View>
    </SafeAreaView>
    
)
}


const styles=StyleSheet.create({
    container:{
        backgroundColor:'white', 
        flex:1,
        justifyContent:'space-between',
         padding:30
    },
    page:{
        flex:1
    },
    title:{
        textAlign:'center',
        color:'green',
    },
    time:{
        marginTop:15,
        textAlign:'center',
        color:'green',
        fontWeight:'bold'
    }
})
export default Quizscreen;