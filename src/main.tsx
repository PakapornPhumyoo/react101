import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Grade from './compornent/Grade'
//import App from './App.tsx'
//import TouchList from './compornent/TodoListHookFrom.tsx'
//import TodoListHookFrom from './compornent/TodoListHookFrom.tsx'


createRoot(document.getElementById('root')!).render(

  <StrictMode>
    {/* <App /> */}
    {/* <TouchList /> */}
    {/*<TodoListHookFrom />*/}
    <Grade /> 
  </StrictMode>
)
