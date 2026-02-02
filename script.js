//          Task 01
let h1 = document.getElementById("heading");

h1.innerText = "DOM Element Selected by ID";

//          Task 02

let p = document.getElementsByTagName("p");
p[0].innerText= "First paragraph updated";

//          Task 03

let button = document.getElementsByClassName("btn");
button[1].innerText = "click me!"


        // Task 04

const h= document.querySelector("h1");
h.style.color="blue";

        //  Task 05

let ul = document.querySelectorAll("ul")[0];
ul.style.color= "green";


        //  Task 06

let paragraph = document.getElementsByClassName("para");

// paragraph[0].style.color = "red";
paragraph[0].style.color= "yellow"
paragraph[0].style.fontSize= "30px";
paragraph[0].style.backgroundColor= "red";