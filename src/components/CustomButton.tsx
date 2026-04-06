import { Pressable, StyleSheet, Text, View, PressableProps } from "react-native";


type CustomButton={
    title:string
}  & PressableProps;

function CustomButton({title,...PressableProps}:CustomButton){
console.log(PressableProps)
    return (
        <>
         <Pressable {...PressableProps} style={styles.button} >
           <Text style={styles.buttontext}>{title}</Text>
             </Pressable>
             </>
    )

}

const styles=StyleSheet.create({
 button:{
        backgroundColor:'green',
        padding:20,
        borderRadius:100,
        alignItems:'center'
    }, 
    buttontext:{
         color:'white',
         fontWeight:'bold',
         fontSize:16,
         letterSpacing:1.5
    }
})



export default CustomButton;