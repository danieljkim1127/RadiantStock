const leaguePlayers = [
  {
    name: `Hwang`,
    image: "./images/hwang.JPG",
    score: 1.5,
    prevScore: 1.6,
    description: "Cherished his freedom from dylan for one game"
  },
  {
    name: `INTING HOMO`,
    image: "./images/jyp.jpg",
    score: 1.8,
    prevScore: 2.7,
    winstreak: 6,
    motm: true,
    description: "Why did no one ban lee sin"
  },
  {
    name: `Josh`,
    image: "./images/josh.JPG",
    score: 1.9,
    prevScore: 1.2,
    description: "Bad game or bad player draft?"
  },
  {
    name: `Robert`,
    image: "./images/robertgood.jpg",
    score: 2.9,
    prevScore: 1.7,
    description: "Gets banned out and can't play other roles or champs"
  },
  {
    name: `Noah`,
    image: "./images/Noah.png",
    score: 3.1,
    prevScore: 2.4,
    description: "Realizes he's been stat padding off Dylan this entire time"
  },
  {
    name: `Jared`,
    image: "./images/jared3.jpg",
    score: 3.3,
    description: "Avoiding customs to preserve his ranking"
  },
  {
    name: `Ubuditcher`,
    image: "./images/gino.jpg",
    score: 3.5,
    prevScore: 3.7,
    inForm: true,
    description: "Played all games off role and did well"
  },
  {
    name: `Matt`,
    image: "./images/matt.JPG",
    score: 4.7,
    prevScore: 5.2,
    winstreak: 3,
    description: "Solid performance but not nearly enough to justify being in top 5"
  },
  {
    name: `Junsoo`,
    image: "./images/junsoo.jpeg",
    score: 4.9,
    prevScore: 5.3,
    description: "Did very well but threw a little bit the last game"
  },
  {
    name: `Dank`,
    image: "./images/dank.jpeg",
    score: 5.1,
    prevScore: 5.4,
    winstreak: 4,
    description: "Winstreak broken by JL"
  },
  {
    name: `Caesar`,
    image: "./images/shatzgood.PNG",
    score: 5.7,
    prevScore: 7.1,
    inForm: true,
    description: "Continues to dominate in the support role"
  },
  {
    name: `JBL`,
    image: "./images/boomer.jpeg",
    score: 6.4,
    prevScore: 6.4,
    description: "Went support, unnoteworthy performance"
  },
  {
    name: `Eugene`,
    image: "./images/eugene.JPG",
    score: 7.3,
    description: "If you're reading this: get back to studying"
  },
  {
    name: `Ronen`,
    image: "./images/ron.JPG",
    score: 7.8,
    prevScore: 7.5,
    description: "Did not have a fun time"
  },
  {
    name: `Ethan`,
    image: "./images/ethanbad.JPEG",
    score: 8.1,
    prevScore: 8.3,
    description: "Amumu keeping his stock afloat"
  },
  {
    name: `Dylan`,
    image: "./images/dylan-league.png",
    score: 9.8,
    prevScore: 9.6,
    description: "Im sorry little one"
  },
];

// Keep this list ordered by score (lowest = best) - the page also sorts it
// automatically, so a player out of place here still displays correctly.
const basketballPlayers = [
  {
    name: `JW`,
    image: "./images/JW.png",
    score: 1.5,
    description: "Good shooter but hasn't played in awhile I imagine"
  },
  {
    name: `Michael`,
    image: "./images/Mike.png",
    score: 1.9,
    description: "Would be higher if it wasn't for his knee injury"
  },
  {
    name: `Jacob`,
    image: "./images/Jacob.png",
    score: 2.3,
    description: "Tall and solid"
  },
  {
    name: `Hwang`,
    image: "./images/hwang.JPG",
    score: 3.1,
    description: "He can drive but he can't shoot"
  },
  {
    name: `Shatz`,
    image: "./images/shatzgood.PNG",
    score: 4.1,
    description: "Good rebound and drives but also can't shoot"
  },
  {
    name: `Matt`,
    image: "./images/matt.JPG",
    score: 4.9,
    description: "Skilled but low effort"
  },
  {
    name: `JBL`,
    image: "./images/boomer.jpeg",
    score: 5.6,
    description: "Super skilled but 0 effort and no meat on his bones"
  },
  {
    name: `Dank`,
    image: "./images/dank.jpeg",
    score: 7.7,
    description: "3 and D"
  },
  {
    name: `Eugene`,
    image: "./images/eugene.JPG",
    score: 7.9,
    description: "Big body"
  },
  {
    name: `Ethan`,
    image: "./images/ethanbad.JPEG",
    score: 8.0,
    description: "Good for boards"
  },
  {
    name: `JL`,
    image: "./images/jl.JPG",
    score: 8.6,
    description: "Yuki Kawamura without the skill"
  },
];

