

import{View,Text,Image, StyleSheet, Pressable} from 'react-native'
import { quizcontext } from '../providers/Quizprovider';
import { useContext } from 'react';

type Answer={
    option:string,
}
function Answer({option}:Answer){
    const {selopt,setsel}=useContext(quizcontext);

    const issel=option=== selopt
return<>
<Pressable style={[styles.answer,  {backgroundColor:issel ? 'green': 'white'}]} onPress={()=>setsel(option)}>
    <Text >{ option}</Text>
</Pressable>

</>
}

const styles=StyleSheet.create({
answer:{borderWidth:1, padding:20, borderRadius:100, borderColor:'lightgray', backgroundColor:'green' }
})


export default Answer