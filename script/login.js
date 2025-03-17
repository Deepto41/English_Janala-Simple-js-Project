document.getElementById('navbar').style.display= "none";
document.getElementById('faq-section').style.display= "none";
document.getElementById('vocabulary-section').style.display= "none";



document.getElementById('started-btn').addEventListener('click', function(event){
    event.preventDefault()
    const inputName = document.getElementById('input-name').value;
   
    const inputPass = document.getElementById('input-pass').value;
    const convertedPass =parseInt(inputPass);
 
   

    if(typeof inputName ==='string' && inputName.length>0 && convertedPass ===123456){
        alert('Logged in successfully')
        
   
    document.getElementById('navbar').style.display= "block";
    document.getElementById('banner-section').style.display= "none";
   document.getElementById('faq-section').style.display= "block"
   document.getElementById('vocabulary-section').style.display= "block";
       
    
    }
 
    else{
        if(inputName ==="" ){
            alert('Please tell use your name first')
           }
        if(convertedPass !== 123456){
            alert("Wrong Password.Contact admin to get your Login Code")
        }
       
        document.getElementById('navbar').style.display= "none";
          document.getElementById('faq-section').style.display= "none"
          document.getElementById('vocabulary-section').style.display= "none";
    }
})





