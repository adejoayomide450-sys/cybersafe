// SECTION ARCHITECTURE ROUTER CONTROLS
const tabs = {
    gen: { btn: document.getElementById('tabBtnGen'), sec: document.getElementById('sectionGen') },
    audit: { btn: document.getElementById('tabBtnAudit'), sec: document.getElementById('sectionAudit') },
    crypto: { btn: document.getElementById('tabBtnCrypto'), sec: document.getElementById('sectionCrypto') },
    donate: { btn: document.getElementById('tabBtnDonate'), sec: document.getElementById('sectionDonate') }
};

Object.keys(tabs).forEach(key => {
    if (tabs[key].btn && tabs[key].sec) {
        tabs[key].btn.addEventListener('click', () => {
            Object.keys(tabs).forEach(k => {
                if (tabs[k].btn && tabs[k].sec) {
                    tabs[k].btn.classList.remove('active');
                    tabs[k].sec.classList.remove('active');
                }
            });
            tabs[key].btn.classList.add('active');
            tabs[key].sec.classList.add('active');
        });
    }
});

// CORE 1: PASSWORD GENERATOR ENGINE
const passwordOutput = document.getElementById('passwordOutput');
const copyBtn = document.getElementById('copyBtn');
const lengthSlider = document.getElementById('lengthSlider');
const lengthVal = document.getElementById('lengthVal');
const includeUppercase = document.getElementById('includeUppercase');
const includeLowercase = document.getElementById('includeLowercase');
const includeNumbers = document.getElementById('includeNumbers');
const includeSymbols = document.getElementById('includeSymbols');
const generateBtn = document.getElementById('generateBtn');
const strengthMeter = document.querySelector('.strength-meter');
const strengthText = document.getElementById('strengthText');
const modeRandom = document.getElementById('modeRandom');
const modePhrase = document.getElementById('modePhrase');

let currentMode = 'random';
const wordList = ["cyber", "quantum", "breeze", "beacon", "crypto", "matrix", "shield", "orbit", "vortex", "alpha", "omega", "cobalt", "fusion", "vector"];

if (modeRandom) modeRandom.addEventListener('click', () => { currentMode = 'random'; modeRandom.classList.add('active'); if(modePhrase) modePhrase.classList.remove('active'); triggerGeneration(); });
if (modePhrase) modePhrase.addEventListener('click', () => { currentMode = 'phrase'; modePhrase.classList.add('active'); if(modeRandom) modeRandom.classList.remove('active'); triggerGeneration(); });
if (lengthSlider && lengthVal) lengthSlider.addEventListener('input', (e) => lengthVal.textContent = e.target.value);

function triggerGeneration() {
    if (!passwordOutput || !lengthSlider) return;
    let result = '';
    const length = parseInt(lengthSlider.value);
    if (currentMode === 'random') {
        let pool = '';
        if (includeUppercase && includeUppercase.checked) pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (includeLowercase && includeLowercase.checked) pool += 'abcdefghijklmnopqrstuvwxyz';
        if (includeNumbers && includeNumbers.checked) pool += '0123456789';
        if (includeSymbols && includeSymbols.checked) pool += '!@#$%^&*()_+-=';
        if (!pool) pool = 'abcdefghijklmnopqrstuvwxyz';
        for (let i = 0; i < length; i++) result += pool.charAt(Math.floor(Math.random() * pool.length));
    } else {
        let phrases = [];
        for(let i=0; i<4; i++) phrases.push(wordList[Math.floor(Math.random() * wordList.length)]);
        result = phrases.join('-');
    }
    passwordOutput.textContent = result;
    updateStrength(result);
}

function updateStrength(pwd) {
    if (!strengthMeter || !strengthText) return;
    let score = pwd.length > 10 ? 'strong' : 'weak';
    strengthMeter.className = `strength-meter ${score}`;
    strengthText.textContent = `Strength: ${score.toUpperCase()}`;
}

if (generateBtn) generateBtn.addEventListener('click', triggerGeneration);
if (copyBtn) copyBtn.addEventListener('click', () => {
    if (passwordOutput) navigator.clipboard.writeText(passwordOutput.textContent);
});

// CORE 2: VULNERABILITY AUDITOR ENGINE
const auditInput = document.getElementById('auditInput');
const metricTime = document.getElementById('metricTime');
const metricEntropy = document.getElementById('metricEntropy');
const auditWarnings = document.getElementById('auditWarnings');

