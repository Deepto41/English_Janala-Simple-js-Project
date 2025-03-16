document.getElementById('navbar').style.display= "none";
document.getElementById('faq-section').style.display= "none";
document.getElementById('vocabulary-section').style.display= "none";



document.getElementById('started-btn').addEventListener('click', function(event){
    event.preventDefault()
    const inputName = document.getElementById('input-name').value;
    console.log(inputName.length)
    const inputPass = document.getElementById('input-pass').value;
    const convertedPass =parseInt(inputPass);
    console.log(convertedPass)
   

    if(typeof inputName ==='string' && inputName.length>0 && convertedPass ===123456){
        
   
    document.getElementById('navbar').style.display= "block";
    document.getElementById('banner-section').style.display= "none";
   document.getElementById('faq-section').style.display= "block"
   document.getElementById('vocabulary-section').style.display= "block";

    
    }
 
    else{
       
        document.getElementById('navbar').style.display= "none";
          document.getElementById('faq-section').style.display= "none"
         
    }
})



