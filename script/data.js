// api-1////

function loadData(){
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res=> res.json())
    .then(d=>displayData(d.data))
}

function displayData(data){
    const vocabularyBtn =document.getElementById("vocabulary-btn");
  for(let da of data){
    const vocabularyDiv =document.createElement('div');
    
    vocabularyDiv.innerHTML =`
    <button onclick="showData()" class=" hover:bg-[#422AD5] hover:text-white border-1 border-[#422AD5] text-[#422AD5] rounded-sm px-4 py-1  mr-2 font-semibold cursor-pointer"> 
      <i class="fa-brands fa-leanpub mr-2 text-sm"></i>Lesson-${da.level_no}</button>
    `
   vocabularyBtn.append(vocabularyDiv)
  }
    }
    
    // api-2////
    function showData (){
   fetch('https://openapi.programming-hero.com/api/level/5')
     .then(response=> response.json())
     .then(data=> displayWord(data.data))
    }


    const displayWord=(alldata)=>{
    const vocabularyContainer = document.getElementById('vocabulary-container')

    alldata.forEach(data => {
      
      const dataCard =document.createElement('div');
      dataCard.innerHTML =`
      <div class="card  bg-base-100 card-lg shadow-sm text-center justify-center items-center">
  <div class="card-body">
    <h2 class="card-title text-center justify-center items-center">${data.word}</h2>
    <p>Meaning /Pronounciation</p>
    <p>${data.pronunciation}/ ${data.meaning}</p>
    <div class="flex justify-between">
      <button><i class="fa-solid fa-info bg-slate-500 rounded-xl p-2"></i></button>
      <button><i class="fa-solid fa-volume-high bg-slate-500 rounded-xl p-2"></i></button>
    </div>
  </div>
</div>`
      vocabularyContainer.append(dataCard)
    });


    }






    // api-2////
    // const showData =()=>{
//         fetch('https://openapi.programming-hero.com/api/level/5')
//         .then(response => response.json())
//         .then(d=>console.log(d.data))
//     }
//     const vocabularyDataContainer =document.getElementById('container-btn-data')
//     const disPlayData=(data)=>{

//         for(const element of data){
//           console.log(element)
//             const btnDataDiv =document.createElement('div');
//             btnDataDiv.innerHTML = `
//             <p> ${element.id}</p>
//             <p> ${d.word}</p>
//             <p> ${d.meaning}</p>
//             <p> ${d.pronunciation}</p>
//             `
//            vocabularyDataContainer.append(btnDataDiv)
//         }
//     }


//     const loadWord =()=>{
//       fetch('https://openapi.programming-hero.com/api/level/5')
//       .then(res=> res.json())
//       .then(words=>displayWord(words.data))
//     }
//     const displayWord =(data)=>{
//      const wordcontainer=document.getElementById('vocabulary-section')
//      for(let d of data){
//       const wordDiv =document.createElement('div');
//       wordDiv.innerHTML =
// wordcontainer.append(wordDiv)
//      }
//     }








loadData()
showData ()

