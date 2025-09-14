'use client'
import { SlideBar } from '@/components/password/SlideBar'
import { SwitchInput } from '@/components/password/SwitchInput'
import React, { useEffect, useState } from 'react'

const PasswordPage = () => {
    const [inputValue, setInputValue] = useState<string>("")
    const [longitudPass, setLongitudPass] = useState<number>(10)

    const [mayusculas, setMayusculas] = useState(true)
    const [minusculas, setMinusculas] = useState(true)
    const [numeros, setNumeros] = useState(true)
    const [simbolos, setSimbolos] = useState(true)

    const [copySucces, setCopySucces] = useState(false)
    const [copyError, setCopyError] = useState(false)

    useEffect(() => {
        generatePassword()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [longitudPass, mayusculas, minusculas, numeros, simbolos])

    const generatePassword = () =>{
        let characters = ""

        if(mayusculas){
            characters += "ABCDEFGHIJKLMNOPQRSTUVXYZ"
        } 
        if(minusculas){
            characters += "abcdefghijklmnopqrstuvwxyz"
        }
        if(numeros){
            characters += "0123456789"
        }
        if(simbolos){
            characters += "!@#$%^&*()_+"
        }

        let password = ""
        for(let i = 0; i < longitudPass; i++){
            password += characters.charAt(Math.floor(Math.random() * characters.length))
        }

        setInputValue(password)
    }

    const copyPassword = async () => {
       try {
         await navigator.clipboard.writeText(inputValue)
        setCopySucces(true)
        setTimeout(() => {
            setCopySucces(false)
        }, 2000);
       } catch (error) {
        setCopyError(true)
        setTimeout(() => {
            setCopyError(false)
        }, 2000);

        throw error
       }
    }


  return (
    <div className="bg-slate-300 w-full h-screen flex justify-center items-center">
      <div className=" bg-amber-50 border border-gray-500 p-5 rounded">
        <h2> Gereate Password </h2>
        <hr />
        <div className="flex">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            type="text"
            placeholder="New password"
            className="rounded p-2 my-2 border"
          ></input>
          <button
            onClick={copyPassword}
            className="w-20 text-center flex justify-center items-center"
          >
            {copySucces ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-gray-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 0 1 9 9v.375M10.125 2.25A3.375 3.375 0 0 1 13.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 0 1 3.375 3.375M9 15l2.25 2.25L15 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-gray-400 hover:text-gray-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
                />
              </svg>
            )}
          </button>
        </div>
        <SlideBar value={longitudPass} changeValue={setLongitudPass} />
        <div className="flex justify-between py-3">
          <SwitchInput
            value={mayusculas}
            changeValue={setMayusculas}
            title="Mayúsculas"
          />
          <SwitchInput
            value={minusculas}
            changeValue={setMinusculas}
            title="Minúsculas"
          />
        </div>

        <div className="flex justify-between pb-3">
          <SwitchInput
            value={numeros}
            changeValue={setNumeros}
            title="Números"
          />
          <SwitchInput
            value={simbolos}
            changeValue={setSimbolos}
            title="Simbolos"
          />
        </div>

        <button
          onClick={generatePassword}
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Generate
        </button>
      </div>

     {copyError && (
  <div className="absolute bottom-5 right-5">
    <p className="bg-red-500 gap-5 justify-between flex p-2 rounded-2xl text-center text-white mt-5 text-sm">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
      <span>Error al copiar contraseña</span>
    </p>
  </div>
)}
    </div>
  );
}

export default PasswordPage