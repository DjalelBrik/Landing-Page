import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Box from "./component/boxesPage"
import Footer from './component/footer'
import Header from './component/Header'
import Container from "./component/container"
import Workflow from './component/workflow'

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <Header/>
        <Container/>
        <Workflow/>
        <Footer/>
  </StrictMode>,
)
