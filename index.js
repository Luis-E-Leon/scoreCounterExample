let points1 = 0
let points2 = 0

function add1PointHome(){
    points1 += 1
    document.getElementById("scoreOne").textContent = points1
}

function add2PointHome(){
    points1 += 2
    document.getElementById("scoreOne").textContent = points1
}

function add3PointHome(){
    points1 += 3
    document.getElementById("scoreOne").textContent = points1
}

function add1PointGuest(){
    points2 += 1
    document.getElementById("scoreTwo").textContent = points2
}

function add2PointGuest(){
    points2 += 2
    document.getElementById("scoreTwo").textContent = points2
}

function add3PointGuest(){
    points2 += 3
    document.getElementById("scoreTwo").textContent = points2
}

function newGame(){
    points1 = 0
    points2 = 0
    document.getElementById("scoreOne").textContent = 0
    document.getElementById("scoreTwo").textContent = 0
}