let buttons = document.querySelectorAll('.catalog input')
buttons.forEach(function(btn){
    btn.addEventListener('click', function(){
        alert('Букет добавлен в корзину')
    })
})

function handle() {
     let inputs = document.querySelectorAll("input");
    let input_values = [];
    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].value === "") break;
        input_values.push(inputs[i].value);
    }
console.log(input_values);
if (input_values.length === inputs.length){
    alert('Форма отправлена!');
}
}

let button = document.querySelector('.btn');
button.addEventListener('click', handle);

let condition = true;
let menu = document.querySelector('.menu_small_icon');
let container = document.querySelector('main');
let start = 0;
let end = 0;
function open(){
    anime({
        targets: '.menu-small',
        translateX: ['-100%', '0'],
        duration: 1000,
        easing: 'easeInOutQuad',
        loop: false
    });
    condition = false;
    anime({
        targets: '.menu_small_icon',
        rotate: 90,
        easing: 'easeInOutQuad',
        duration: 1000,
        loop: false
    });
      anime({
        targets: '.stick',
        rotate: 180,
        easing: 'easeInOutQuad',
        duration: 1000,
        loop: false
    });
}

function close(){
        anime({
        targets: '.menu-small',
        translateX: ['0', '-100%'],
        duration: 1000,
        easing: 'easeInOutQuad',
        loop: false
    });
    condition = true;
        anime({
            targets: '.menu_small_icon',
            rotate: 0,
            easing: 'easeInOutQuad',
            duration: 1000,
            loop: false
    });
    anime({
        targets: '.stick',
        rotate: 0,
        easing: 'easeInOutQuad',
        duration: 1000,
        loop: false
    });

}

menu.addEventListener('click', function(){
    if (condition == true){
        open();
    }
    else{
        close();
    }
});

container.addEventListener('touchstart', function(event){
    start = event.touches[0].pageX;
})
container.addEventListener('touchend', function(event){
    end = event.changedTouches[0].pageX;
    if (end - start >= 100 && condition){
        open();
    }
    else if (start - end >= 100 && !condition){
        close();
    }
})

let links = document.querySelectorAll('.scroll');
let targetID;
links.forEach(function(link){
    link.addEventListener('click', function(event){
        event.preventDefault();
        targetID = link.getAttribute('href');
        document.querySelector(targetID).scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    })
})