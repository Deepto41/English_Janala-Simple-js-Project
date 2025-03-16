function loadData(){
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res=> res.json())
    .then(d=>displayData(d.data))
}

function displayData(data){
    const vocabularyBtn =document.getElementById("vocabulary-btn");
  for(let da of data){
    console.log(da);
    const vocabularyDiv =document.createElement('div');
 
   
    vocabularyDiv.innerHTML =`
    <button class=" hover:bg-[#422AD5] hover:text-white border-1 border-[#422AD5] text-[#422AD5] rounded-sm px-4 py-1  mr-2 font-semibold cursor-pointer"> 
      <i class="fa-brands fa-leanpub mr-2 text-sm"></i>Lesson-${da.level_no}</button>
    `
   vocabularyBtn.append(vocabularyDiv)
  }
    }



// const div = document.createElement ="div";
loadData()