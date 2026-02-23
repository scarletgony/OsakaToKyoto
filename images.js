// 구글 이미지 검색에서 복사한 이미지 URL을 여기에 붙여넣어서 사용하세요.
// 예시: "d1-1400-main": "https://example.com/your-image.jpg"

const IMAGE_SOURCES = {
  // Day 1
  "d1-1400-main": "https://lh3.googleusercontent.com/p/AF1QipNVnDL3SvdLYdN5dmJkgUC37KPG6YLh4vI879MB=w426-h240-k-no",
  "d1-1500-main": "https://resources.matcha-jp.com/resize/480x2000/2018/08/29-61579.webp",
  "d1-1800-main": "https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1200,h_900/w_74,x_13,y_13,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/ciodbrftfyomtly2ra5q/%EC%98%A4%EC%82%AC%EC%B9%B4%EC%9D%B4%ED%83%80%EB%A7%88%EC%97%90%EC%95%BC%ED%82%A4%EB%8B%88%EC%BF%A0%EC%9D%B4%EC%B9%98%EA%B7%9C%EC%97%AC%EB%9F%AC%EC%A7%80%EC%A0%90.jpg",
  "d1-2000-main": "https://cdn.cheapoguides.com/wp-content/uploads/sites/3/2020/06/osaka-dotonbori-iStock-1138049211-1024x683.jpg",
  "d1-2100-main": "https://cdn.osaka-info.jp/page_translation/content/09e146a0-c320-11e9-a320-0af0cba29dd8.jpeg",

  // Day 2
  "d2-1100-main": "https://transcode-v2.app.engoo.com/image/fetch/f_auto,c_lfill,w_300,dpr_3/https://assets.app.engoo.com/images/42sZ3AJwVSSaXz3Xrg7ydu.jpeg",
  "d2-1830-main": "https://www.kyototourism.org/wp/wp-content/uploads/2021/01/1131_kyoto-tower.jpg",
  "d2-1900-main": "https://d1o84luq0jqpf6.cloudfront.net/rails/active_storage/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6NDg2MzAsInB1ciI6ImJsb2JfaWQifX0=--fa2f2cbb91526cf3e489bd79ea4218bf06dffe02/%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%B3%E3%82%B7%E3%83%A7%E3%83%83%E3%83%88%202024-09-25%20132240.jpg?locale=ko",
  "d2-2100-main": "https://img.freepik.com/premium-photo/kitano-tenmangu-shrine-plum-blossom-festival-spring-time-kyoto-japan_363815-2293.jpg",

  // Day 3
  "d3-0800-main": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM2Wts1P6dwmofp2cybhJtdM8SzhG7SpqOcQ&s",
  "d3-1000-main": "https://res.klook.com/image/upload/w_500,h_313,c_fill,q_85/activities/cag4dmwoyxegjjolg2n7.jpg",
  "d3-1300-main": "https://media.triple.guide/triple-cms/c_limit,f_auto,h_2048,w_2048/33b20b14-c81f-4424-b4b9-f7f7489530d3.jpeg",
  "d3-1530-main": "https://dry7pvlp22cox.cloudfront.net/mrt-images-prod/2025/01/10/JqtR/LizrK1tYm4.jpg",
  "d3-1900-main": "https://mblogthumb-phinf.pstatic.net/MjAyMzA2MTlfMTE1/MDAxNjg3MTgxNzMwNzcy.qr4Vttl6ExVyLhSjrrHdiw4G7c13GyJunt5cqgXXIv8g.yG-LnyLNFHNq4zBnRlfqubMPu1_Q_Kelln0_F69coYcg.JPEG.kyushu_blog/1687181675178.jpg?type=w800",

  // Day 4
  "d4-0900-main": "https://pic.k-cdn.media/2024/03/20240315-osaka-breakfast-img02.jpg",
  "d4-1100-main": "https://i.pinimg.com/736x/f1/11/a6/f111a64a047750e3a6b0cb135290099e.jpg",
};

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("img[data-image-key]").forEach((img) => {
    const key = img.getAttribute("data-image-key");
    if (!key) return;
    const src = IMAGE_SOURCES[key];
    if (src && typeof src === "string" && src.trim() !== "") {
      img.src = src;
    } else {
      // 이미지 URL이 설정되지 않은 경우에는 사진 영역을 숨겨서 깔끔하게 처리
      const media = img.closest(".place-media");
      if (media) {
        media.style.display = "none";
      } else {
        img.style.display = "none";
      }
    }
  });
});

