import { useEffect, useRef, useState } from "react";

enum Operator {
    add = '+',
    subtract = '-',
    multiply = 'X',
    divide = '÷'
}

export const useCalculator = () => {

    const [formula, setFormula] = useState('');
    const [number, setNumber] = useState('0');
    const [prevNumber, setPrevNumber] = useState('0');

    const lastOperation = useRef<Operator | undefined>(undefined);

    useEffect(() => {
        if (lastOperation.current) {
            const firstFormulaPart = formula.split(' ').at(0);
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        } else {
            setFormula(number);
        }

    }, [number]);

    useEffect(() => {
        const subResult = calculateSubResult();
        setPrevNumber(`${subResult}`);
    }, [formula]);

    const clean = () => {
        setNumber('0');
        setPrevNumber('0');
        setFormula('0');

        lastOperation.current = undefined;
    }

    const setLastNumer = () => {
        //calculateResult();
        if (number.endsWith('.')) {
            setNumber(number.slice(0, -1));
        }

        setPrevNumber(number);
        setNumber('0');
    }

    const divideOperation = () => {
        lastOperation.current = Operator.divide;
        setLastNumer();

    }

    const multiplyOperation = () => {
        lastOperation.current = Operator.multiply;
        setLastNumer();
    }

    const subtractOperation = () => {
        lastOperation.current = Operator.subtract;
        setLastNumer();
    }

    const addOperation = () => {
        lastOperation.current = Operator.add;
        setLastNumer();
    }

    const calculateSubResult = () => {
        const [firstValue, operation, secondValue] = formula.split(' ');

        const num1 = Number(firstValue);
        const num2 = Number(secondValue);

        if (isNaN(num2)) return num1;

        switch (operation) {
            case Operator.add:
                return num1 + num2;
            case Operator.subtract:
                return num1 - num2;
            case Operator.multiply:
                return num1 * num2;
            case Operator.divide:
                return num1 / num2;
            default:
                throw new Error(`Operación ${operation} no reconocida`);
        }
    }    

    const calculateResult = () => {
        const result = calculateSubResult();
        setFormula(`${result}`);
        lastOperation.current = undefined;
        setPrevNumber('0');
    }

    const buildNumber = (numberString: string) => {
        console.log({ numberString });
        //verificar si ya existe el punto decimal
        if (number.includes('.') && numberString === '.') return;

        if (number.startsWith('0') || number.startsWith('-0')) {

            if (numberString === '.') {
                //si el numero es 0. o -0.
                return setNumber(number + numberString);

            }

            //evaluar si es otro cero y no hay punto
            if (numberString === '0' && number.includes('.')) {
                return setNumber(number + numberString);
            }

            //evaluar si es diferente de cero, no hay punto y es el primer numero
            if (numberString !== '0' && !number.includes('.')) {
                return setNumber(numberString);
            }

            //evitar varios ceros
            if (numberString === '0' && !number.includes('.')) {
                return;
            }
        }
        setNumber(number + numberString);
    }

    const toggleSign = () => {
        if (number.includes('-')) {
            return setNumber(number.replace('-', ''));
        } else {
            setNumber('-' + number);
        }
    }

    const deleteLast = () => {
        setNumber(number.slice(0, -1));
        if (number.length === 1) {
            return setNumber('0');
        }
        console.log('el tamanio es:', number.length);
        console.log('el numero es:', number);
        if (number.length === 2 && number.slice(0, 1) === '-') {
            return setNumber('0');
        }
        return;
    }


    return {
        //props
        formula,
        number,
        prevNumber,

        //methods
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
    }



}