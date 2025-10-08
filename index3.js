const all_chars = [
  'a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z',
  'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
  '0','1','2','3','4','5','6','7','8','9','#','@'
];
const prefix= "Tanish"; 

document.addEventListener('DOMContentLoaded', function() {
  const generateBtn = document.getElementById("generate-btn");
  const option1 = document.getElementById("option1");
  const option2 = document.getElementById("option2");
  const allpass = document.getElementById("allpass");
  const deletebtn = document.getElementById("delete-btn");

  let savedPasswords = JSON.parse(localStorage.getItem("savedPasswords")) || [];
  savedPasswords.forEach(entry => {
    const p = document.createElement("p");
    p.textContent = `${entry.password} — ${entry.site}`;
    allpass.appendChild(p);
  });

  generateBtn.addEventListener("click", generatePasswords);
  option1.addEventListener("click", () => copypass('option1'));
  option2.addEventListener("click", () => copypass('option2'));
  deletebtn.addEventListener("dblclick", function() {
    localStorage.clear();
    allpass.innerHTML = "";
  });
});

function generatePasswords() {
  document.getElementById("option1").textContent = generatePass();
  document.getElementById("option2").textContent = generatePass();
}

function generatePass() {
  let pass = prefix;
  for (let i = 0; i < 6; i++) {
    pass += all_chars[Math.floor(Math.random() * all_chars.length)];
  }
  return pass;
}

function copypass(id) {
  const passwordText = document.getElementById(id).textContent;
  navigator.clipboard.writeText(passwordText);

  const allpass = document.getElementById("allpass");
  const p = document.createElement("p");

  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    const site = tabs[0].url;
    p.textContent = `${passwordText} — ${site}`;
    allpass.appendChild(p);

    let savedPasswords = JSON.parse(localStorage.getItem("savedPasswords")) || [];
    savedPasswords.push({ password: passwordText, site });
    localStorage.setItem("savedPasswords", JSON.stringify(savedPasswords));
  });
}
