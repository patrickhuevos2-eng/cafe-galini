// Menu Tabs Animation Script
// Credit: YouTube tutorial
// (https://www.youtube.com/watch?v=LV21hrsbxZc&list=PL4-6d2OGcI8x7IJd7cyDR84ISaF3Qacdg&index=10)


// puting line so that you know its active
const tabsLine = document.querySelector('.menu-tab-indicator')
// get all buttons
const tabsBtnLi = document.querySelectorAll('.menu-tab')
// get the container of menu content
const track = document.querySelector('.menu-track')
// Get all individual menu content panels 
const contentLi = document.querySelectorAll('.menu-panel')
// make the slider same width as the tab theyre under
const slider = document.querySelector('.menu-slider')
// Set the width of the indicator line to match the first tab
tabsLine.style.width = tabsBtnLi[0].getBoundingClientRect().width + 'px'
// put the lin on the first tab
tabsLine.style.left = tabsBtnLi[0].offsetLeft + 'px'


//sliding content and moving line when click on tab
for(var i = 0; i < tabsBtnLi.length; i++){
    tabsBtnLi[i].onclick = (e) => {
        
        bottomLineAnimation(e.target)
        
        
        hideAll()

      
        var menuName = e.target.getAttribute('data-menu')
        
      
        var index = [...tabsBtnLi].findIndex(tab => tab.dataset.menu === menuName)

        setTimeout(() => {
            contentLi[index].classList.add('active')
            
            if (track) {
                track.style.transform = `translateX(-${index * 100}%)`
            }
            
            if (slider && contentLi[index]) {
                slider.style.height = contentLi[index].scrollHeight + 'px'
            }
        }, 200); 
    }
}


// This function moves the indicator line to the position of the clicked tab
function bottomLineAnimation(e){
    
    tabsLine.style.width = e.offsetWidth + 'px'
  
    tabsLine.style.left = e.offsetLeft + 'px'
}


// This function removes the active class from menu panels
function hideAll(){
    for(var i = 0; i < contentLi.length; i++){
        
        contentLi[i].classList.remove('active')
    }
}