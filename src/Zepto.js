//var name=document.getElementById("logo").innerText="Arun";
//getElementById-->its a method to fetch data
//innerText-->It's property to modify the data
//var name=document.getElementById("logo").innerHTML="<h1>Arun</h1>" //If we use innerHTML need modify using tags like this
//var name=document.getElementById("logo").textContent="Arun's"
//var logo=document.getElementById("logo").src="src/onion.jpg"
//var list=document.getElementsByClassName("a")[0].innerText="F & V"  // i am changing only name but it not showing img
//var list1=document.getElementById("img").innerText="F & V"
//var list=document.getElementById("img").src="src/onion.jpg"
//console.log(list)
//console.log(list1)

//using tag name
//var cat=document.getElementsByTagName("h2")[0].innerText="How are you Arun"
//console.log(cat)

//loops to modify all tags
//var a=document.getElementsByTagName("a")
//for(let i=0;i<a.length;i++){
//    a[i].innerText="Bye"
//}

//querySelector is one common method to fetch and modify
//using id
//let arun=document.querySelector("#logo").src="papaya.jpg"
//using class
//let cl=document.querySelector(".a").innerText="Good Morning"
//using tag
//let t=document.querySelector("h2").innerText="How are you Arun"


//to fetch the attribute names, keys and values

//let at=document.querySelector(".navbar").attributes.class.value
//let ats=document.querySelector(".navbar").attributes.class.name
//let at=document.querySelector("header").attributes.class.value
//let ats=document.querySelector("header").attributes.class.name
//let at=document.querySelector("h2").attributes.id.value
//let ats=document.querySelector("h2").attributes.id.name
//console.log(at)
//console.log(ats)

//to set attributes(creating own in JS)like to style, etc,..........
//let s=document.querySelector("nav").setAttribute("style","border:4px solid green")
//console.log(s)

//to remove attributes from JS
//let r=document.querySelector("nav").removeAttribute("class")

//used to style
//let a=document.querySelector(".navbar").style.backgroundColor="red"
//let b=document.querySelector("#logo").style.backgroundColor="red"
//console.log(b)

function add(){
//alert("Added to cart");
confirm("Are you sure want to add")
}