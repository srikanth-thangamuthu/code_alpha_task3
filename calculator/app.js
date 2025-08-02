let string=''
let buttons = document.querySelectorAll('.btn');
Array.from(buttons).forEach((button)=>{
    button.addEventListener('click',(e)=>{
        // console.log(e.target.innerHTML);
        if(e.target.innerHTML == '='){
            
                string = eval(string);
                document.querySelector('.screen').value = string;
        } 
        else if(e.target.innerHTML == 'AC'){
                document.querySelector('.screen').value = string;
                string = '';
            
        } else if(e.target.innerHTML == 'C'){
            string = '';
            document.querySelector('.screen').value = string;
        } else {
            string += e.target.innerHTML;
            document.querySelector('.screen').value = string;
        }

    })
})