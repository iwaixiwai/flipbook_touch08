// スマホでフリップブックを再現
// by Toshio Iwai 2025/12/06

let gif;
let gif2;
let title;
let index = 0;
let index_old;
let maxFrame;
let uX, uY;
let uX_min, uX_max;
let snd = [];
let bar_y;
let shift_x, shift_y;
let touch_onoff = 0;
let count = 0;
let end_count = 0;
let title_fade = 255;
let title_onoff = 0;
let time = 0;

// GIFアニメと音を読み込む

function preload() {
  
  title = loadImage("flipbook_title03.png");
  gif = loadImage("階段を降りる人アニメ正方形.gif");
  gif2 = loadImage("階段を降りる人アニメ正方形ぶれ2.gif");

  snd[0] = loadSound('flipbook01_short.wav');
  snd[1] = loadSound('flipbook02_short.wav');
  snd[2] = loadSound('flipbook03_short.wav');
}

function setup() 
{
  
  //スクロールを固定
  
    window.addEventListener("touchstart", function (event) { event.preventDefault(); }, { passive: false });
  window.addEventListener("touchmove", function (event) { event.preventDefault(); }, { passive: false });

  // 画面の縦横比を判定
  // 画像の大きさと位置を決定

  if(windowWidth < windowHeight)
  {
    ww = windowWidth;
    wh = windowWidth*1.2;
    shift_x = 0;
    shift_y = (windowHeight - wh)/2;
  }
  else
  {
    ww = windowHeight*0.8333;
    wh = windowHeight;
    shift_x = (windowWidth - ww)/2;
    shift_y = 0;
  }
    
  createCanvas(windowWidth, windowHeight);
  bar_y = wh*0.86;

  // GIFアニメの最大フレーム数
  maxFrame = gif.numFrames() - 1;

  title_onoff = 2;
  count = 12; 

}

function draw() 
{
  background(255);
  tint(255, 255);  // 透明度

  translate(shift_x,shift_y);

  // タッチがある場合はタッチ座標を使用し、ない場合はマウス座標を使用

     if (touches.length > 0) {
        uX = touches[0].x;
        uY = touches[0].y;
      } else {
        uX = mouseX;
        uY = mouseY;
      }

  // タッチの左端と右端を決定
  uX_min = ww*0.1+shift_x;
  uX_max = ww*0.9+shift_x;
  
  if(uX>=uX_min && uX<=uX_max)
  {
    index = (int)(map(uX, uX_min, uX_max, 0, maxFrame));
  }

  if(uX<uX_min)
  {
    index = 0;
  }
  
  if(uX>uX_max)
  {
    index = maxFrame;
  }

  if(index == index_old)
  {
    time++;      
  }
  
 // 表示フレームが変わったときに音を鳴らす
 // 音は３音を順番に
  if(index != index_old)
  {
    time = 0;
    snd[index%3].stop();
    snd[index%3].play();
    
    if(title_onoff == 0)
    {
      title_onoff = 1;
      count = 0;
    }
    if(count > 12)
    {
      title_onoff = 2;
      count = 200; // タイトル表示までの時間設定
    }
  }
  
  // GIFアニメの表示フレームをセット
  gif.setFrame(index);
  gif2.setFrame(index_old);
  
  // GIFアニメのフレーム表示
  image(gif, 0, 0, ww,ww);

  if(time == 0)
  {
    // 一瞬だけぶれたgif2の画像を表示
    image(gif2, 0, 0, ww,ww);
  }
  
  // さわるバーを描く
  fill(255,200,200);
  noStroke();
  rect(ww*0.1, bar_y, ww*0.8, ww*0.1);
  ellipse(ww*0.1, bar_y+ww*0.05, ww*0.1, ww*0.1);
  ellipse(ww*0.9, bar_y+ww*0.05, ww*0.1, ww*0.1);
  
  // 文字の設定
  fill(255);
  textAlign(CENTER);
  textSize(ww*0.07);

  // ページ数表示
  text(index+1, ww/2, bar_y+ww*0.075);

  index_old = index;
  
  // タイトル画像を重ねる フェードインアウト
  if(count >= 0 && count < 12)
  {
    title_fade = 255 - count * 25;
    if(title_fade < 0) title_fade = 0;
    tint(255, title_fade);  // 透明度
    image(title, 0, 0, ww,ww);
  }
  
  if(title_onoff == 1)
  {
    count++;
    if(count > 12)
    {
      title_onoff = 2;
      count = 200;
    }
  }
  
  if(!touch_onoff && title_onoff == 2)
  {
    count--;
    if(count < 0)
    {
      count = 0;
      title_onoff = 0;
    }
  }
}

// マウスボタンチェック
function mousePressed() 
{
    snd[0].play();
          uX = mouseX;
        uY = mouseY;
  touch_onoff = true;
  if(title_onoff == 0)
  {
    title_onoff = 1;
    count = 0;
  }
}


function mouseReleased() 
{
  touch_onoff = false;
}

// タッチチェック
function touchStarted() 
{
  touch_onoff = true;
  if(title_onoff == 0)
  {
    title_onoff = 1;
    count = 0;
  }
}

function touchEnded() 
{
  touch_onoff = false;
}
