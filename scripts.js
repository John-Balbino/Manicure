$('.menu-show').click(function(){
    //adciona o parametro click a classe selecionada

    $('.home, .servicos, .galeria, .contatos').hide();
    //esconde todas as sections selecionada pela classe

    const alvoBtn = $(this).data('target');
    //cria uma constante para guardar a classe do botao clicado

    $('.'+ alvoBtn).show();
    //seleciona a classe do botao clicado e ativa o parametro show

    let fundo = document.querySelector('main');
    if ($('.'+ alvoBtn).hasClass('galeria')){
        fundo.style.backgroundColor = 'pink';
       
        
    }else{
        fundo.style.backgroundColor = 'white';
    }
    
})
$('.servicos').hide();
$('.galeria').hide();
$('.contatos').hide();
/*
$('.home').hide();
*/
$('.card-foto img').on('click',function(){
    let foto = $(this).attr('src');
    document.querySelector('.show-img img').src = foto;
});