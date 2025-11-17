import ScreenWrapper from '@/components/ScreenWrapper'
import Typo from '@/components/Typo'
import { colors, spacingX, spacingY } from '@/constants/theme'
import { verticalScale } from '@/utils/styling'
import React from 'react'
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'

const Welcome = () => {
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/* Login buton and image */}
        <View>
          <TouchableOpacity style={styles.loginButton}>
            <Typo fontWeight='500'>
              Sign In
            </Typo>
          </TouchableOpacity>
          <Image
            style={styles.welcomeImage}
            resizeMode='contain'
            source={require('@/assets/images/images/welcome.png')}
          />   
        </View>
       {/* Footer */}
        <View style={styles.footer}>
          <View style={{alignItems: 'center'}}>
            <Typo size={24} fontWeight='600' color={colors.textLight}>
              Welcome to Expense Tracker
            </Typo>
            <Typo size={16} color={colors.textLight} style={{marginTop: spacingY._5, textAlign: 'center', maxWidth: '80%'}}>
              Track your expenses easily and efficiently with our app.
            </Typo>
          </View>
        </View>
      </View>
    </ScreenWrapper>
  )
}

export default Welcome

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'space-between', 
    paddingTop: spacingY._7,
  },
  welcomeImage: {
    width: '100%',
    height: verticalScale(300),
    alignSelf: 'center',

    marginTop: verticalScale(100),
  },
  loginButton: {
    alignSelf: 'flex-end',
    marginRight: spacingX._20,
  },
  footer: {
    backgroundColor: colors.neutral900,
    alignItems: 'center',
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(45),
    gap: spacingY._20,
    shadowColor: 'white',
    shadowOffset: {
      width: 0,
      height: -10,
    },
    elevation: 10,
    shadowOpacity: 0.15,
    shadowRadius: 25,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: spacingX._25,
  }

})