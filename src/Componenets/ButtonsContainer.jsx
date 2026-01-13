import styles from './ButtonsContainer.module.css';



function ButtonsContainer({onButtonclick}){

  const buttonnames=['c','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.'];


  return <div className={styles.buttonscontainer}>
     {buttonnames.map(function(buttonname){
      return <button className={styles.button} onClick={()=>onButtonclick(buttonname)}>{buttonname}</button>
     })}
        
  </div>
}

export default ButtonsContainer;