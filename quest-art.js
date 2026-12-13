const questArt = {
  hero: `
    <svg class="quest-art-svg" viewBox="0 0 260 260" role="img" aria-label="A cheerful forest dog wizard">
      <g stroke="#292746" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <path fill="#292746" d="M75 82C38 72 29 94 42 122c9 20 30 23 48 10z"/>
        <path fill="#292746" d="M187 83c35-13 48 8 39 38-7 22-29 28-48 18z"/>
        <path fill="#78B86B" d="M80 130c-28 15-38 61-20 92 19 30 116 31 139-1 20-29 7-78-22-91z"/>
        <path fill="#FFFFFF" d="M72 92c7-41 101-48 119 1 11 31-4 68-32 78-36 13-84-5-91-38-3-15-1-29 4-41z"/>
        <path fill="#4A915A" d="M55 92c16-50 52-73 89-62 31 9 50 31 58 66-43-13-98-14-147-4z"/>
        <path fill="#65A864" d="M83 47c-6-21 13-34 34-23l22 17z"/>
        <path fill="#F2C84B" d="M137 35c13-18 31-19 42-7-10 10-24 18-42 21z"/>
        <circle fill="#292746" stroke="none" cx="105" cy="111" r="7"/>
        <circle fill="#292746" stroke="none" cx="162" cy="111" r="7"/>
        <ellipse fill="#292746" stroke="none" cx="135" cy="133" rx="8" ry="6"/>
        <path fill="none" d="M135 139c-2 8-11 11-18 6m18-6c2 8 11 11 18 6"/>
        <path fill="#F2C84B" d="M114 166l20 16 21-16 12 17-17 42h-31l-17-42z"/>
        <path fill="#FFFFFF" d="M76 174c-18 5-23 27-9 37 9 6 22 1 29-8"/>
        <path fill="#FFFFFF" d="M190 172c19 4 25 25 12 37-8 7-22 3-30-6"/>
        <path fill="none" d="M48 211L78 80"/>
        <path fill="#9A6B45" d="M43 213l9 2L83 81l-10-2z"/>
        <path fill="#59C8E8" d="M75 75l11-18 20 7 2 21-18 12-18-9z"/>
        <path fill="#FFFFFF" stroke="none" opacity=".8" d="M89 64l7 3-12 17-4-4z"/>
      </g>
    </svg>`,
  dragon: `
    <svg class="quest-art-svg" viewBox="0 0 300 260" role="img" aria-label="A theatrical purple dragon">
      <g stroke="#292746" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <path fill="#F2C84B" d="M83 70L56 35l43 17zm129 2l31-35-47 15z"/>
        <path fill="#8858B8" d="M90 95C58 79 31 94 21 128c26-10 47-5 65 15zm119 0c34-16 61-1 70 33-25-10-47-5-65 15z"/>
        <path fill="#7246A3" d="M73 109c8-57 122-68 150 1 13 32 7 80-21 111-30 34-102 29-130-7-24-31-12-75 1-105z"/>
        <path fill="#A66CCB" d="M95 81c-2-29 18-52 45-52 28 0 51 24 48 55z"/>
        <path fill="#F49B73" d="M108 132c7-18 54-22 69-2 17 23 10 70-22 84-26 11-57-10-59-41-1-16 4-29 12-41z"/>
        <circle fill="#FFFFFF" cx="112" cy="105" r="15"/>
        <circle fill="#FFFFFF" cx="169" cy="105" r="15"/>
        <circle fill="#292746" stroke="none" cx="116" cy="108" r="7"/>
        <circle fill="#292746" stroke="none" cx="165" cy="108" r="7"/>
        <path fill="#7246A3" d="M105 128c11-12 61-12 72 2-7 27-57 28-72-2z"/>
        <path fill="#FFFFFF" d="M119 130l8 13 7-14m19 1l8 13 6-14"/>
        <path fill="none" d="M122 163c12 7 26 7 38 0"/>
        <path fill="#F2C84B" d="M91 87L76 60l32 13zm99-1l18-27-35 15z"/>
        <path fill="#7246A3" d="M75 202c-26 2-41 20-42 40 22-10 43-8 59 1zm128 0c27 2 42 20 43 40-23-10-44-8-60 1z"/>
        <path fill="none" d="M211 191c41 11 53 38 36 58"/>
      </g>
    </svg>`,
  parcel: `
    <svg class="quest-art-svg" viewBox="0 0 240 200" role="img" aria-label="A magical delivery parcel">
      <g stroke="#292746" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
        <path fill="#D99B5E" d="M41 69l78-39 80 38-3 91-78 31-77-32z"/>
        <path fill="#F0B774" d="M41 69l77 36 81-37-80-38z"/>
        <path fill="none" d="M118 105v85"/>
        <path fill="#F2C84B" d="M98 41h40l7 61-28 12-27-13z"/>
        <path fill="#FFFFFF" d="M63 104l39 18v35l-39-17z"/>
        <path fill="#78B86B" d="M111 23c-9-18 6-28 20-15-1 11-8 20-20 15zm13 1c9-18 28-17 28 3-9 8-19 8-28-3z"/>
      </g>
      <g fill="#FFF6C7">
        <circle cx="27" cy="43" r="5"/><circle cx="209" cy="35" r="7"/><circle cx="217" cy="113" r="4"/>
      </g>
    </svg>`,
  letter: `
  <svg class="quest-art-svg" viewBox="0 0 240 190" role="img" aria-label="A letter sealed with a heart" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="envelope-clip">
      <rect x="30" y="35" width="180" height="120" rx="12" />
    </clipPath>
  </defs>

  <g stroke="#292746" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    
    <rect fill="#FFF8DE" x="30" y="35" width="180" height="120" rx="12" />

    
    <g clip-path="url(#envelope-clip)">
      
      <path fill="none" d="M32 153 L98 92 M208 153 L142 92" />
      
      <path fill="#F0E2B6" d="M30 35 L120 108 L210 35 Z" />
    </g>

    
    <rect fill="none" x="30" y="35" width="180" height="120" rx="12" />

    
    <path fill="#E96D68" d="M120 86 c-22-16 -36 12 0 35 c36-23 22-51 0-35 z" />
  </g>
</svg>`,
openLetter: `
<svg class="quest-art-svg" viewBox="0 0 240 240" role="img" aria-label="An open letter with a heart" xmlns="http://www.w3.org/2000/svg">
  <defs>
    
    <clipPath id="envelope-body-clip">
      <rect x="30" y="85" width="180" height="120" rx="12" />
    </clipPath>
    
    <clipPath id="letter-top-clip">
      <rect x="30" y="0" width="180" height="90" />
    </clipPath>
  </defs>

  <g stroke="#292746" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    
    <path fill="#F0E2B6" d="M31 92 L113 18 Q120 12 127 18 L209 92 Z" />

    
    <rect fill="#E5D39E" x="30" y="85" width="180" height="120" rx="12" />

    
    <g clip-path="url(#letter-top-clip)">
      <rect fill="#FFFFFF" x="50" y="42" width="140" height="120" rx="8" />
    </g>

    
    <g clip-path="url(#envelope-body-clip)">
      
      <rect fill="#FFFFFF" x="50" y="42" width="140" height="120" rx="8" />
      
      <path fill="#FFF8DE" d="M30 85 L105 148 L30 205 Z" />
      <path fill="#FFF8DE" d="M210 85 L135 148 L210 205 Z" />
      
      <path fill="#FFF8DE" d="M30 205 L102 142 Q120 128 138 142 L210 205 Z" />
    </g>

    
    <rect fill="none" x="30" y="85" width="180" height="120" rx="12" />

    
    <path fill="#E96D68" d="M120 76 c-20-14 -33 11 0 32 c33-21 20-46 0-32 z" />
  </g>
</svg>`
};

function renderQuestArt() {
  document.querySelectorAll("[data-art]").forEach(element => {
    const template = questArt[element.dataset.art];
    if (template) element.innerHTML = template;
  });

  const shell = document.querySelector(".quest-shell");
  if (!shell || shell.querySelector(".quest-hud")) return;

  const currentStep = Number(document.body.dataset.step || 0);
  const labels = ["Quest", "Order", "Living", "Dragon", "Battle", "Prize", "Home"];
  const progress = labels.map((label, index) => {
    const state = index < currentStep ? "done" : index === currentStep ? "current" : "";
    return `<span class="route-node ${state}" aria-label="${label}"></span>`;
  }).join("");

  const hud = document.createElement("header");
  hud.className = "quest-hud";
  hud.innerHTML = `
    <div class="quest-brand">
      <span class="quest-crest">VQ</span>
      <span><strong>Victoria Quest</strong><small>Forest Delivery Guild</small></span>
    </div>
    <div class="quest-route" aria-label="Quest progress">${progress}</div>`;
  shell.prepend(hud);
}

renderQuestArt();
