import { useEffect, useState } from "react";
import axios from "axios";

function Teams(){
    const[teams,setTeams]=useState([]);

    useEffect(()=>{
        axios.get("https://localhost:7090/api/Trainers")
        .then(res=>
            {
            setTeams(res.data);
           // console.log(res.data);
        })
        .catch(err=>{
            console.log(err);
        });
    },[]);

    return(
        <>

        <h2>Teams </h2>
        {
            teams.map((t)=>(
                <p key={t.id}>{t.name} - {t.mobile}</p>
            ))
        
        }
        </>

    );


}
export default Teams;