import React from "react";

export default function Bio() {
  return (
    <div className="bio-container">
      <h2>About Vixen Comix!</h2>
      <div className="bio-content">
        <div className="bio-image">
          <img 
            src="/selfportraitsite2026.png" 
            alt="Lucy Rushing - Creator of Vixen Comix" 
          />
        </div>
        <div className="bio-text">
          <p className="indented-paragraph">
            Hi! Lucy Rushing, here! I'm an art hobbyist coming out of Dallas TX, and in 2018, I came up with Vixen Comix, 
            a small comics handle that tells stories about purpose, hope, faith, and mystery. 
            I love creating stories inspired by the artistry coming from fellow creatives at Disney, Don Bluth, Laika Studios, and more.
          </p>
          <p className="indented-paragraph">
            Beyond the drawing board, my favorite things in life are her own faith in God, Winnie the Pooh, and cool colors. 
            When I'm not drawing and painting webcomics, I'm analyzing data, getting toned at the gym, designing websites, 
            and learning the ins and outs of animation for my own future projects. Please enjoy yourself and stay gold! 
          </p>
          <p><i>- Lucy</i></p>
        </div>
      </div>
    </div>
  );
}