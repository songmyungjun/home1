

$(function(){
    $('.sec1bt li').click(function(){
        $(this).addClass('click');
        $(this).siblings().removeClass('click');
    });
    $('.swiper-wrapper>div').click(function(){
        $(this).addClass('white');
        $(this).siblings().removeClass('white');
    });
    $('.menu').click(function(){
        $('.menutb').slideToggle();
    })

})
