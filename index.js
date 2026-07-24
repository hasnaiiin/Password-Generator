let slider = document.querySelector(".slider")
let trackFill = document.querySelector(".track-fill")
let thumb = document.querySelector(".thumb")
let passwordLength = document.getElementById("password-length")

let upperCaseEl = document.getElementById("uppercase")
let lowerCaseEl = document.getElementById("lowercase")
let numbersEl = document.getElementById("numbers")
let symbolsEl = document.getElementById("symbols")

let generatePasswordEl = document.getElementById("generate-password")
let copyPasswordEl = document.getElementById("copy-password")
const iconRefresh = document.querySelector('#generate-password img')

let suggestionWrapperEl = document.querySelector(".suggestion-wrapper")
let suggestionTextEl = document.querySelector(".suggestion-wrapper p")

function updateSlider() {
    let percent = (slider.value - slider.min) / (slider.max - slider.min) * 100
    trackFill.style.width = percent + "%"
    thumb.style.left = percent + "%"
    passwordLength.textContent = slider.value;
}
slider.addEventListener('input', updateSlider)
updateSlider()


// const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

const upperChars = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
const lowerChars = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
const numberChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
const symbolChars = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"]


let passwordEl = document.getElementById("password-el")


slider.addEventListener ('input', () => {
    if (Number(slider.value) < 8) {
    trackFill.style.background = "red"
    thumb.style.background = "red"
    } else {
    trackFill.style.background = "white"
    thumb.style.background = "white"
    }
})

function generatePassword() {
    let passwordChars = []
    let generatedPassword =[]
    if (upperCaseEl.checked == true) {
        passwordChars = passwordChars.concat(upperChars)
    }
    if (lowerCaseEl.checked == true) {
        passwordChars = passwordChars.concat(lowerChars)
    }
    if (numbersEl.checked == true) {
        passwordChars = passwordChars.concat(numberChars)
    }
    if (symbolsEl.checked == true) {
        passwordChars = passwordChars.concat(symbolChars)
    }
    for ( let i=0; i<slider.value; i++) {
        let randomChar = Math.floor(Math.random() * passwordChars.length)
        generatedPassword.push(passwordChars[randomChar])
    }
    let passwordString = generatedPassword.join("")
    passwordEl.textContent = passwordString
    suggestion()
}
generatePassword()

// Suggestion

function suggestion() {
    let currentPassword = passwordEl.textContent

    let upperCount = 0
    let lowerCount = 0
    let numberCount = 0
    let symbolCount = 0

    for (let i = 0; i < currentPassword.length; i++) {
        let currentChar = currentPassword[i]

        if (upperChars.includes(currentChar)) {
            upperCount++
        } else if (lowerChars.includes(currentChar)) {
            lowerCount++
        } else if (numberChars.includes(currentChar)) {
            numberCount++
        } else if (symbolChars.includes(currentChar)) {
            symbolCount++
        }
    }

    let typesUsed = 0
    if (upperCount > 0) typesUsed++
    if (lowerCount > 0) typesUsed++
    if (numberCount > 0) typesUsed++
    if (symbolCount > 0) typesUsed++

    let length = currentPassword.length

    let strength = ""
    let message = ""

    if (length < 8 || typesUsed === 1) {
        strength = "weak"
        message = "<b>Weak:</b> My grandma could brute-force this. 💀"
    } else if (length < 12 || typesUsed <= 2) {
        strength = "moderate"
        message = "<b>Moderate:</b> Aight... it'll survive a Tuesday."
    } else {
        strength = "strong"
        message = "<b>Strong:</b> Finally, a brain cell showed up."
    }

    suggestionWrapperEl.classList.remove("suggestion-weak", "suggestion-moderate", "suggestion-strong")
    suggestionWrapperEl.classList.add("suggestion-" + strength)
    suggestionTextEl.innerHTML = message
}




generatePasswordEl.addEventListener('click', generatePassword)

copyPasswordEl.addEventListener('click', copyPassword)
async function copyPassword() {
    try {
        await navigator.clipboard.writeText(passwordEl.textContent)
        copyPasswordEl.textContent = "Copied!"
        console.log("Password copied successfully!")
    } catch (err) {
        console.error("Failed to copy password: ", err)
    }
}


function handleModalChange() {
    resetCopyButton()
    markNeedsRefresh()
}

generatePasswordEl.addEventListener('click', resetCopyButton)
generatePasswordEl.addEventListener('click', () => {
    iconRefresh.classList.remove('needs-refresh')
})

slider.addEventListener('input', handleModalChange)
let checkboxes = [upperCaseEl, lowerCaseEl, numbersEl, symbolsEl]
checkboxes.forEach((checkbox) => checkbox.addEventListener('change', handleModalChange))

function resetCopyButton() {
    copyPasswordEl.textContent = "Copy"
}

function markNeedsRefresh () {
    iconRefresh.classList.add('needs-refresh')
}

