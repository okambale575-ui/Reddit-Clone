"use client";

import VoteButtons from "./VoteButtons";
import CommentBox from "./CommentBox";

export default function PostCard() {
  return (
    <div
      style={{
        background:"#1a1a1b",
        marginBottom:"20px",
        borderRadius:"10px",
        padding:"20px",
        display:"flex",
        gap:"20px",
      }}
    >

      <VoteButtons />

      <div style={{flex:1}}>
        <h2>My First Reddit Post </h2>

        <p>
          Welcome to O-Reddit clone project.
        </p>

        <CommentBox />
      </div>

    </div>
  );
}