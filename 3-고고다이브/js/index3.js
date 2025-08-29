

$(function(){
    $('.sec1bt li').click(function(){
        $(this).addClass('click');
        $(this).siblings().removeClass('click');
    });
    $('.menu').click(function(){
        $('.menutb').slideToggle();
    })
    $('.genderpic').click(function(){
        $(this).css('filter','none')
        $('.genderpic2').css('filter','grayscale(100)');
    })
    $('.genderpic2').click(function(){
        $(this).css('filter','none');
        $('.genderpic').css('filter','grayscale(100)');
    })
    $('.mbti .swiper-slide').click(function(){
        $(this).addClass('black');
        $(this).siblings().removeClass('black');
    })
    $('.sec2subtxti').click(function(){
        $(this).hide();
        $(this).siblings('i').show();
    })
    $('.sec2subtxti2').click(function(){
        $(this).hide();
        $(this).siblings('i').show();
    })
    $('.sec2bt').click(function(){
        $('#sec2mainbottom').slideToggle().css('display','flex');
        if($(this).children('p').text()=='더보기')
    {
        $(this).children('p').text('감추기');
    }
    else{
        $(this).children('p').text('더보기');
        }
    })

    $('.sec2subtxt, .sec2subtxt1').click(function(){
        let width = $(window).width();
        if (width <= 1200){
            $(this).toggleClass('open');
    }
        else{                      
        }
        });
})

