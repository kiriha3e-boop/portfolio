// ハンバーガーメニュー↓

const hum =document.querySelector('.hamuburger');
const menu = document.querySelector('.sp-nav');



hum.addEventListener('click',() => {
    hum.classList.toggle('active');
    menu.classList.toggle('open');
});
// ハンバーガーメニュー↑




// ★のアニメーション

// ページ内のすべての星を取得
const stars = document.querySelectorAll(".title-star");

// 星を1つずつ監視する
stars.forEach((star) => {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            // 星が画面に入ったら
            if (entry.isIntersecting) {

                // アニメーション開始
                star.classList.add("is-visible");

                // 一度表示したら監視終了
                observer.unobserve(star);
            }

        });

    });

    // 星の監視を開始
    observer.observe(star);

});


// 降ってくる星のアニメーション

// 装飾を表示する場所
const container = document.getElementById("falling-items");

// 使用する画像
const images = [
    "img/ただの星ドットグラデ.png",
     "img/ただの星ドットグラデ.png",
     "img/ただの星ドットグラデ.png"
];

// 星やハートを作る関数
function createFallingItem() {

    // 新しい画像を作る
    const item = document.createElement("img");

    // ランダムに画像を選ぶ
    const randomImage = Math.floor(Math.random() * images.length);

    item.src = images[randomImage];

    // CSSクラスを追加
    item.classList.add("falling-item");

    // 横の位置をランダムにする
    item.style.left = Math.random() * 100 + "vw";

    // 大きさをランダムにする
    item.style.width = Math.random() * 20 + 20 + "px";

    // 落ちる時間をランダムにする
    item.style.animationDuration = Math.random() * 3 + 3 + "s";

    // HTMLに追加
    container.appendChild(item);

    // 6秒後に削除
    setTimeout(() => {
        item.remove();
    }, 6000);
}

// 0.5秒ごとに画像を降らせる
setInterval(createFallingItem, 500);
