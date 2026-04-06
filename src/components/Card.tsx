

import {View, Text,Image,StyleSheet} from 'react-native';
import { PropsWithChildren } from 'react';
type Card={
    title:string,
    
}

function Card({title,children}:PropsWithChildren<Card>){
return (
    <>
     <View style={styles.questioncard}>
<Text style={styles.question}>{title}</Text>
            {children}
            </View>
    </>
)            
} 

const styles={
   questioncard:{
    backgroundColor:'white',
     padding:20, borderRadius:20,
      paddingVertical:40, gap:20 ,
      // shadow 
      shadowColor: "#000",
shadowOffset: {
	width: 0,
	height: 5,
},
shadowOpacity: 0.36,
shadowRadius: 6.68,

elevation: 11,
},
question:{
    fontSize:18,
    fontWeight:400
} 
}

export default Card;