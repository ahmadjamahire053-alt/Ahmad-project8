// JS FOR SHOW SCROLLBTN

var scrollbtn = document.querySelector(".scrollbtn")

window.onscroll = function(){
    if(window.scrollY >= 200){
        scrollbtn.classList.add("show")
    }
    else{
        scrollbtn.classList.remove("show")
    }
}

scrollbtn.onclick = function(){
    window.scrollTo({
        top: 0 , 
        behavior : 'smooth'
    })
}