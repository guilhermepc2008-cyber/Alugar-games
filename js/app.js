

function mudarancora(nomebotão, nomeimage) {
    let botao = document.getElementById(nomebotão);
    let image = document.getElementById(nomeimage);

    botao.classList.toggle('dashboard__item__button--return');
image.classList.toggle('dashboard__item__img--rented');    

    if (botao.innerText == 'Alugar') {
        botao.innerText = 'Devolver'
   
     
    } else {
        botao.innerText = 'Alugar'
    }

}

function alterarStatus1() {
    mudarancora('bt1', 'image1');
}


function alterarStatus2() {
    mudarancora('bt2', 'image2');
}

function alterarStatus3() {
   mudarancora('bt3', 'image3');
}