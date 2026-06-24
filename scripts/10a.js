function toggledButton (selector){
    button=document.querySelector(selector)
    if (!button.classList.contains('is-toggled')){
        removePreviousToggledButton();
        button.classList.add('is-toggled')
    }else{
        button.classList.remove('is-toggled')
    }
}

function removePreviousToggledButton(){
    const previousToggled=document.querySelector('.is-toggled');
    if (previousToggled){
        previousToggled.classList.remove('is-toggled')
    }
}