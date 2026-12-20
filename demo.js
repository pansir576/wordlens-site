const byId = id => document.getElementById(id);
const words = {
  shore: ["/ʃɔːr/", "n. 岸，岸边，海滨"],
  sunset: ["/ˈsʌnset/", "n. 日落，晚霞"],
  golden: ["/ˈɡoʊldən/", "adj. 金色的，金黄的"]
};
const clips = {
  video: [
    ["The sun is setting behind the hills.", "太阳正落到山的另一边。"],
    ["Look at the golden light on the water.", "看水面上那片金色的光。"],
    ["The lighthouse is on our left.", "灯塔就在我们的左手边。"]
  ],
  audio: [
    ["Can you hear the waves?", "你听见海浪声了吗？"],
    ["Let's stay a little longer.", "我们再待一会儿吧。"],
    ["We can walk back along the shore.", "我们可以沿着海岸走回去。"]
  ]
};
let mode = "read";
let index = 0;
function choose(group, button) {
  for (const item of document.querySelectorAll(group)) {
    item.setAttribute("aria-pressed", String(item === button));
  }
}
function line() {
  const pair = clips[mode][index];
  byId("en").textContent = pair[0];
  byId("zh").textContent = pair[1];
}
for (const button of document.querySelectorAll("[data-word]")) {
  button.addEventListener("click", () => {
    const term = button.dataset.word;
    choose("[data-word]", button);
    byId("term").textContent = term;
    byId("sound").textContent = words[term][0];
    byId("meaning").textContent = words[term][1];
  });
}
for (const button of document.querySelectorAll("[data-mode]")) {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    index = 0;
    choose("[data-mode]", button);
    const reading = mode === "read";
    byId("read").hidden = !reading;
    byId("media").hidden = reading;
    byId("kind").textContent = {read:"TRAVEL JOURNAL", video:"VIDEO CAPTIONS", audio:"LIVE SPEECH"}[mode];
    byId("tip").textContent = {
      read: "试着点选示例中带下划线的英文单词。",
      video: "识别画面中的英文字幕，自动显示中文翻译。",
      audio: "把应用播放的英语转成文字，边听边看中文。"
    }[mode];
    if (!reading) {
      byId("source").textContent = mode === "video" ? "视频字幕识别" : "实时语音识别";
      line();
    }
  });
}
byId("next").addEventListener("click", () => {
  index = (index + 1) % clips[mode].length;
  line();
});
