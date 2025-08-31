import CalculatorButton from '@/components/CalculatorButton'
import ThemeText from '@/components/ThemeText'
import { Colors } from '@/constants/Colors'
import { useCalculator } from '@/hooks/useCalculator'
import { globalStyles } from '@/styles/global-styles'
import React from 'react'
import { View } from 'react-native'

const CalculatorApp = () => {

  const {
    formula,
    prevNumber,
    buildNumber,
    clean,
    toggleSign,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateSubResult,
    calculateResult,
  } = useCalculator();

  return (
    <View style={globalStyles.calculatorContainer}>
      <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
        {/* resultados */}
        <ThemeText variant="h1">
          {formula}
        </ThemeText>
        {
          formula === prevNumber ? (
            <ThemeText variant="h2"> </ThemeText>
          ) : (
            <ThemeText variant="h2">
              {prevNumber}
            </ThemeText>
          )
        }
      </View>

      {/* filas de botones */}
      <View style={globalStyles.row}>
        <CalculatorButton label="C" color={Colors.ligthGray} blackText onPress={clean} />
        <CalculatorButton label="+/-" color={Colors.ligthGray} blackText onPress={toggleSign} />
        <CalculatorButton label="del" color={Colors.ligthGray} blackText onPress={deleteLast} />
        <CalculatorButton label="÷" color={Colors.orange} onPress={divideOperation} />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton label="7" blackText={false} onPress={() => buildNumber('7')} />
        <CalculatorButton label="8" blackText={false} onPress={() => buildNumber('8')} />
        <CalculatorButton label="9" blackText={false} onPress={() => buildNumber('9')} />
        <CalculatorButton label="X" color={Colors.orange} onPress={multiplyOperation} />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton label="4" blackText={false} onPress={() => buildNumber('4')} />
        <CalculatorButton label="5" blackText={false} onPress={() => buildNumber('5')} />
        <CalculatorButton label="6" blackText={false} onPress={() => buildNumber('6')} />
        <CalculatorButton label="-" color={Colors.orange} onPress={subtractOperation} />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton label="1" blackText={false} onPress={() => buildNumber('1')} />
        <CalculatorButton label="2" blackText={false} onPress={() => buildNumber('2')} />
        <CalculatorButton label="3" blackText={false} onPress={() => buildNumber('3')} />
        <CalculatorButton label="+" color={Colors.orange} onPress={addOperation} />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton label="0" blackText={false} doubleSize onPress={() => buildNumber('0')} />
        <CalculatorButton label="." blackText={false} onPress={() => buildNumber('.')} />
        <CalculatorButton label="=" color={Colors.orange} onPress={calculateResult} />
      </View>
    </View>
  )
}

export default CalculatorApp