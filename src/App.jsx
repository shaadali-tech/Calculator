import styles from './App.module.css';
import Display from './Componenets/display';
import ButtonsContainer from './Componenets/ButtonsContainer';
import { useState } from 'react';



function App() {

  let [calvalue,setcalvalue]=useState("");
  const onButtonclick=(buttontext) =>{
    if(buttontext==='c'){
      setcalvalue('');
    }
    else if(buttontext==='='){
      const value=eval(calvalue);
      setcalvalue(value)
    }
    else{
      const newdisplayvvalue=calvalue+buttontext;
      setcalvalue(newdisplayvvalue);
    }
  }
     



  return (
    <div className={styles.calculator}>
     <Display displayvalue={calvalue}></Display>
     <ButtonsContainer onButtonclick= {onButtonclick}></ButtonsContainer>
    
    </div>
  );
}

export default App;
