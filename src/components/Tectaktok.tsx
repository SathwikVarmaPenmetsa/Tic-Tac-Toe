import { useState } from "react";



const Tectaktok = () => {

    
    const [isXTurn,setIsXTurn] = useState(true) 
    const [bord,setBord] = useState< (null | string)[] >(()=> new Array(9).fill(null))

    function winner(bord:(null | string)[]){
        const winChart = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        ]
        for(let i=0; i<winChart.length;i++){
            const [a,b,c] = winChart[i] ;
    
            if(bord[a]==="X" && bord[b]==="X" && bord[c] === "X"){
                console.log("x is winner");
                return true
            }else if(bord[a]==="O" && bord[b]==="O" && bord[c] === "O"){
                console.log("O is winner");
                return true
            }
        }
        return false
    }
    winner(bord)

    function handelClick(ind:number){
        if(winner(bord)) return
        if(isXTurn){
            setBord(prev=>{
               const next = [...prev]
               next[ind] = "X"
               return next
            })
            setIsXTurn(!isXTurn)
            
        }else{
            setBord(prev=>{
               const next = [...prev]
               next[ind] = "O"
               return next
            })
            setIsXTurn(!isXTurn)
           
        }
       
        
    }

  return (
    <div className="flex flex-col">
      <h1 className="text-4xl font-bold text-center text-white mt-8 mb-8">Tic Tac Toe</h1>
      <div className="flex justify-between items-center w-80 ">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          {!winner(bord) && !bord.includes(null) ? "🤝 It's a Draw!" :
           isXTurn && winner(bord) ? "🎉 O Wins!" : 
           !isXTurn && winner(bord) ? "🎉 X Wins!" : 
           isXTurn ? " X's Turn" : " O's Turn"}
        </h2>
        <button onClick={()=>{
            setBord(new Array(9).fill(null))
            setIsXTurn(true)
        }} >
            Restart
        </button>
      </div>
      <div className="grid grid-cols-3 gap-1 mt-5">
        {bord.map((b,ind)=>{
            return(
                <button key={ind} className="h-25 flex justify-center items-center text-2xl " onClick={()=>handelClick(ind)} disabled={b !== null ? true:false}>{b}</button>
            )
        })}
      </div>
    </div>
  );
};

export default Tectaktok;
