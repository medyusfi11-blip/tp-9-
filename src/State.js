import { useState } from "react";


const State = () => {
const [bol,setBol] = useState (false)

    return (
       <>
          <h3 >curent statut : {String(bol)}  </h3>
          <button onClick={()=> setBol( ! bol)}>toggle statut</button>

       </>
    );
};

export default State;