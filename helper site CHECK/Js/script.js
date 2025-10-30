// This is var's of class "top-bar =================================
const btnArrow = document.querySelector('#btnArrow')
const boxChoiceMatter = document.querySelector('#boxChoiceMatters')
const matterAll = document.querySelectorAll('#matter')
const matterChosen = document.querySelector('#matterChosen')
const btnUser = document.querySelector('#btnUser')
const btnBUser = document.querySelector('.boxUser')
// =================================================================
btnArrow.addEventListener('click', toggle)
btnUser.addEventListener('click', function(event){toggle(event)})

console.log(matterAll);

function toggle(event){
    
    console.log(event.currentTarget.id);
    
    if(event.type == 'touchstart')event.preventDefault()
    else if (event.currentTarget.id == 'btnArrow'){
        boxChoiceMatter.classList.toggle('active')
    }
    else if(event.currentTarget.id == 'btnUser'){
        btnBUser.classList.toggle('activeUser')  
    }
    if(boxChoiceMatter.classList.contains("active")){
        console.log(matterAll)
        matterAll.forEach(matter => {
            matter.addEventListener('click', function(){
                matterAll[matter.accessKey].classList.toggle('activeMatter')
            })
        })
    }
}