const supabaseUrl = "https://xeyccarekcsykovrmzun.supabase.co"
const supabaseKey = "sb_publishable_UI-KCGRWe0PJZeKNoj_5sA_08zUiwCA"

const client = window.supabase.createClient(
  supabaseUrl,
  supabaseKey
)



const DEV_PASSWORD = "123456"



function devLogin(){

let pass = prompt("ادخل كلمة سر المطور")

if(pass === DEV_PASSWORD){

localStorage.setItem("dev","true")

document.getElementById("uploadPanel").style.display="block"
document.getElementById("uploadPanel2").style.display="block"

alert("تم تسجيل الدخول")

}

else{

alert("كلمة السر غير صحيحة")

}

}



if(localStorage.getItem("dev")=="true"){

document.getElementById("uploadPanel").style.display="block"
document.getElementById("uploadPanel2").style.display="block"

}



function showPage(id){

let pages=document.querySelectorAll(".page")

pages.forEach(p=>p.style.display="none")

document.getElementById(id).style.display="block"

}

showPage("home")



async function addImage(){

let file=document.getElementById("imageInput").files[0]

if(!file) return

let fileName=Date.now()+file.name

await client.storage
.from("media")
.upload(fileName,file)

let { data } = client.storage
.from("media")
.getPublicUrl(fileName)

let url=data.publicUrl

await client.from("media").insert([
{
type:"image",
url:url
}
])

loadMedia()

}



async function addVideo(){

let file=document.getElementById("videoInput").files[0]

if(!file) return

let fileName=Date.now()+file.name

await client.storage
.from("media")
.upload(fileName,file)

let { data } = client.storage
.from("media")
.getPublicUrl(fileName)

let url=data.publicUrl

await client.from("media").insert([
{
type:"video",
url:url
}
])

loadMedia()

}



async function loadMedia(){

document.getElementById("imageList").innerHTML=""
document.getElementById("videoList").innerHTML=""

let { data } = await client
.from("media")
.select("*")
.order("created_at",{ascending:false})

data.forEach(item=>{

if(item.type=="image"){

let img=document.createElement("img")

img.src=item.url

document.getElementById("imageList").appendChild(img)

}

if(item.type=="video"){

let video=document.createElement("video")

video.src=item.url
video.controls=true

document.getElementById("videoList").appendChild(video)

}

})

}

loadMedia()
function toggleTheme(){

document.body.classList.toggle("dark");

}

window.addEventListener("scroll",function(){

let elements=document.querySelectorAll(".reveal");

elements.forEach(function(el){

let position=el.getBoundingClientRect().top;
let screen=window.innerHeight;

if(position < screen-100){

el.classList.add("active");

}

});

});

