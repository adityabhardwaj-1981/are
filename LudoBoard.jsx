import {useState} from "react" ;
export default function LudoBoard(){
    let[moves,setMoves]=useState({blue:0,red:0,yellow:0,green:0});
     let [arr,SetArr]=useState(["no moves"]);

    let updateBlue=()=>{
      //  setMoves((preMoves)=>{
        //    return{...preMoves,blue: preMoves.blue+1};
        //});
        
        SetArr(...arr,"Blue moved");
        console.log(arr);
    };
    let updateyellow=()=>{
        setMoves((prevMoves)=>{
            return{...prevMoves,yellow: prevMoves.yellow+1};
        });
    };
    let updategreen=()=>{
        setMoves((prevMoves)=>{
            return{...prevMoves,green: prevMoves.green+1};
        });
    };
    let updatered=()=>{
        setMoves((prevMoves)=>{
            return{...prevMoves,red: prevMoves.red+1};
        });
    };

    return(
        <div>
            <p>Game Begins!</p>
            <p>{arr}</p>
            <div className="board"> </div>
            <h3>Blue Moves={moves.blue}</h3>
            <button style={{backgroundColor:"blue",color:"white"}} onClick={updateBlue}>Blue Move</button>
            <h3>Yellow Moves={moves.yellow}</h3>
            <button style={{backgroundColor:"yellow",color:"black"}} onClick={updateyellow}>Yellow Move</button>
            <p>Green moves={moves.green}</p>
            <button style ={{backgroundColor:"green",color:"white"}} onClick={updategreen}>green move</button>
            <p>Red moves={moves.red}</p>
            <button style ={{backgroundColor:"red",color:"black"}} onClick={updatered}>red Move</button>

        </div>
    );
}
            