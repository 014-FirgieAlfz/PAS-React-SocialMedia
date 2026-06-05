import { useState } from "react";
import './Usercard.css';
import likeicone from './assets/likeKosong.png';
import likeicon from './assets/likeIsi.png';
import foll from './assets/foll.png';
import followed from './assets/followed.png';
import pic from './assets/whatsThat.png'

function UserCard({ user }) {
  const [liked, setLiked] = useState(false);
  const [follow, setFoll] = useState(false);

  return (
    <div id='space'>
      <div id='pemisahbtnreel'>
        <div id='sid'>
          <div className="isiconten">
              <p id="ab">Content</p>
              <img id="abc" src={pic} alt="" />
          </div>
          <div id='identyty'>
            <hr/>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>@{user.username}</p>
          </div>
        </div>

        <div id='btndiv'>
          <button id="btnlike"
            className={liked ? "liked" : ""}
            onClick={() => setLiked(!liked)}
          >
            {liked ? <img src={likeicon} alt="" /> : <img src={likeicone} />} 
          </button>

          <button id="btnfol"
            className={follow ? "follow" : ""}
            onClick={() => setFoll(!follow)}
          >
            {follow ? <img id="lif" src={followed} alt="" /> : <img id="lif" src={foll} />}  
          </button>

        </div>
      </div>
    </div>
  );
}

export default UserCard;