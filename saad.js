let more =document.querySelector(".more")
let para=document.querySelector(".para")
let less=document.querySelector(".less")
more.addEventListener("click",()=>{
    para.innerText="Pakistan is a wonderful country. I love this country. Pakistan, populous multiethnic country of South Asia. Having a predominately Indo-Iranian speaking population, Pakistan has historically and culturally been associated with its neighbours Iran, Afghanistan, and India. Since Pakistan and India achieved independence from British rule on"
})
less.addEventListener("click",()=>{
    let sliceValue=para.innerText.slice(0,13)
    para.innerText=sliceValue +"..."
})



function checkCampus() {

    var roll = document.getElementById("roll").value
    var campus = document.getElementById("campus")
    switch (roll) {
        case "10":
            campus.value = "zaitoon Ashraf IT"
            break;
        case "20":
            campus.value = "gulshan branch"
            break;
        case "30":
            campus.value = "clifton branch"
            break;
        case "40":
            campus.value = "bhadurabad branch"
            break;
        case "50":
            campus.value = "nazimabad branch"
            break;
        default:
            campus.value = "unknown"
    }
}


let insert_btn=document.querySelector(".insert_img")
let change_btn=document.querySelector(".change_img")
let remove_btn=document.querySelector(".remove_img")
let image_box=document.querySelector(".img")
let big_image=document.querySelector(".big_img")
function insert_image(){
    image_box.innerHTML=`<img src="https://www.shop4tesla.com/cdn/shop/articles/rennen-um-die-globale-e-auto-vorherrschaft-wird-byd-2024-tesla-schlagen-260668.jpg?v=1720619629" width=400px alt="">`
}
let first_img=true
function change_image(){

    if(first_img===true){
        image_box.innerHTML=`<img src="https://wallpaperaccess.com/full/434584.jpg" width=400px alt="">`
        first_img=false
    } else{
        image_box.innerHTML=`<img src="https://www.shop4tesla.com/cdn/shop/articles/rennen-um-die-globale-e-auto-vorherrschaft-wird-byd-2024-tesla-schlagen-260668.jpg?v=1720619629" width=100%; height=100%; alt="">`;
        first_img=true
}
    
    
}

function remove_image(){
    image_box.innerHTML=""  
}


