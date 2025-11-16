var menuitems=document.getElementById('menuitems'); 
var myrow=document.getElementById('myrow');   


var loginForm=document.getElementById('loginForm');
var regForm=document.getElementById('regForm');
var indicator=document.getElementById('indicator');

menuitems.style.maxHeight="0px"

function menutoggle(){
    if(menuitems.style.maxHeight=="0px"){
        menuitems.style.maxHeight="200px"
         myrow.style.marginTop="170px" 
    }
    else{
        menuitems.style.maxHeight="0px"
        myrow.style.marginTop="0px"
    }
}



var productImg= document.getElementById('productImg');
var smallImg=document.getElementsByClassName('small-img');

smallImg[0].onclick=function(){
    productImg.src=smallImg[0].src;
}
smallImg[1].onclick=function(){
    productImg.src=smallImg[1].src;
}
smallImg[2].onclick=function(){
    productImg.src=smallImg[2].src;
}
smallImg[3].onclick=function(){
    productImg.src=smallImg[3].src;
}


function register(){
    regForm.style.transform="translateX(0px)";
    loginForm.style.transform="translateX(0px)";
    indicator.style.transform="translateX(100px)";

}

function login(){
    regForm.style.transform="translateX(300px)";
    loginForm.style.transform="translateX(300px)";
    indicator.style.transform="translateX(0px)";

}