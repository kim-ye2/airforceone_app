$(function(){

    // 셀렉트박스
    $('.select_box .select_btn').on('click', function(){
        var $box = $(this).closest('.select_box');
        $('.select_box').not($box).removeClass('on');
        $box.toggleClass('on');
    });
    $('.select_box .select_list button').on('click', function(){
        var $this = $(this);
        var $box = $this.closest('.select_box');
        $box.find('.select_list li').removeClass('selected');
        $this.parent().addClass('selected');
        $box.find('.select_btn').text($this.text()).addClass('selected');
        $box.removeClass('on');
    });
    $(document).on('click', function(e){
        if(!$(e.target).closest('.select_box').length) $('.select_box').removeClass('on');
    });
    $(document).on('keydown', function(e){
        if(e.key === 'Escape') $('.select_box').removeClass('on');
    });

    // 모바일 메뉴
    function menuOpen(){
        $('#menuArea, #grayLayer').addClass('on');
        $('body').addClass('lock');
    }
    function menuClose(){
        $('#menuArea, #grayLayer').removeClass('on');
        $('body').removeClass('lock');
    }
    $('.btn_menu').on('click', menuOpen);
    $('.btnMenu_mClose, #grayLayer').on('click', menuClose);
    $(document).on('keydown', function(e){
        if(e.key === 'Escape') menuClose();
    });

});
