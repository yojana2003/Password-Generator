import React, { useCallback, useState } from 'react'

const App = () => {
  const [length, setlength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [Password, setpassword] = useState("")


  const PasswordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*?/~"

    for(let i =1; i<= str.length; i++){
      let char =Math.floor(Math.random()* str.length + 1)
      pass= str.charAt(char)
    }
    setpassword(pass)

  },[length,numberAllowed,charAllowed,setpassword])


  return (
    <>
      <div className=''></div>
    </>
  )
}

export default App
