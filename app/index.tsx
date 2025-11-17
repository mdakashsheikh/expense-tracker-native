import { colors } from '@/constants/theme'
import { useRouter } from 'expo-router'
import React, { useEffect } from 'react'
import { Image, StyleSheet, View } from 'react-native'

const index = () => {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/welcome')
    }, 2000)

  }, []) 
  return (
    <View style={styles.contaner}>
      <Image
        style={styles.logo}
        resizeMode='contain'
        source={require('@/assets/images/images/splashImage.png')}
      />
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  contaner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.neutral900
  },
  logo: {
    width: 200,
    height: 200
  }
})