if (auditInput) {
    auditInput.addEventListener('input', (e) => {
        const pwd = e.target.value;
        if (!pwd) {
            if (metricTime) metricTime.textContent = "0 Seconds";
            if (metricEntropy) metricEntropy.textContent = "0 bits";
            if (auditWarnings) auditWarnings.innerHTML = "<li>Enter a password to initiate vulnerability diagnostics.</li>";
            return;
        }

        let poolSize = 0;
        let gaps = [];
        if (/[a-z]/.test(pwd)) poolSize += 26; else gaps.push("Missing lowercase letters");
        if (/[A-Z]/.test(pwd)) poolSize += 26; else gaps.push("Missing uppercase letters");
        if (/[0-9]/.test(pwd)) poolSize += 10; else gaps.push("Missing numbers");
        if (/[^A-Za-z0-9]/.test(pwd)) poolSize += 15; else gaps.push("Missing symbols");

        const entropy = Math.floor(pwd.length * Math.log2(poolSize || 1));
        if (metricEntropy) metricEntropy.textContent = `${entropy} bits`;

        if (metricTime) {
            if (entropy < 30) { metricTime.textContent = "Instantly"; }
            else if (entropy < 50) { metricTime.textContent = "A few minutes"; }
            else if (entropy < 70) { metricTime.textContent = "Several Months"; }
            else { metricTime.textContent = "Thousands of Years"; }
        }

        if (auditWarnings) {
            auditWarnings.innerHTML = "";
            if (gaps.length === 0 && pwd.length >= 12) {
                auditWarnings.innerHTML = "<li class='pass'>✓ Excellent structural security design! No common flaws detected.</li>";
            } else {
                if (pwd.length < 12) gaps.push("Password length is too short (Minimum 12 characters recommended)");
                gaps.forEach(gap => {
                    auditWarnings.innerHTML += `<li class='fail'>⚠ ${gap}</li>`;
                });
            }
        }
    });
}

// CORE 3: LOCAL REVERSIBLE TEXT CIPHER CRYPT ENGINE
const cryptoText = document.getElementById('cryptoText');
const cryptoKey = document.getElementById('cryptoKey');
const cryptoResult = document.getElementById('cryptoResult');
const btnEncrypt = document.getElementById('btnEncrypt');
const btnDecrypt = document.getElementById('btnDecrypt');

function processXOR(text, key) {
    if (!key) return text;
    let output = '';
    for (let i = 0; i < text.length; i++) {
        let charCode = text.charCodeAt(i) ^ key.charCodeAt(i % key.length);
        output += String.fromCharCode(charCode);
    }
    return output;
}

if (btnEncrypt) {
    btnEncrypt.addEventListener('click', () => {
        if (!cryptoText || !cryptoKey || !cryptoResult) return;
        const rawText = cryptoText.value;
        const key = cryptoKey.value;
        if (!rawText) return;
        const encrypted = processXOR(rawText, key);
        cryptoResult.value = btoa(unescape(encodeURIComponent(encrypted)));
    });
}

if (btnDecrypt) {
    btnDecrypt.addEventListener('click', () => {
        if (!cryptoText || !cryptoKey || !cryptoResult) return;
        const base64Text = cryptoText.value;
        const key = cryptoKey.value;
        if (!base64Text) return;
        try {
            const decodedXOR = decodeURIComponent(escape(atob(base64Text)));
            cryptoResult.value = processXOR(decodedXOR, key);
        } catch(err) {
            cryptoResult.value = "Error: Invalid encoded string or wrong structural character format.";
        }
    });
}

// CORE 4: DYNAMIC REWARD DONATION ENGINE
const donateAmount = document.getElementById('donateAmount');
const donateVal = document.getElementById('donateVal');
const rewardRank = document.getElementById('rewardRank');

if (donateAmount) {
    donateAmount.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        if (donateVal) donateVal.textContent = val;

        if (rewardRank) {
            if (val < 10) {
                rewardRank.textContent = "🛡️ Cyber Guardian";
            } else if (val < 25) {
                rewardRank.textContent = "⚡ Encryption Elite";
            } else if (val < 45) {
                rewardRank.textContent = "🧬 Quantum Overlord";
            } else {
                rewardRank.textContent = "👑 Mythic Cyber Deity";
            }
        }
    });
}

// SECURE BANK TRANSFER VALUE COPYING PROCESSOR
window.copyBankDetails = function(id, btn) {
    const inputField = document.getElementById(id);
    if (!inputField) return;
    
    navigator.clipboard.writeText(inputField.value);
    btn.textContent = "Copied!";
    btn.style.background = "#10b981"; 
    
    setTimeout(() => {
        btn.textContent = "Copy";
        btn.style.background = "var(--primary)"; 
    }, 2000);
};

// Initialization Configuration
triggerGeneration();
