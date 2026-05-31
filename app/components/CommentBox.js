"use client";

import { useState } from "react";

export default function CommentBox() {

  const [comment,setComment]=useState("");
  const [comments,setComments]=useState([
    {
      user:"Rahul",
      text:"This community is awesome 🚀",
      votes:5,
    },
    {
      user:"Ankit",
      text:"I love this Reddit clone 🔥",
      votes:2,
    },
  ]);

  const [karma,setKarma]=useState(0);

  // ADD COMMENT

  function addComment(){

    if(comment==="") return;

    const newComment = {
      user:"Omkar",
      text:comment,
      votes:0,
    };

    setComments([newComment,...comments]);

    setComment("");

    setKarma(karma + 1);
  }

  // UPVOTE

  function upvote(index){

    const updated = [...comments];

    updated[index].votes += 1;

    setComments(updated);

    setKarma(karma + 1);
  }

  // DOWNVOTE

  function downvote(index){

    const updated = [...comments];

    updated[index].votes -= 1;

    setComments(updated);

    setKarma(karma - 1);
  }

  // REPLY

  function replyUser(user){
    alert("Replying to " + user);
  }

  return (
    <div style={{marginTop:"20px"}}>

      

      {/* COMMENT INPUT */}

      <textarea
        value={comment}
        onChange={(e)=>setComment(e.target.value)}
        placeholder="Write comment..."
        style={{
          width:"100%",
          padding:"10px",
          borderRadius:"10px",
          background:"#272729",
          color:"white",
          border:"none",
        }}
      />

      <button
        onClick={addComment}
        style={{
          marginTop:"10px",
          padding:"10px 20px",
          borderRadius:"20px",
          border:"none",
          background:"#ff4500",
          color:"white",
          cursor:"pointer",
        }}
      >
        Submit Comment
      </button>

      {/* COMMENT LIST */}

      {comments.map((item,index)=>(

        <div
          key={index}
          style={{
            background:"#222",
            padding:"15px",
            marginTop:"15px",
            borderRadius:"10px",
          }}
        >

          {/* USER */}

          <h4 style={{margin:0}}>
            u/{item.user}
          </h4>

          {/* COMMENT */}

          <p style={{marginTop:"10px"}}>
            {item.text}
          </p>

          {/* ACTION BUTTONS */}

          <div
            style={{
              display:"flex",
              gap:"10px",
              marginTop:"10px",
            }}
          >

            <button
              onClick={()=>upvote(index)}
            >
              ⬆️ {item.votes}
            </button>

            <button
              onClick={()=>downvote(index)}
            >
              ⬇️
            </button>

            <button
              onClick={()=>replyUser(item.user)}
            >
              Reply
            </button>

          </div>

        </div>

      ))}

    </div>
  );
}