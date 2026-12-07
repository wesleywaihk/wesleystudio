// JavaScript Document
var ua=navigator.userAgent;
var checker={
	/*ios: ua.match(/(iPhone|iPod|iPad)/),
	blackberry: ua.match(/BlackBerry/),
	android: ua.match(/Android/)*/
	//isMobile: ua.match(/(iPhone|iPod|iPad|BlackBerry|Android|wp7|wp8|windows phone|iemobile)/),
	isMobile: ua.match(/(iPhone|iPod|iPad|BlackBerry|Android)/)
};
//
pages=['home','about','gallery','bouquet','events','arrangement','others'];//['home','about','services','gallery'];
p1TitleImg_rawSize=[700,554];
p1BG_rawSize=[1920,1171];
p2BG1_rawSize=[1600,800];
//p2BG2_rawSize=[1152,972];
p2BG3_rawSize=[1280,1440];
p2PhotoCell=[180,240];
//
p3BG_rawSize=[1920,1171];
p3Cat=[
	[pages[3],[
		[670,800,'IMG_1491.jpg'],
		[605,800,'1.jpg'],
		[478,800,'2.jpg'],
		[594,800,'3.jpg'],
		[800,800,'4.jpg'],
		[574,800,'5.jpg'],
		[800,688,'6.jpg'],
		[642,800,'IMG_8446.jpg'],
		[800,533,'IMG_8449.jpg'],
		[550,800,'IMG_8392.jpg'],
		[541,800,'IMG_8418.jpg'],
		[570,800,'IMG_8395.jpg'],
		[638,800,'IMG_8438.jpg'],
		[698,800,'7.jpg'],
		[602,800,'8.jpg'],
		[600,800,'9.jpg'],
		[720,800,'10.jpg'],
		[626,800,'11.jpg'],
		[600,800,'12.jpg'],
		[600,800,'13.jpg']
	],'花束花球'],
	[pages[4],[
		[600,800,'1.jpg'],
		[800,600,'2.jpg'],
		[800,600,'3.jpg'],
		[600,800,'4.jpg'],
		[605,800,'5.jpg'],
		[600,800,'6.jpg'],
		[630,800,'7.jpg'],
		[600,800,'8.jpg'],
		[297,400,'9.jpg'],
		[275,400,'10.jpg'],
		[380,400,'11.jpg'],
		[324,400,'12.jpg'],
		[265,400,'13.jpg'],
		[327,400,'14.jpg'],
		[400,390,'15.jpg'],
		[400,400,'16.jpg'],
		[387,400,'17.jpg'],
		[341,400,'18.jpg']
	],'婚禮宴會'],
	[pages[5],[
		[528,800,'8477.jpg'],
		[763,800,'2.jpg'],
		[600,800,'flowershow.jpg'],
		[439,800,'20131214_114858.jpg'],
		[800,800,'20131214_115222.jpg'],
		[770,624,'1.jpg'],
		[533,800,'3.jpg'],
		[506,800,'4.jpg'],
		[510,800,'5.jpg']
	],'藝術插花'],
	[pages[6],[
		[533,800,'wine_2.jpg'],
		[533,800,'wine_3.jpg'],
		[577,800,'wine_1.jpg'],
		[730,800,'3.jpg'],
		[800,774,'2.jpg'],
		[569,800,'4.jpg'],
		[661,800,'5.jpg'],
		[623,800,'8.jpg'],
		[800,800,'7.jpg'],
		[560,800,'6.jpg'],
		[598,800,'1.jpg'],
		[763,800,'9.jpg']
	],'其他作品']];
