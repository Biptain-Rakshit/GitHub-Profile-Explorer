import { useEffect, useState } from "react";

function Body(){
   
    const[profile,setProfile] = useState([]);
    const[numOfProfile,setnumOfProfile] = useState("")
    

    async function getProfileInfo(count){
            let random = Math.floor(Math.random()*20000+1)
            const info = await fetch(`https://api.github.com/users?since=${random}&per_page=${count}`)
            const data = await info.json();
            setProfile(data); 
    }

     useEffect(()=>{
         getProfileInfo(10)
    },[])


    // name search ... 

    async function getProfileByName(uname){
        const response = await fetch(`https://api.github.com/users/${uname}`)
        const dataName = await response.json();
        setsingleuser(dataName)
    }

    return(
      <>
        <div className="inp">
            <input type="text" placeholder="Search no of users" value={numOfProfile} onChange={(e)=>{setnumOfProfile(e.target.value)}}></input>
            <button onClick={()=>getProfileInfo(Number(numOfProfile))}>Search</button>

            {/* <input type="text" placeholder="Enter username" value={name} onChange={(e)=>{setname(e.target.value)}}></input>
            <button onClick={()=>getProfileByName(name)}>Search Name</button> */}
        </div>
       
         
       <div className="card">
            

            {
                profile.map((value)=>{
                  
                    return(
                        
                        <div key={value.id} className="profile">
                            <img src={value.avatar_url}></img>
                            <h2>Name: {value.login}</h2>
                            <a href={value.html_url} target="blank">UserProfile</a>
                        </div>

                    )
                })
            }
        </div>

      </>
    )
}

export default Body;