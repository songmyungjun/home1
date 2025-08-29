

$(function(){
    $('.sec1bt p').click(function(){
        $(this).addClass('click');
        $(this).siblings().removeClass('click');
    });
    $('.menu').click(function(){
        $('.menutb').slideToggle();
    })
    $('.modal-close').click(function(){
        $('body').css('overflow','auto');
        $('.modal').css('display','none');
    });  

})