$(document).ready(function(){ 
	if($.browser.msie&&$.browser.version<=8){	
		if($.browser.version<=6){
			alert('對不起，我只能有限度支援舊版IE。\n建議轉用最新版Google Chrome。\nSorry, we are not supporting old versions of IE. You were recommended to use latest Google Chrome');
		}else{
			$('#footer').height($('#footer').height()+35);
			$('#footer').append('<div id="noIE">對不起，我們目前並不支援舊版I.E.。 建議轉用最新版<a href="http://www.google.com/intl/zh-TW/chrome/browser/" target="_blank">Google Chrome</a>。');
		}	
		$('#menu div').css('background','#fff').css('border','#ccc 1px solid');
		$('#page2').css('overflow','hidden');
		$('#p2Float').css('background','#fff');
		$('.menuActive').css('background','#fff');
	}
 	menu_h=$('#menu').height()-10;
 	$(window).resize(function(){											
		adjustPage();
	}).scroll(function(){
		scrollPage();
 	});  
 	//
	$('#page3 li').prepend('<div id="hitArea"/>')
	$('#page3 li #hitArea').mouseover(function(){
		$(this).parent().children('span').stop().animate({'left':'-100%'},300);
	}).mouseout(function(){
		$(this).parent().children('span').stop().animate({'left':'0px'},300);
	});
	for(a=0; a<p3Cat.length; a++){
		$('#album #innerScroll').append('<ul id="'+p3Cat[a][0]+'"></ul>');
		photoList = p3Cat[a][1];
		unitW=390;//264;
		for(b=0;b<photoList.length; b++){
			$('#album #innerScroll ul#'+p3Cat[a][0]).append('<li id="num'+(b+1)+'"><img src="images/album/'+p3Cat[a][0]+'/'+p3Cat[a][1][b][2]+'"/></li>');
			if(photoList[b][0]>=photoList[b][1]){
				imgW=unitW;
				imgH=Math.round(unitW/photoList[b][0]*photoList[b][1]);
				imgL=5;
				imgT=(unitW-imgH)/2+5;
			}else{
				imgH=unitW;
				imgW=Math.round(unitW/photoList[b][1]*photoList[b][0]);
				imgT=5;
				imgL=(unitW-imgW)/2+5;
			}
			$('#album ul#'+p3Cat[a][0]+' li#num'+(b+1)+' img').width(imgW).height(imgH).css('left',imgL).css('top',imgT);
			/*$('#album ul#'+p3Cat[a][0]+' li#num'+(b+1)).data('num',(b+1)).data('imgData',photoList[b]).mouseover(function(){
				imgData=$(this).data('imgData');
				$('#album #popUp img').attr('src','images/album/'+$('#album').data('cat')+'/'+imgData[2]);
				
				if(imgData[0]>$(window).width()*0.8){
					imgW=$(window).width()*0.8;
					imgH=Math.round(imgW/imgData[0]*imgData[1]);					
				}else if(imgData[1]>$(window).height()*0.8){
					imgH=$(window).height()*0.8;
					imgW=Math.round(imgH/imgData[1]*imgData[0]);					
				}else{
					imgW=imgData[0];
					imgH=imgData[1];
				}
				$('#album #popUp img').width(imgW).height(imgH);
				//on mouse move pop up here -------
				$('#album #popUp').show();
			}).mouseleave(function(){
				$('#album #popUp').hide();
				//remove on mouse move pop up here -------
				$('#album #popUp img').attr('src',"");
				
			})*/
		}
		$('#album  #innerScroll ul#'+p3Cat[a][0]).height(Math.round(photoList.length/3)*280);
		$('#page3 #'+p3Cat[a][0]+' #hitArea').data('cat',p3Cat[a][0]).data('name',p3Cat[a][2]).click(function(){
			$('#album').data('cat',$(this).data('cat')).data('name',$(this).data('name'));
			$(this).parent().children('span').stop().animate({'left':'0px'},200);
			$('#album h3').html($('#album').data('name'));
			$('#album #'+$('#album').data('cat')).show();
			
			$('body, html').css('overflow','hidden');
			if(checker.isMobile){	
				tempScrolled=$(document).scrollTop();
				$('#outerContainer').height(window.innerHeight).scrollTop(tempScrolled);
				$('#menu').hide();				
			}
			
			$('#album').slideDown(300, function(){
				
				$('#album').width($(window).width());
				scrollPage();
			});		
		})
 	}
	$('#album #closeBTN').click(function(){
		
		$('body, html').css('overflow','auto');
		if(checker.isMobile){	
			$('#outerContainer').height($('#masterContainer').height()).scrollTop(0);
			$('body, html').scrollTop(tempScrolled);
			$('#menu').show();	
		}
		
		$('#album').slideUp(300, function(){
			$('#album ul').hide();
			$('#album').data('cat',null);
			$('#album h3').html('');			
			gotoPage(3);
			window.location.hash='#gallery';
		});
	});
	//
	adjustPage(true);
});
//
function adjustPage(startUp){
	if(windowSizeFX('winH')>=windowSizeFX('winW')){
		verticalScreen=true;
	}else{
		verticalScreen=false;
	} 
	// page 1 ------
	p1_h=Math.max(windowSizeFX('winH'),500);
	$('#page1').height(p1_h);
	$('#page1_inner').height(p1_h);
	//page1 -- p1floating -- title --------
	if(verticalScreen){
		//$('#p1Float #contacts').css('padding-top',25);
		//$('#p1Float #contacts2 li').width('100%').css('font-size','24pt');
		//$('#p1Float #tel').css('margin-top',16);
		p1Title_w=Math.min(Math.max($('#page1').width()*.8,400),560);
	}else{
		//$('#p1Float #contacts').css('padding-top',15);
		//$('#p1Float #contacts2 li').width('auto').css('font-size','14pt');
		//$('#p1Float #tel').css('margin-top',0);
		p1Title_w=Math.min(Math.max($('#page1').width()*.6,400),560);
	}
	p1Title_h=p1Title_w/p1TitleImg_rawSize[0]*p1TitleImg_rawSize[1];  
	$('#page1 #title').width(p1Title_w).height(p1Title_h);
	$('#page1 #title img').width(p1Title_w).height(p1Title_h);			
	//page1 -- p1float --------
	p1Float_w=p1Title_w;  
	$('#page1 #p1Float').width(p1Float_w).height('auto'); 
	p1Float_l=($('#page1').width()-p1Float_w)*.53;
	p1Float_t=menu_h+($('#page1').height()-$('#page1 #p1Float').height()-menu_h)*.33;
	$('#page1 #p1Float').css('left',p1Float_l).css('top',p1Float_t);
	//page1 -- bg
	if($('#page1').width()/$('#page1').height()>=p1BG_rawSize[0]/p1BG_rawSize[1]){
		p1BG_w=$('#page1').width();
		p1BG_h=$('#page1').width()/p1BG_rawSize[0]*p1BG_rawSize[1];
		p1BG_l=0;
	}else{
		p1BG_w=$('#page1').height()/p1BG_rawSize[1]*p1BG_rawSize[0];
		p1BG_h=$('#page1').height();
		
		p1BG_l=($('#page1').width()-p1BG_w)/2;	
	}
	$('#p1BG').width(p1BG_w).height(p1BG_h).css('left',p1BG_l).css('top',0);
	$('#p1BG img').width(p1BG_w).height(p1BG_h);
	
	// page 2 to page 4 h2 ------
	//if(verticalScreen&&checker.isMobile){
	/*if(checker.isMobile){		
		$('page2 h2').css('font-size','30pt');
		$('page3 h2').css('font-size','38pt');
	}else{	
		$('page2 h2').css('font-size','26pt');
		$('page3 h2').css('font-size','34pt');
	}*/ 
  // page 2 ------  
	p2_h=Math.max(windowSizeFX('winH'),500,$('#p2Float').height()+100);
	$('#page2').height(p2_h);
	//page2 -- p2floating --------  
	if(verticalScreen&&checker.isMobile){	
		//$('#p2Float h2').css('font-size','30pt');
		$('#p2Float p').css('font-size','16pt');
		//$('#p2Float > div').css('background-size','150px 335px');
		p2Float_h=680;
	}else{	
		//$('#p2Float h2').css('font-size','26pt');
		$('#p2Float p').css('font-size','13pt');
		//$('#p2Float > div').css('background-size','135px 302px');
		p2Float_h=470;
	}
	p2Float_l=($('#page2').width()-$('#p2Float').width())/2;
	p2Float_t=menu_h+($('#page2').height()-p2Float_h-menu_h)*.4;
	$('#p2Float').css('left',p2Float_l).css('top',p2Float_t).height(p2Float_h);
	$('#p2Float > div').height(p2Float_h);
	if(checker.isMobile||($.browser.msie&&$.browser.version<=8)){
		$('#p2Float').css('position','absolute');				
	}else{
		$('#p2Float').css('position','fixed');				
	};   
	//page2 -- bg1
	if($('#page2').width()/$('#page2').height()>=p2BG1_rawSize[0]/p2BG1_rawSize[1]){
		p2BG1_w=$('#page2').width();
		p2BG1_h=$('#page2').width()/p2BG1_rawSize[0]*p2BG1_rawSize[1];
		p2BG1_l=0;	
	}else{
		p2BG1_w=$('#page2').height()/p2BG1_rawSize[1]*p2BG1_rawSize[0];
		p2BG1_h=$('#page2').height()
		p2BG1_l=($('#page2').width()-p2BG1_w)/2;
	}
	$('#p2BG1').width(p2BG1_w).height(p2BG1_h).css('left',p2BG1_l).css('top',0);
	$('#p2BG1 img').width(p2BG1_w).height(p2BG1_h);
	//$('#p2BG1 img').height(windowSizeFX('winH')).width(windowSizeFX('winH')*p2BG1_rawSize[0]/p2BG1_rawSize[1]);
	if(checker.isMobile||($.browser.msie&&$.browser.version<=8)){
		$('#p2BG1').css('position','absolute');
	}else{
		$('#p2BG1').css('position','fixed');
	}
	//page2 -- bg2  	  
	/*if(checker.isMobile){
		p2_h_ref=$('#page2').height()+160;	  
	}else{
		p2_h_ref=$('#page2').height()*1.5;
	}
	if($('#page2').width()/p2_h_ref>=p2BG2_rawSize[0]/p2BG2_rawSize[1]){
		p2BG2_w=$('#page2').width();
		p2BG2_h=$('#page2').width()/p2BG2_rawSize[0]*p2BG2_rawSize[1];
		p2BG2_l=0;
	}else{
		p2BG2_w=p2_h_ref/p2BG2_rawSize[1]*p2BG2_rawSize[0];
		p2BG2_h=p2_h_ref;
		p2BG2_l=($('#page2').width()-p2BG2_w)/2;
	}
	$('#p2BG2').width(p2BG2_w).height(p2BG2_h).css('left',p2BG2_l);
	$('#p2BG2 img').width(p2BG2_w).height(p2BG2_h);
	//if(checker.isMobile||($.browser.msie&&$.browser.version<=8)){
		if(checker.isMobile||!$.browser.msie||$.browser.version<10){
		p2BG2_t=Math.min(($('#page2').height()-$('#p2BG2').height())/2,0);
		$('#p2BG2').css('position','absolute').css('top',p2BG2_t);
	};*/   
  //page2 -- bg3  
	if(checker.isMobile){
		p2_h_ref=$('#page2').height()+160;	  
	}else{
		p2_h_ref=$('#page2').height()*2;
	}
	if($('#page2').width()/p2_h_ref>=p2BG3_rawSize[0]/p2BG3_rawSize[1]){
		p2BG3_w=$('#page2').width();
		p2BG3_h=$('#page2').width()/p2BG3_rawSize[0]*p2BG3_rawSize[1];
		p2BG3_l=0;
	}else{
		p2BG3_w=p2_h_ref/p2BG3_rawSize[1]*p2BG3_rawSize[0];
		p2BG3_h=p2_h_ref;
		p2BG3_l=($('#page2').width()-p2BG3_w)/2;
	}
	$('#p2BG3').width(p2BG3_w).height(p2BG3_h).css('left',p2BG3_l);
	$('#p2BG3 img').width(p2BG3_w).height(p2BG3_h);
	//if(checker.isMobile||($.browser.msie&&$.browser.version<=8)){
	if(checker.isMobile||!$.browser.msie||$.browser.version<10){
		p2BG3_t=Math.min(($('#page2').height()-$('#p2BG3').height())/2,0);
		$('#p2BG3').css('position','absolute').css('top',p2BG3_t);
	}
	// page 3 ------
	/*if(verticalScreen&&checker.isMobile){	
		$('#p3Content2 h3').css('font-size','26pt');
		$('#p3Content2 p').css('font-size','16pt');
		$('.price').css('font-size','16pt');
		$('.price2').css('font-size','24pt');
	}else{	
		$('#p3Content2 h3').css('font-size','22pt');
		$('#p3Content2 p').css('font-size','11pt');
		$('.price').css('font-size','14pt');
		$('.price2').css('font-size','21pt');
	}*/  
  p3_h=Math.max(windowSizeFX('winH'),500);
  $('#page3').css('min-height',p3_h).width('100%');
  //  
	if(window.location.hash&&startUp){
		for(a=0; a<pages.length; a++){
			if('#'+pages[a]==window.location.hash){
				_gaq.push(['_trackEvent', 'DirectVisit', 'Page', (a+1)]);	
				if(a<=2){
					num=$('#page'+(a+1)).offset().top; 		
					$("html, body").scrollTop(num);
				}else{
					num=$('#page3').offset().top; 		
					
					temp=window.location.hash.substr(1,window.location.hash.length);
					for(b=0; b<p3Cat.length; b++){
						if(p3Cat[b][0]==temp){
							$('#album h3').html(p3Cat[b][2]);							
						}
					}
					
					$('body, html').css('overflow','hidden').scrollTop(num);
					if(checker.isMobile){	
						tempScrolled=num;
						$('#outerContainer').height(window.innerHeight).scrollTop(tempScrolled);	
						$('#menu').hide();				
					}
					
					$('#album ul#'+temp).show();
					$('#album').data('cat',temp).show();							
					
					$('#album').width($(window).width());	  
				}
				break;
			}
		}
	} 
	//page3 -- bg
	if($('#page3').width()/$('#page3').height()>=p3BG_rawSize[0]/p3BG_rawSize[1]){
		p3BG_w=$('#page3').width();
		p3BG_h=$('#page3').width()/p3BG_rawSize[0]*p3BG_rawSize[1];
		p3BG_l=0;
	}else{
		p3BG_w=$('#page3').height()/p3BG_rawSize[1]*p3BG_rawSize[0];
		p3BG_h=$('#page3').height();
		
		p3BG_l=($('#page3').width()-p3BG_w)/2;	
	}
	$('#p3BG').width(p3BG_w).height(p3BG_h).css('left',p3BG_l).css('top',0);
	$('#p3BG img').width(p3BG_w).height(p3BG_h);
	

	
	//album ----
	$('#album').width($(window).width()).height($(window).height());
	$('#album #innerScroll').height($(window).height()-100);
		
	/*if($('#album #innerScroll').width()>=1700){
		ulCol=4;		
	}else */
	if(checker.isMobile&&$('#album').css('display')=='block'){	
		tempScrolled=$(document).scrollTop();
		$('#outerContainer').height(window.innerHeight).scrollTop(tempScrolled);				
	}
	imageUnit=unitW+30;
	if($('#album').width()>=1280){
		ulCol=3;	
	}else if($('#album').width()>=860){
		ulCol=2;	
	}else{
		ulCol=1;
	}
	$('#album h3, #album #innerScroll ul').width(imageUnit*ulCol);
	if(checker.isMobile){
		if(verticalScreen){	
			imgSize=unitW*ulCol-20;
			imgBorder=15;	
		}else{
			imgSize=unitW;	
			imgBorder=5;
		};
		$('#album #innerScroll ul li').width(imgSize).height(imgSize).css('padding',imgBorder);
		
		for(a=0;a<p3Cat.length; a++){
			photoList=p3Cat[a][1];
			for(b=0;b<photoList.length; b++){
				if(photoList[b][0]>=photoList[b][1]){
					imgW=imgSize;
					imgH=Math.round(imgSize/photoList[b][0]*photoList[b][1]);
					imgL=imgBorder;
					imgT=(imgSize-imgH)/2+imgBorder;
				}else{
					imgH=imgSize;
					imgW=Math.round(imgSize/photoList[b][1]*photoList[b][0]);
					imgT=imgBorder;
					imgL=(imgSize-imgW)/2+imgBorder;
				};
				$('#album ul#'+p3Cat[a][0]+' li#num'+(b+1)+' img').width(imgW).height(imgH).css('left',imgL).css('top',imgT);
			};
		};
	};
	/*for(a=0; a<p3Cat.length; a++){
		if($('#album ul#'+p3Cat[a][0]).height()>=$(window).height()){
			$('#album ul#'+p3Cat[a][0]).css('position','relative').css('left',0).css('top',0);
			$('#album #closeBTN').css('right','40px');
			$('#album #innerScroll').css('width','100%');		 
		}else{
			tempTop=($(window).height()-$('#album ul#'+p3Cat[a][0]).height())/3
			$('#album ul#'+p3Cat[a][0]).css('position','absolute').css('left',15).css('top',tempTop);  
			$('#album #closeBTN').css('right','20px');
			$('#album  #innerScroll ul#'+p3Cat[a][0]).height(Math.round(photoList.length/3)*280);
			$('#album  #innerScroll ul#'+p3Cat[a][0]).height(Math.round(photoList.length/2)*415);
			$('#album #innerScroll').css('width','870px');
		}
	}*/
	scrollPage();
}
function scrollPage(){
	Scrolled=$(document).scrollTop();
	for(a=3; a>=1; a--){
		if(Scrolled+5>=$('#page'+a).offset().top){
			currPage=a;
			break;
		}
	}
	if($('#album').css('display')!='none'){	 
			for(a=0; a<p3Cat.length; a++){
			if($('#album').data('cat')==p3Cat[a][0]){
				_gaq.push(['_trackEvent', 'Visit', 'Page', 4+a]);
				window.location.hash='#'+p3Cat[a][0];
				$(document).scrollTop(Scrolled);
				break;
			}
		} 
	}else{			
		for(a=3; a>=1; a--){
			if(Scrolled+5>=$('#page'+a).offset().top){
				_gaq.push(['_trackEvent', 'Visit', 'Page', a]);	
				window.location.hash='#'+pages[(a-1)];
				break;
			}
		}
	}
  for(a=1; a<=3; a++){
	if(currPage==a){
	  $('#menu'+a).addClass('menuActive').removeClass('menuBTN'); 	  
	}else{
	  $('#menu'+a).removeClass('menuActive').addClass('menuBTN'); 
	}
  }   
  
  /*
  //page2 -- bg2  
  //if(!checker.isMobile&&(!$.browser.msie||$.browser.version>=9)){
  if(!checker.isMobile&&$.browser.msie&&$.browser.version>=10){
	p2BG2_effStart=$('#page2').offset().top-windowSizeFX('winH');  
	p2BG2_effEnd=$('#page2').offset().top+$('#page2').height();  
	//p2BG2_startPost=$('#page2').height()-$('#p2BG2').height();
	p2BG2_startPost=$('#page2').height()-$('#p2BG2').height();
	if(Scrolled<=p2BG2_effStart){
	  //p2BG2_t=p2BG2_startPost;
	  p2BG2_t=p2BG2_startPost+$('#page2').offset().top-Scrolled;
	}else if(Scrolled<=p2BG2_effEnd){
	  //p2BG2_t=(1-(Scrolled-p2BG2_effStart)/(p2BG2_effEnd-p2BG2_effStart))*p2BG2_startPost;
	  p2BG2_t=(1-(Scrolled-p2BG2_effStart)/(p2BG2_effEnd-p2BG2_effStart))*p2BG2_startPost+$('#page2').offset().top-Scrolled;
	}else{
	  //p2BG2_t=0;
	  p2BG2_t=$('#page2').offset().top-Scrolled;
	}
	$('#p2BG2').css('top',p2BG2_t);
  }  
  //page2 -- bg3  
  //if(!checker.isMobile&&(!$.browser.msie||$.browser.version>=9)){
  if(!checker.isMobile&&$.browser.msie&&$.browser.version>=10){
	p2BG3_effStart=$('#page2').offset().top-windowSizeFX('winH');  
	p2BG3_effEnd=$('#page2').offset().top+$('#page2').height();  
	p2BG3_startPost=$('#page2').height()-$('#p2BG3').height();
	if(Scrolled<=p2BG3_effStart){
	  //p2BG3_t=p2BG3_startPost;
	  p2BG3_t=p2BG3_startPost+$('#page2').offset().top-Scrolled;
	}else if(Scrolled<=p2BG3_effEnd){
	  //p2BG3_t=(1-(Scrolled-p2BG3_effStart)/(p2BG3_effEnd-p2BG3_effStart))*p2BG3_startPost;
	  p2BG3_t=(1-(Scrolled-p2BG3_effStart)/(p2BG3_effEnd-p2BG3_effStart))*p2BG3_startPost+$('#page2').offset().top-Scrolled;
	}else{
	  //p2BG3_t=0
	  p2BG3_t=0+$('#page2').offset().top-Scrolled;
	}
	$('#p2BG3').css('top',p2BG3_t);
  };  
  //page2 
  if(Scrolled<=($('#page2').offset().top+$('#page2').height()+10)){	
	$('#p2Float').show();//.css('opacity',1);
	$('#p2BG1').show();
	$('#p2BG2').show();//.css('opacity',1);
	$('#p2BG3').show();//.css('opacity',1);
  }else{
	$('#p2Float').hide();//.css('opacity',0);
	if(!checker.isMobile){
	  $('#p2BG1').hide();
	}
	$('#p2BG2').hide();//.css('opacity',0);
	$('#p2BG3').hide();//.css('opacity',0);
  } 
  
  */
}
function gotoPage(trg){	
  _gaq.push(['_trackEvent', 'btn_page'+trg, 'clicked']);
  num=$('#page'+trg).offset().top;  
  $("html, body").stop().animate({scrollTop:num},700);
}
function windowSizeFX(trg){
  /*@cc_on 
  @if (@_jscript)
  var window_height = document.documentElement.clientHeight;
  var window_width  = document.documentElement.clientWidth;
  @else */ 
  var window_height = window.innerHeight;
  var window_width  = window.innerWidth;
  /* @end @*/
  if (trg=='winW'){
	return window_width;
  }else if (trg=='winH'){
	return window_height;
  }
}