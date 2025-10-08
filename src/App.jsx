//import './App.css'
import styled from "styled-components"
import ContactListComponent from "./components/ContactListComponent"
import ConversationComponent from "./components/ConversationComponent"

const Container = styled.div`
display:flex;
flex-direction: row;
height:100vh;
width: 100vw;
background : #f8f9fb;
padding:0px;
margin:0px;
`
function App() {
  
  return <Container>
    <ContactListComponent/>
    <ConversationComponent/>
  </Container>
}

export default App
