"use client";

import { useState } from "react";

export default function VoteButtons() {

  const [votes,setVotes]=useState(0);
  const [karma,setKarma]=useState(0);

  function upvote(){
    setVotes(votes + 1);
    setKarma(karma + 1);
  }

  function downvote(){
    setVotes(votes - 1);
    setKarma(karma - 1);
  }

  return (
    <div
      style={{
        display:"flex",
        flexDirection:"column",
        alignItems:"center",
        padding:"10px",
      }}
    >

      <button onClick={upvote}>
        ⬆️
      </button>

      <p>{votes}</p>

      <button onClick={downvote}>
        ⬇️
      </button>

      <p style={{marginTop:"10px"}}>
        Karma: {karma}
      </p>

    </div>
  );
}