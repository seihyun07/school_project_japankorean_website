const winterBtn = document.getElementById("winterBtn");
const summerBtn = document.getElementById("summerBtn");

const winter = document.getElementById("winter-section");
const summer = document.getElementById("summer-section");

const header = document.getElementById("header");
const title = document.getElementById("title");

const progress = document.getElementById("progress");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTalk = document.getElementById("modalTalk");
const modalTip = document.getElementById("modalTip");

const close = document.getElementById("close");

const data = [
    {
        title: "오도리 공원",
        desc: "삿포로 중심에 위치한 가장 유명한 공원으로 사계절 다양한 축제와 행사가 열린다. 겨울에는 눈축제의 메인 행사장이 되고, 여름에는 맥주 가든이 운영된다.",
        talk: "일본어 : 写真を撮ってもいいですか？<br>독음 : 샤신오 톳테모 이이데스카?<br>뜻 : 사진을 찍어도 될까요?",
        tip: "💡 꿀팁 : 공원 중앙 전망대에 올라가면 삿포로 시내를 한눈에 볼 수 있다."
    },
    {
        title: "삿포로 맥주 박물관",
        desc: "일본 맥주의 역사를 배울 수 있는 박물관이다. 삿포로 맥주의 제조 과정과 역사 자료를 전시하고 있으며 시음 체험도 가능하다.",
        talk: "일본어 : おすすめは何ですか？<br>독음 : 오스스메와 난데스카?<br>뜻 : 추천 메뉴가 무엇인가요?",
        tip: "💡 꿀팁 : 박물관 관람은 무료이며 시음 코너는 별도 요금이 있다."
    },
    {
        title: "스스키노 거리",
        desc: "삿포로 최대 번화가이다. 음식점과 쇼핑 시설이 많아 저녁 시간에 가장 활기가 넘친다.",
        talk: "일본어 : ありがとうございます。<br>독음 : 아리가토 고자이마스.<br>뜻 : 감사합니다.",
        tip: "💡 꿀팁 : 늦은 밤에도 사람이 많지만 횡단보도와 신호를 잘 지켜 이동하자."
    }
];

function resetProgress() {
    if (window.innerWidth <= 768) {
        progress.style.width = "8px";
        progress.style.height = "0%";
    } else {
        progress.style.height = "8px";
        progress.style.width = "0%";
    }
}

function showWinter() {
    winter.classList.add("active");
    summer.classList.remove("active");

    winterBtn.classList.add("active");
    summerBtn.classList.remove("active");

    header.classList.remove("summer-header");
    header.classList.add("winter-header");

    title.innerText = "낭만의 겨울 도시, 삿포로";
    progress.style.background = "#4aa3ff";

    resetProgress();
}

function showSummer() {
    summer.classList.add("active");
    winter.classList.remove("active");

    summerBtn.classList.add("active");
    winterBtn.classList.remove("active");

    header.classList.remove("winter-header");
    header.classList.add("summer-header");

    title.innerText = "시원한 여름의 낙원, 삿포로";
    progress.style.background = "#3da84f";

    resetProgress();
}

winterBtn.addEventListener("click", showWinter);
summerBtn.addEventListener("click", showSummer);

const nodes = document.querySelectorAll(".node");

nodes.forEach(node => {
    node.addEventListener("click", () => {
        const index = Number(node.dataset.index);

        modal.classList.add("active");
        modalTitle.innerHTML = data[index].title;
        modalDesc.innerHTML = data[index].desc;
        modalTalk.innerHTML = data[index].talk;
        modalTip.innerHTML = data[index].tip;

        if (window.innerWidth <= 768) {
            if (index === 0) progress.style.height = "0%";
            if (index === 1) progress.style.height = "50%";
            if (index === 2) progress.style.height = "100%";
        } else {
            if (index === 0) progress.style.width = "0%";
            if (index === 1) progress.style.width = "50%";
            if (index === 2) progress.style.width = "100%";
        }
    });
});

close.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.classList.remove("active");
    }
});

window.addEventListener("resize", resetProgress);

// 초기화 실행
resetProgress();