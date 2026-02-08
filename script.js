import React from "react";
import ReactDOM from 'react-dom/client'
import Header from "./src/component/header";
import Body from "./src/component/body";


function GithubProfile(){
    return(
        <>
            <Header/>
            
            <Body/>


        </>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<GithubProfile/>);