        let calculation = localStorage.getItem('calculation')
  || '';
        function updateCalculation(value){
            calculation +=value;
            localStorage.setItem('calculation', calculation)
            displayOnPage();
        }
        function displayOnPage(){
            document.querySelector('.calculation').innerHTML = calculation;
        }