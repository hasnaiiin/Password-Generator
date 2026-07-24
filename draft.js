let slider = document.querySelector(".slider")
let trackFill = document.querySelector(".track-fill")
let thumb = document.querySelector(".thumb")
let passwordLength = document.getElementById("password-length")


function updateSlider() {
    let percent = (slider.value - slider.min) / (slider.max - slider.min) * 100
    trackFill.style.width = percent + "%"
    thumb.style.left = percent + "%"
    passwordLength.textContent = slider.value;
}
slider.addEventListener('input', updateSlider)
updateSlider()

// const upperCase = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
// const lowerCase = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
// const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]
// const symbols = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"]

const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];

let passwordEl = document.getElementById("password-el")

// function generatePassword() {
//     let createdArray = ""
//     for (let i=0; i<16; i++) {
//         let newPassword = Math.floor(Math.random() * characters.length)
//         createdArray += characters[newPassword]
//     }
//     passwordEl.textContent = createdArray
// }

function generatePassword() {
    let passwordChars = []
    for ( let i=0; i<slider.value; i++) {
        let randomChar = Math.floor(Math.random() * characters.length)
        passwordChars.push(characters[randomChar])
    }
    let passwordString = passwordChars.join("")
    passwordEl.textContent = passwordString
}

generatePassword()