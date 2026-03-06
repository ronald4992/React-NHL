import React, { useState } from "react";
import "./App.css";

const teams = [
{ id:1, name:"Boston Bruins", division:"Atlantic", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/bos.png" },
{ id:2, name:"Buffalo Sabres", division:"Atlantic", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/buf.png" },
{ id:3, name:"Detroit Red Wings", division:"Atlantic", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/det.png" },
{ id:4, name:"Florida Panthers", division:"Atlantic", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/fla.png" },
{ id:5, name:"Montreal Canadiens", division:"Atlantic", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/mtl.png" },
{ id:6, name:"Ottawa Senators", division:"Atlantic", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/ott.png" },
{ id:7, name:"Tampa Bay Lightning", division:"Atlantic", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/tb.png" },
{ id:8, name:"Toronto Maple Leafs", division:"Atlantic", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/tor.png" },

{ id:9, name:"Carolina Hurricanes", division:"Metropolitan", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/car.png" },
{ id:10, name:"Columbus Blue Jackets", division:"Metropolitan", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/cbj.png" },
{ id:11, name:"New Jersey Devils", division:"Metropolitan", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/nj.png" },
{ id:12, name:"New York Islanders", division:"Metropolitan", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/nyi.png" },
{ id:13, name:"New York Rangers", division:"Metropolitan", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/nyr.png" },
{ id:14, name:"Philadelphia Flyers", division:"Metropolitan", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/phi.png" },
{ id:15, name:"Pittsburgh Penguins", division:"Metropolitan", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/pit.png" },
{ id:16, name:"Washington Capitals", division:"Metropolitan", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/wsh.png" },

{ id:17, name:"Chicago Blackhawks", division:"Central", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/chi.png" },
{ id:18, name:"Colorado Avalanche", division:"Central", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/col.png" },
{ id:19, name:"Dallas Stars", division:"Central", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/dal.png" },
{ id:20, name:"Minnesota Wild", division:"Central", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/min.png" },
{ id:21, name:"Nashville Predators", division:"Central", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/nsh.png" },
{ id:22, name:"St. Louis Blues", division:"Central", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/stl.png" },
{ id:23, name:"Utah Hockey Club", division:"Central", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/uta.png" },
{ id:24, name:"Winnipeg Jets", division:"Central", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/wpg.png" },

{ id:25, name:"Anaheim Ducks", division:"Pacific", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/ana.png" },
{ id:26, name:"Calgary Flames", division:"Pacific", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/cgy.png" },
{ id:27, name:"Edmonton Oilers", division:"Pacific", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/edm.png" },
{ id:28, name:"Los Angeles Kings", division:"Pacific", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/la.png" },
{ id:29, name:"San Jose Sharks", division:"Pacific", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/sj.png" },
{ id:30, name:"Seattle Kraken", division:"Pacific", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/sea.png" },
{ id:31, name:"Vancouver Canucks", division:"Pacific", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/van.png" },
{ id:32, name:"Vegas Golden Knights", division:"Pacific", logo:"https://a.espncdn.com/i/teamlogos/nhl/500/vgk.png" }
];

function NHLTEAMS(){

const [search,setSearch]=useState("");
const [favorites,setFavorites]=useState([]);

const toggleFavorite=(team)=>{

if(favorites.includes(team)){
setFavorites(favorites.filter(t=>t!==team))
}else{
setFavorites([...favorites,team])
}

};

const filteredTeams = teams.filter(team =>
team.name.toLowerCase().includes(search.toLowerCase())
);

return(

<div className="container">

<h1>🏒 NHL Teams</h1>

<input
className="search"
type="text"
placeholder="Search team..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<div className="teams-grid">

{filteredTeams.map(team=>(

<div key={team.id} className="team-card">

<img src={team.logo} alt={team.name} className="team-logo"/>

<h3>{team.name}</h3>
<p>{team.division} Division</p>

<button
onClick={()=>toggleFavorite(team.name)}
>

{favorites.includes(team.name) ? "⭐ Favorite" : "☆ Add Favorite"}

</button>

</div>

))}

</div>

<div className="favorites">

<h2>⭐ Favorite Teams</h2>

<ul>
{favorites.map((team,index)=>(
<li key={index}>{team}</li>
))}
</ul>

</div>

</div>

);

}

export default NHLTEAMS