import { useState } from 'react';
import {
  Text,
  elevation,
  TextInput,
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
const App = () => {
  const [dvalue, setDvalue] = useState('');
  const calculatvalue = () => {
    // const d = eval(dvalue)
    try {
      // Check if the expression ends with an operator or a dot (invalid expression)
      if (/[\+\-\*\/\.]$/.test(dvalue)) {
        setDvalue('Error :(');
        return;
      }

      // Evaluate the expression
      const d = eval(dvalue);

      // Check for invalid results (NaN, Infinity)
      if (isNaN(d) || !isFinite(d)) {
        setDvalue('undefined');
      } else {
        setDvalue(d.toString());
      }
    } catch (error) {
      // Catch any other errors and set value to 'undefined'
       setDvalue('undefined');
    }
  }
    // setDvalue(d.toString());
  
  return (
    <View style={styles.wrapper}>
      <TextInput 
      style={styles.inputsec} 
      value={dvalue} 
      editable={false}
      >
      </TextInput>
      <View style={styles.row1btn}>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '1');
          }}>
          <Text style={styles.btntext}>1</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '2');
          }}>
          <Text style={styles.btntext}>2</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '3');
          }}>
          <Text style={styles.btntext}>3</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row2btn}>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '4');
          }}>
          <Text style={styles.btntext}>4</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '5');
          }}>
          <Text style={styles.btntext}>5</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '6');
          }}>
          <Text style={styles.btntext}>6</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row2btn}>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '7');
          }}>
          <Text style={styles.btntext}>7</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '8');
          }}>
          <Text style={styles.btntext}>8</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '9');
          }}>
          <Text style={styles.btntext}>9</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row2btn}>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '.');
          }}>
          <Text style={styles.btntext}>.</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '0');
          }}>
          <Text style={styles.btntext}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cbtn}
          onPress={() => {
            setDvalue('');
          }}>
          <Text style={styles.spacialbtntext}>C</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row2btn}>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '+');
          }}>
          <Text style={styles.btntext}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '-');
          }}>
          <Text style={styles.btntext}>-</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '*');
          }}>
          <Text style={styles.btntext}>X</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.zero}>
        <TouchableOpacity style={styles.equalbtn} onPress={calculatvalue}>
          <Text style={styles.spacialbtntext}>EQUAL</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.row1}
          onPress={() => {
            setDvalue(dvalue + '/');
          }}>
          <Text style={styles.btntext}>/</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#1E201E',
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  inputsec: {
    marginTop: 50,
    width: '100%',
    backgroundColor: '#3C3D37',
    height: 100,
    borderRadius: 10,
    textAlign: 'right',
    fontSize: 35,
    elevation: 15,
    color:'white'
  },
  row1: {
    height: 75,
    width: 75,
    backgroundColor: '#ECDFCC',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cbtn: {
    height: 75,
    width: 75,
    backgroundColor: '#697565',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',

  },
  row1btn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 10,
    marginTop: 50,
    marginHorizontal: 25,
  },
  row2btn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 10,
    marginTop: 10,
    marginHorizontal: 25,
  },
  zero: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 10,
    marginTop: 10,
    padding: 20,
  },
  equalbtn: {
    height: 75,
    width: '70%',
    backgroundColor: '#697565',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
   
  },
  spacialbtntext:{
    fontSize:25,
     
  },
  btntext:{
    fontSize:20,
    fontWeight:'250', 
    
    
  },
});
export default App;
