import styled from "styled-components"

const Container = styled.div`
display:flex;
flex-direction: column;
height:100%;
flex: 0.8; 
`;
const ProfileInfoDiv = styled.div`
display:flex;
flex-direction : row;
background : #ededed;
padding:15px;
`;
const ProfileImage = styled.div`
width:40px;
height:40px;
border-radius:50%;
`;
const SearchBox = styled.div`
background: #f6f6f6;
padding: 10px;
`;
const SearchContainer = styled.div`
display: flex;
flex-direction: row;
background: white;
border-radius: 16px;
width: 100%;
padding: 20px 0px;
`;
const SearchIcon = styled.img`
width : 28px;
height: 28px;
padding-left:10px;
`;
const SearchInput = styled.input`
width:100%;
outline: none;
border: none;
padding-left: 10px;
font-size: 17px;
`;
const ContactItem = styled.div`
display:flex;
flex-direction: row;
width:100%;
border-bottom : 1px solid #f2f2f2;
background: white;
cursor: pointer;
`;
const ContactComponent = () =>{
    return<ContactItem></ContactItem>
}
function ContactListComponent() {
  return<Container>
            <ProfileInfoDiv>
                <ProfileImage src="/profile/pp1.png"/>
            </ProfileInfoDiv>
            <SearchBox>
                <SearchContainer>
                    <SearchIcon src="/search-icon.svg"/>
                    <SearchInput placeholder="Search or start new chat"/>                
                </SearchContainer>
            </SearchBox>
            <ContactComponent/>
        </Container>
}

export default ContactListComponent