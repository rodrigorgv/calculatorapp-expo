import CalculatorButton from '@/components/CalculatorButton'
import ThemeText from '@/components/ThemeText'
import { Colors } from '@/constants/Colors'
import { globalStyles } from '@/styles/global-styles'
import React from 'react'
import { View } from 'react-native'

const CalculatorApp = () => {
  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
        {/* resultados */}
        <ThemeText variant="h1">
          50 x 500
        </ThemeText>
        <ThemeText variant="h2">
          250
        </ThemeText>
      </View>

      {/* filas de botones */}
      <View style={globalStyles.row}>
        <CalculatorButton label="C" color={Colors.ligthGray} blackText onPress={() => console.log('C')} />
        <CalculatorButton label="+/-" color={Colors.ligthGray} blackText onPress={() => console.log('+/-')} />
        <CalculatorButton label="del" color={Colors.ligthGray} blackText onPress={() => console.log('del')} />
        <CalculatorButton label="÷" color={Colors.orange} onPress={() => console.log('÷')} />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton label="7" blackText={false} onPress={() => console.log('7')} />
        <CalculatorButton label="8" blackText={false} onPress={() => console.log('8')} />
        <CalculatorButton label="9" blackText={false} onPress={() => console.log('9')} />
        <CalculatorButton label="X" color={Colors.orange} onPress={() => console.log('X')} />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton label="4" blackText={false} onPress={() => console.log('4')} />
        <CalculatorButton label="5" blackText={false} onPress={() => console.log('5')} />
        <CalculatorButton label="6" blackText={false} onPress={() => console.log('6')} />
        <CalculatorButton label="-" color={Colors.orange} onPress={() => console.log('-')} />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton label="1" blackText={false} onPress={() => console.log('4')} />
        <CalculatorButton label="2" blackText={false} onPress={() => console.log('5')} />
        <CalculatorButton label="3" blackText={false} onPress={() => console.log('6')} />
        <CalculatorButton label="+" color={Colors.orange} onPress={() => console.log('+')} />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton label="0" blackText={false} doubleSize onPress={() => console.log('0')} />
        <CalculatorButton label="." blackText={false} onPress={() => console.log('.')} />
        <CalculatorButton label="=" color={Colors.orange} onPress={() => console.log('=')} />
      </View>
    </View>
  )
}

export default CalculatorApp