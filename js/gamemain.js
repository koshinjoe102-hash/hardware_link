(function(){
	
	window.onload=function (){
			var canvas, exportRoot ;
		
			input_txt = document.getElementById("input_txt");
			
			canvas = document.getElementById("canvas");
			images = images||{};
		
			var manifest = [
				{src:"images/logo.png", id:"logo"},
				{src:"images/flatscreen32307_640.png", id:"flatscreen32307_640"},
				{src:"images/Allinone.png", id:"Allinone"},
				{src:"images/network4348660.png", id:"network4348660"},
				{src:"images/p1.png", id:"p1"},
				{src:"images/p2.png", id:"p2"},
				{src:"images/p3.png", id:"p3"},
				{src:"images/p4.png", id:"p4"},
				{src:"images/p5.png", id:"p5"},
				{src:"images/p6.png", id:"p6"},
				{src:"images/p8.png", id:"p8"},
				{src:"images/p10.png", id:"p10"},
				{src:"images/p11.png", id:"p11"},
				{src:"sounds/bg.mp3", id:"bg"},
				{src:"sounds/right.mp3", id:"right"},
				{src:"sounds/fail.mp3", id:"fail"},
				{src:"sounds/applaud.mp3", id:"applaud"},
				{src:"sounds/next.mp3", id:"next"},
				{src:"sounds/ball.mp3", id:"ball"},
				{src:"sounds/dang.mp3", id:"dang"}
			];
		
			//自訂
			var bar, stage_loader;
			//載入中 進度條
			stage_loader = new createjs.Stage(canvas);
			var container_loader = new createjs.Container();
			stage_loader.addChild(container_loader);
			var bar_container = new createjs.Shape();
			bar_container.graphics.beginFill("#000").drawRect(0, 0, 400, 20); //進度條底
			bar_container.x = canvas.width/2 - 200;
			bar_container.y = canvas.height/2 + 10;
			container_loader.addChild(bar_container);
			bar = new createjs.Shape();
			bar.graphics.beginFill("#ff0000").drawRect(0, 0, 400, 20); //進度條
			bar.x = bar_container.x;
			bar.y = bar_container.y;
			container_loader.addChild(bar);
			var loader_text = new createjs.Text("HELLO","2.5em 微軟正黑體","#000");
			loader_text.x = bar_container.x + 40;
			loader_text.y = bar_container.y - 80;
			loader_text.text = "遊戲努力載入中..." ;
			container_loader.addChild(loader_text);
			var load_detail_ary = [" "];
			var load_detail = new createjs.Text(load_detail_ary[0],"1em 微軟正黑體","#000");
			load_detail.x = loader_text.x + loader_text.getBounds().width / 2 + load_detail.getBounds().width / 2;
			load_detail.y = loader_text.y + 120;
			load_detail.textAlign = "center";
			load_detail.lineHeight = 20;
			container_loader.addChild(load_detail);
			stage_loader.update();
			//進度條 結束
			
			createjs.Sound.registerPlugins([createjs.WebAudioPlugin, createjs.HTMLAudioPlugin]);
			var loader = new createjs.LoadQueue(false);
			loader.installPlugin(createjs.Sound);
			loader.addEventListener("fileload", handleFileLoad);
			loader.addEventListener("filestart", handleSingleFileLoadStart);
			loader.addEventListener("progress", function(evt){handleFileProgress(evt)}); //載入進度
			loader.addEventListener("complete", handleComplete);
			loader.loadManifest(manifest);
		
		function handleFileLoad(evt) {
			if (evt.item.type == "image") { images[evt.item.id] = evt.result; }
		}
		function handleSingleFileLoadStart(evt){
			load_detail_ary = [evt.item.type + " : " + evt.item.id].concat(load_detail_ary); //在陣列開頭插入文字
			load_detail_ary = load_detail_ary.slice(0,5); //取出前五個
			load_detail.text = load_detail_ary.join("\n").concat("\n...");
			load_detail.x = loader_text.x + loader_text.getBounds().width / 2 + load_detail.getBounds().width / 2;
		}
		function handleFileProgress(evt){
			bar.scaleX = evt.target.progress; //進度條尺寸
			stage_loader.update();
		}
		
		function handleComplete() {
			stage_loader = null;  //檔案載入完畢，清除進度條
			
			exportRoot = new lib.game();
			
			stage = new createjs.Stage(canvas);
			stage.addChild(exportRoot);
			stage.update();
			stage.enableMouseOver();
		
			gameJsFn();
			
			createjs.Ticker.framerate = 15;
			createjs.Ticker.addEventListener("tick", stage);
		}
		
	}

	function resize_canvas(){
		now_sc = $(window).width()/ $(window).height();
		set_sc = 16 / 9;
		if(now_sc <= set_sc){
			scale=($(window).width()/1366);
		}else{
			scale=($(window).height()/768);
		}
		$("#wrapper").css("width",1366*scale);
		$("#wrapper").css("height",768*scale);
		var si = Math.floor(60*scale);
		$(input_min).css("font-size",si);
		$(input_max).css("font-size",si);
	}

	$(window).resize(function() {
		resize_canvas();
	});
	resize_canvas();

	function gameJsFn(){
		createjs.Touch.enable(stage); //允許觸控

		console.log("校園文化製作 https://www.eduweb.com.tw/",);
		
		root.edulogo.addEventListener("click",function(){
			window.open(' https://www.eduweb.com.tw/ ', '校園文化');
		})
		
		root.musBtn.addEventListener("mouseover",function(){
			
		});
		root.musBtn.addEventListener("click",function(){
			mus_bo = !mus_bo;
			if(mus_bo){
				createjs.Sound.muted = false;//在行動裝置無效
				[].slice.call(document.querySelectorAll('audio')).forEach(function(audio) { audio.muted = false; });
			}else{
				createjs.Sound.muted = true;//在行動裝置無效
				[].slice.call(document.querySelectorAll('audio')).forEach(function(audio) { audio.muted = true; });
			}
			root.musBtn.gotoAndStop(Number(mus_bo));
		});
		mus_bo = true;
		root.musBtn.cursor = "pointer";
		root.musBtn.hitArea = root.musBtn.getChildAt(0);
		root.musBtn.gotoAndStop(1);

		var connectTarget = null,
			connectLast = null,
			qusAry = [],
			ansAry = [],
			level = 0;
		var showOkNoBtn = true; //每次連線時顯示確定/再想想按鈕
		var shape = new createjs.Shape(),
			shape2 = new createjs.Shape(),
			color = "#FF0000",
			color2 = "#FFCC00",
			size = 6;
		var okBtn = new lib.okBtn(),
			noBtn = new lib.noBtn(),
			closeBtn = new lib.closeBtn(),
			lotteryMc = new lib.lotteryMc();
		var clearBo;
		var st;
		root.stop();
		root.startBtn.addEventListener("click",function(){
			root.gotoAndStop(1);
			stage.update();
			// init
			stage.addChild(shape2);
			stage.addChild(shape);
			stage.addChild(okBtn);
			new createjs.ButtonHelper(okBtn, 0, 1, 2);
			stage.addChild(noBtn);
			new createjs.ButtonHelper(noBtn, 0, 1, 2);
			stage.addChild(lotteryMc);
			lotteryMc.x = 280;
			lotteryMc.y = 170;
			lotteryMc.scaleX = lotteryMc.scaleY = .9;
			lotteryMc.cursor = "auto";
			stage.addChild(closeBtn);
			closeBtn.x = 1060;
			closeBtn.y = 100;
			new createjs.ButtonHelper(closeBtn, 0, 1, 2);
			connectTarget = null;
			level = 0;
			var _l = root.e0.totalFrames;
			// random qusAry
			var ary = [];
			for(var v=0;v<_l;v++){
				ary.push(v);
			}
			for(var l=0;l<_l;l++){
				var ary0 = [0,1,2];
				var ary1 = [];
				ary1.push(ary.splice(Math.floor(Math.random()*ary.length),1)[0])
				for(var a = 0;a<3;a++){
					ary1.push(ary0.splice(Math.floor(Math.random()*ary0.length),1)[0]);
				}
				qusAry.push(ary1);
			}
			// save ansAry [ [E to F 0-2] , [F to G 0-2] ]
			ansAry = [Array(3),Array(3)];
			game_init();
			game_showFn();
			
			createjs.Sound.stop();
			createjs.Sound.play("bg", {loop:-1});
		});
		function game_exit(){
			for(var i=0;i<=2;i++){
				root["a"+i].removeEventListener("click",clickFn);
				root["b"+i].removeEventListener("click",clickFn);
				root["c"+i].removeEventListener("click",clickFn);
			}
			okBtn.removeEventListener("click",okBtnFn);
			okBtn.removeEventListener("click",noBtnFn);
		}
		function game_init(){
			for(var i=0;i<=2;i++){
				root["a"+i].ty = "a"; //ty:記錄按鈕本身為a/b/c排
				root["b"+i].ty = "b";
				root["c"+i].ty = "c";
				root["a"+i].na = i; //na:記錄按鈕本身為第0/1/2個
				root["b"+i].na = i;
				root["c"+i].na = i;
				root["a"+i].as = qusAry[level*3][i+1]; //na:記錄按鈕應該連到對應排的第0/1/2個
				root["b"+i].as = qusAry[level*3+1][i+1];
				root["c"+i].as = qusAry[level*3+2][i+1];
				root["a"+i].addEventListener("click",clickFn);
				root["b"+i].addEventListener("click",clickFn);
				root["c"+i].addEventListener("click",clickFn);
				root["a"+i].cursor = "pointer";
				root["b"+i].cursor = "pointer";
				root["c"+i].cursor = "pointer";
			}
			okBtn.addEventListener("click",okBtnFn);
			noBtn.addEventListener("click",noBtnFn);
			root.lotteryBtn.addEventListener("click",lotteryFn);
			root.tipMc.stop();
			lotteryMc.visible = false;
			closeBtn.visible = false;
			
			// draw ansAry
			shape2.graphics.clear();
			shape2.graphics.beginStroke(color2)
						.setStrokeStyle(size, "round");
			var tAry = ['a','b','d','c'];
			for(var i0=0;i0<=1;i0++){
				for(var i1=0;i1<=2;i1++){
					if(ansAry[i0][i1]!=undefined){
						var dd = root['d'+tAry[i0+i0]+i1],
							dt = root['d'+tAry[i0+i0+1]+ansAry[i0][i1]],
							_p = 12;
						shape2.graphics.moveTo(dd.x+_p, dd.y+_p)
										.lineTo(dt.x+_p,dt.y+_p);
					}
				}
			}
			
		}
		function game_showFn(){
			var ary = [qusAry[level*3][0],qusAry[level*3+1][0],qusAry[level*3+2][0]];
			for(var i=0;i<3;i++){
				root["e"+i].gotoAndStop(ary[qusAry[level*3][i+1]]);
				root["f"+i].gotoAndStop(ary[qusAry[level*3+1][i+1]]);
				root["g"+i].gotoAndStop(ary[qusAry[level*3+2][i+1]]);
			}
			btnShowFn();
			okBtn.visible = false;
			noBtn.visible = false;

			var aAry = getAnsListFn();
			for(var a in aAry){
				aAry[a].alpha = .5;
				btnChangeFn(aAry[a], false);
			}
			stage.update();
		}
		function btnShowFn(){
			for(var i=0;i<3;i++){
				btnChangeFn(root["a"+i],true);
				btnChangeFn(root["b"+i],true);
				btnChangeFn(root["c"+i],true);
			}
		}
		//點亮下一步要點擊的按鈕，點暗其他按鈕
		function game_hideFn(_obj){
			btnShowFn();
			for(var i=0;i<3;i++){
				btnChangeFn(root[_obj.ty+i],false);
				switch(_obj.ty){
					case 'a':
					btnChangeFn(root["c"+i],false);
					break;
					case 'b':
					btnChangeFn(root["a"+i],false);
					break;
					case 'c':
					btnChangeFn(root["a"+i],false);
					break;
				}
			}
			_obj.alpha = 1;			
			showRedFrame(_obj, "freeze"); //本按鈕顯示靜止紅框
			var aAry = getAnsListFn(_obj.ty);
			for(var a in aAry){
				btnChangeFn(aAry[a],false);
			}
			stage.update(); //立即更新
		}
		//點擊三排按鈕
		function clickFn(e){
			if(e.currentTarget.cursor=="auto"||connectTarget){
				return;
			}
			createjs.Sound.play("dang", {loop:0});
			if(connectLast){
				connectTarget = e.currentTarget;
				var ty = connectTarget.ty;				
				if(showOkNoBtn){
					noBtn.x = root["d"+ty+connectTarget.na].x-150;
					okBtn.x = noBtn.x-150;
					okBtn.y = noBtn.y = root["d"+ty+connectTarget.na].y-20;
					okBtn.visible = noBtn.visible = true;
				}
				if(!createjs.Touch.isSupported()) stage.removeEventListener("stagemousemove",drawAutoFn);
				for(var i=0; i<3; i++){
					if(i==connectTarget.na) showRedFrame(root[ty+i],"freeze");
					else showRedFrame(root[ty+i],"off");
				}
				drawAutoFn();
				if(!showOkNoBtn){okBtnFn(e);}
			}else{
				if(e.currentTarget.ty != "a"){
					return;
				}
				connectLast = e.currentTarget;
				drawAutoFn();
				game_hideFn(connectLast);
				if(!createjs.Touch.isSupported()) stage.addEventListener("stagemousemove",drawAutoFn);
			}
		}
		function btnChangeFn(obj,bo){
			if(bo){
				obj.alpha = 1;
				obj.cursor = "pointer";
				showRedFrame(obj, "blink");
			}else{
				obj.alpha = 0.5;
				obj.cursor = "auto";
				showRedFrame(obj, "off");
			}
		}
		function getAnsListFn(ty){
			var listAry = [];
			for(var i0=0;i0<=1;i0++){
				for(var i1=0;i1<=2;i1++){
					if(ansAry[i0][i1]!=undefined){
						if(i0 == 0){
							listAry.push(root['a' + i1]);
							
							if(ty == 'a'){
								listAry.push(root["b" + ansAry[0][i1]]);
							}
						}
						if(i0 == 1){
							listAry.push(root['c' + ansAry[1][i1]]);
							if(ty == 'c'){
								listAry.push(root['b' + ansAry[1][i1]]);
							}
						}
					}
					if(!ty && i0 == 0){
						listAry.push(root['b' + i1]);
						listAry.push(root['c' + i1]);
					}
				}
			}
			return listAry;
		}
		function isGameClearFn(){
			for(var i=0;i<=1;i++){
				for(var o=0;o<=2;o++){
					if(ansAry[i][o] == undefined){
						return false;
					}
				}
			}
			level++;
			ansAry = [Array(3),Array(3)];
			return true;
		}
		function isConnectRightFn(){
			var bo = false;
			if(connectLast.ty==connectTarget.ty){
				return bo;
			}
			if(connectLast.as==connectTarget.as){
				if(connectLast.ty == "a"){
					// 'A' > B
					ansAry[0][connectLast.na] = connectTarget.na;
				}
				if(connectTarget.ty == "c"){
					// B > 'C'
					ansAry[1][connectLast.na] = connectTarget.na;
				}
				bo = true;
			}
			return bo;
		}
		function okBtnFn(e){
			createjs.Sound.play("dang", {loop:0});
			var bo = isConnectRightFn();
			shape.graphics.clear();
			shape2.graphics.clear();
			okBtn.visible = noBtn.visible = false;
			clearBo = isGameClearFn();
			game_exit();
			if(bo){
				root.gotoAndStop(2);
				createjs.Sound.stop();
				createjs.Sound.play("right", {loop:-1});
				clockNum = 10;
				if(connectTarget.ty == "c"){
					connectLast = null;
					connectTarget = null;
				}else{
					connectLast = connectTarget;
					connectTarget = null;
				}
			}else{
				root.gotoAndStop(3);
				createjs.Sound.stop();
				createjs.Sound.play("fail", {loop:-1});
				connectTarget = null;
				clockNum = 10;
			}
			setTimeout(function(){
				stage.addEventListener("click",nextQusFn);
				st2 = setInterval(st2Fn,100);
			},100);
		}
		function st2Fn(){
			if(--clockNum == 0){
				nextQusFn();
			}
		}
		function nextQusFn(){
			for(var i=0; i<2; i++){
				showRedFrame(root["a"+i], "off");
				showRedFrame(root["b"+i], "off");
				showRedFrame(root["c"+i], "off");
			}
			clearInterval(st2);
			stage.removeEventListener("click",nextQusFn);
			if(level == qusAry.length/3){ //遊戲結束
				root.gotoAndStop(4);
				createjs.Sound.stop();
				createjs.Sound.play("applaud", {loop:1});
				createjs.Touch.disable(stage);
				return;
			}
			root.gotoAndStop(1);
			createjs.Sound.stop();
			createjs.Sound.play("bg", {loop:-1});
			if(clearBo){
				createjs.Sound.play("next", {loop:0});
			}
			stage.update();
			game_init();
			game_showFn();
			if(connectLast){
				//drawAutoFn();
				game_hideFn(connectLast);
				if(!createjs.Touch.isSupported()) stage.addEventListener("stagemousemove",drawAutoFn);
			}
		}
		function noBtnFn(e){
			createjs.Sound.play("dang", {loop:0});
			for(var i=0; i<3; i++){
				if(root[connectTarget.ty+i].alpha == 1) showRedFrame(root[connectTarget.ty+i],"blink");
			}
			connectTarget = null;
			okBtn.visible = noBtn.visible = false;
			shape.graphics.clear(); //清除紅線
			if(!createjs.Touch.isSupported()) stage.addEventListener("stagemousemove",drawAutoFn);
		}
		function lotteryFn(e){
			createjs.Sound.play("dang", {loop:0});
			game_exit();
			$("#input_min").css("display","block");
			$("#input_max").css("display","block");
			lotteryMc.visible = true;
			closeBtn.visible = true;
			lotteryMc.gotoAndPlay(0);
			lotteryMc.btn.addEventListener("click",extractFn);
			closeBtn.addEventListener("click",closeFn);
			if(!createjs.Touch.isSupported()) stage.removeEventListener("stagemousemove",drawAutoFn);
		}
		function extractFn(e){
			if(lotteryMc.btn.alpha<1){
				return;
			}
			createjs.Sound.play("dang", {loop:0});
			if(qNumberAry.length==0){
				alert("抽號已重置");
				changeQAryFn();
			}
			lotteryMc.txt.text = '';
			lotteryMc.btn.alpha = .5;
			closeBtn.alpha = .5;
			lotteryMc.gotoAndPlay(19);
			
			st = setInterval(sttFn,100)
				
		}

		function sttFn(){
			if(lotteryMc.currentFrame <= 30){
				return;
			}
			createjs.Sound.play("ball", {loop:1});
			lotteryMc.btn.alpha = 1;
			closeBtn.alpha = 1;
			var i = extractQAryFn();
			root.tipMc.gotoAndStop(1);
			stage.update();
			root.tipMc.txt.text = i;
			lotteryMc.txt.text = i;
			clearInterval(st);
		};

		function closeFn(){
			if(closeBtn.alpha<1){
				return;
			}
			createjs.Sound.play("dang", {loop:0});
			game_init();
			$("#input_min").css("display","none");
			$("#input_max").css("display","none");
			lotteryMc.visible = false;
			closeBtn.visible = false;
			lotteryMc.gotoAndStop(0);
			lotteryMc.txt.text = '';
			lotteryMc.btn.removeEventListener("click",extractFn);
			closeBtn.removeEventListener("click",closeFn);
			if(connectLast){
				if(!createjs.Touch.isSupported()) stage.addEventListener("stagemousemove",drawAutoFn);
			}
		}
		function drawAutoFn(){// draw ansAry
			shape.graphics.clear();
			shape.graphics.beginStroke(color)
						.setStrokeStyle(size, "round");
			var _p = 12;
			var dd = null,
				dt = null,
				dAry = [],
				_x = stage.mouseX,
				_y = stage.mouseY;
			if(connectLast.ty=="a"){
				dd = root["da"+connectLast.na];
				dt = "db";
				dAry=[root.b0,root.b1,root.b2];
			}else{
				dd = root["dd"+connectLast.na];
				dt = "dc";
				dAry=[root.c0,root.c1,root.c2];
			}
			for(var i in dAry){
				var pt = dAry[i].globalToLocal(_x,_y);
				if(dAry[i].hitTest(pt.x,pt.y)&&dAry[i].cursor=="pointer"){
					dt = root[dt+dAry[i].na];
					shape.graphics.moveTo(dd.x+_p, dd.y+_p)
								.lineTo(dt.x+_p,dt.y+_p);
					return;
				}
			}
			if(!createjs.Touch.isSupported()) {
				_y = _y >= 70 ? _y:70;
				shape.graphics.moveTo(dd.x+_p, dd.y+_p)
							.lineTo(_x,_y);
			}
		}

		
		//控制左右按鈕紅框閃爍
		//參數 Object obj：包含有redframe的物件，例如 root[a0]
		//參數 String action："blink" or "freeze" or "off"
		function showRedFrame(obj, action){
			if( !obj.hasOwnProperty("redframe") ) {
				console.log("ERROR: ", obj, " has no redframe!");
				return;
			}
			switch (action) {
				case "blink":
					obj.redframe.gotoAndPlay(0); //按鈕紅框閃爍
					return;
				case "freeze":
					obj.redframe.gotoAndStop(0); //按鈕紅框靜止(顯示紅框)
					return;
				case "off":
					obj.redframe.gotoAndStop("empty"); //按鈕紅框不顯示
					return;			
				default:
					console.log("error: showRedFrame parameter");
					return;
			}
		}
	}
	
})();

var qMin = 1,
	qMax = 25,
	qNumberAry;
input_min.value = qMin;
input_max.value = qMax;
function extractQAryFn(){
	var i = qNumberAry[0];
	qNumberAry.splice(0,1);
	return i;
}
function changeQAryFn(){
	var min,max,ary;
	min = qMin < qMax ? qMin:qMax;
	max = qMin > qMax ? qMin:qMax;
	qNumberAry = [];
	ary = [];
	createjs.Sound.play("dang", {loop:0});
	for(var i = min;i<=max;i++){
		ary.push(i);
	}
	var el = ary.length;
	for(var e =0;e<el;e++){
		var r = Math.floor(Math.random()*ary.length);
		qNumberAry.push(ary[r]);
		ary.splice(r,1)
	}
}
function changeInputMin(){
	var str = Number(input_min.value);
	if(str > 999 || str<=0){
		input_min.value = qMin;
		return;
	}
	qMin = str;
	input_min.value = qMin;
	changeQAryFn();
}
function changeInputMax(){
	var str = Number(input_max.value);
	if(str > 999 || str<=0){
		input_max.value = qMax;
		return;
	}
	qMax = str;
	input_max.value = qMax;
	changeQAryFn();
}
changeQAryFn();