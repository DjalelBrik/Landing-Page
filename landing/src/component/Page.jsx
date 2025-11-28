import Footer from './footer'
import Header from './Header'
import Box from "./boxesPage"
import Container from "./container"
import Workflow from './workflow'
import "./page.css"
export default function Page(){
    return(<div className='page'>
<Header></Header>
<Container></Container>
<Box></Box>
<Workflow></Workflow>
 <Footer></Footer>
   </div> );


}