const rankings = {
  league: leaguePlayers,
  basketball: basketballPlayers,
};

// Maps a player's raw score (lower = better) onto a 40-100 "OVR" rating
// (higher = better) on a fixed scale: score 1 -> 100, score 10 -> 40.
// Fixed (not relative to the current roster) so a player's OVR doesn't
// shift just because someone else's score changes.
function convertToOvr(score) {
  const ratio = (score - 1) / (10 - 1);
  return Math.round(100 - ratio * 60);
}

function getTier(ovr) {
  if (ovr >= 90) return "white";
  if (ovr >= 80) return "gold";
  if (ovr >= 60) return "silver";
  return "bronze";
}

function renderLeaderboard(players) {
  const container = document.getElementById("players-container");
  container.innerHTML = "";

  // Always display best (lowest score) first, regardless of list order.
  [...players].sort((a, b) => a.score - b.score).forEach(player => {
    const ovr = convertToOvr(player.score);
    const tier = getTier(ovr);

    const card = document.createElement("div");
    card.className = `player-card tier-${tier}`;
    if (player.inForm) card.classList.add("in-form");
    if (player.motm) card.classList.add("motm");
    if (player.rusty) card.classList.add("rusty");
    if (player.winstreak) card.classList.add("winstreak");

    // Movement since the last update: a lower score is better, so a drop
    // in score (e.g. 3.8 -> 2.4) is a positive/"up" change. Set a player's
    // prevScore to their old score when you update their score, and this
    // computes and displays the diff automatically.
    let changeHtml = "";
    if (player.prevScore != null) {
      const change = Math.round((player.prevScore - player.score) * 10) / 10;
      if (change > 0) {
        changeHtml = `<span class="change up">&#8593; +${change}</span>`;
      } else if (change < 0) {
        changeHtml = `<span class="change down">&#8595; ${change}</span>`;
      }
    }

    // Only one corner tag per card - whichever status is actually driving
    // the card's background/border wins, so the label never mismatches it.
    let statusTag = "";
    if (player.rusty) {
      statusTag = `<span class="status-tag rusty-tag" title="Hasn't played in a while - rank may be inaccurate">Rusty</span>`;
    } else if (player.motm) {
      statusTag = `<span class="status-tag motm-tag" title="Man of the Match - most recent customs">MOTM</span>`;
    } else if (player.inForm) {
      statusTag = `<span class="status-tag in-form-tag" title="In form - on a hot streak">In Form</span>`;
    }

    // Win streak is a separate, stackable chip (not part of the one-tag
    // priority above) - a player can be rusty/motm/in-form AND on a streak
    // at the same time, so it normally sits in its own slot under the main
    // tag. If there's no main tag, it moves up into that top slot instead
    // of leaving it empty.
    const streakTag = player.winstreak
      ? `<span class="status-tag winstreak-tag${statusTag ? "" : " winstreak-solo"}" title="${player.winstreak} game win streak">&#128293; Winstreak ${player.winstreak}</span>`
      : "";

    card.innerHTML = `
      ${statusTag}
      ${streakTag}
      <div class="rank-badge">${player.score}</div>
      <img src="${player.image}" alt="${player.name}" />
      <div class="card-body">
        <h3>${player.name}</h3>
        <p class="score-line"><span class="score">OVR ${ovr}</span></p>
        <p class="description">${player.description}</p>
      </div>
    `;

    // The change indicator sits outside the card, to its left, rather than
    // inside the rank-badge - keeps it visibly separate from the card's own
    // score/OVR instead of reading as part of either number.
    const row = document.createElement("div");
    row.className = "player-row";
    row.innerHTML = `<div class="rank-change">${changeHtml}</div>`;
    row.appendChild(card);

    container.appendChild(row);
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function showValorantDiscontinued() {
  showToast("Valorant rankings have been discontinued.");
}

// Switches the visible ranking. The choice is kept in the URL hash
// (e.g. #basketball) so a link can open straight to a specific sport.
function showRanking(sport) {
  if (!rankings[sport]) sport = "league";

  document.querySelectorAll(".tab[data-sport]").forEach(tab => {
    const isActive = tab.dataset.sport === sport;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-pressed", isActive);
  });

  renderLeaderboard(rankings[sport]);

  if (location.hash.slice(1) !== sport) {
    history.replaceState(null, "", `#${sport}`);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab[data-sport]").forEach(tab => {
    tab.addEventListener("click", () => showRanking(tab.dataset.sport));
  });
  showRanking(location.hash.slice(1));
});

window.addEventListener("hashchange", () => showRanking(location.hash.slice(1)));
