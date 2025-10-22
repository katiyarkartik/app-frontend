import { Stylesheet, Image, Text, View, StyleSheet } from 'react-native'
import React from 'react'
import LogoImg from "../../assets/images/Logo.png"
import { MotiView, MotiText } from 'moti';
const SplashScreen = () => {

  return (
    <View style={{backgroundColor:"#030912", flex:1, justifyContent:'center', alignItems:"center"}}>
             <MotiView
        from={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'timing', duration: 800 }}
        style={styles.logoContainer}
      >
        <Image
          source={LogoImg} // your logo here
          style={styles.logo}
        />
      </MotiView>
    </View>
  )
}


export default SplashScreen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logoContainer: {
    marginBottom: 20,
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});
