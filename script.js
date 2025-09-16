let btn = document.querySelector("button")

btn.addEventListener("click",action)

function action(){
    let h3 = document.querySelector("h3")
    let color = getRandom()
    h3.innerText = color
    let div = document.querySelector("div")
    div.style.backgroundColor = color
}

function getRandom(){
    let red = Math.floor(Math.random() * 266)
    let blue = Math.floor(Math.random() * 266)
    let green = Math.floor(Math.random() * 266)

    let color = `rgb(${red}, ${blue}, ${green})`
    return color
}