// =========================
// Elements
// =========================

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const openBtn = document.getElementById("openBtn");
const envelope = document.getElementById("envelope");

const typing = document.getElementById("typing");

const forgive = document.getElementById("forgive");

const popup = document.getElementById("popup");
const close = document.getElementById("close");

// =========================
// Message
// =========================

const message = `

انا اسف ليك ي قطتي علي الي حصل مني و علي اي حاجه انا عملتها قبل كداا زعلتك منيي و وعد مني الغلطه دي عمرها ما هتتكرر تاني ولا هي ولا اي حاجه عرفت انها بتدايقكك او بتزعلك لاني بحبك و مبحبش اشوفك زعلانه ولا مدايقه مني او من اي حاجه عموماا ونا والله عمري ما قصدت اني ادايقكك او ازعلك مني ولا جيه في بالي اعمل كدا لان بجد زعلك دا مش حاجه قليله بالنسبالي ونا زات نفسي بدايق لما بشوفك كدا
ونا هعوضك عن كل الي حصل و الزعل دا و بس والله ي دكتوره حبيبهه اتمني انك تفكري و تعدي الغلطه دي و نرجع احسن من لاول كمان لان اي حد بيغلط احنا مش ملايكه ونا اتعلمت من غلطي و مش عاوز اي حاجه غير انك تسامحيني عن الغلطه دي و نرجع احسن من الاول كمان 
و بس كداا بحبك اويي اويي اويي ي دكتوره حبييبه والله ❤️  بحبكك
`;

let i = 0;

// =========================
// Typing Effect
// =========================

function typeWriter(){

    if(i < message.length){

        typing.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter,40);

    }

}

// =========================
// Open Message Button
// =========================

openBtn.onclick = ()=>{

    page1.classList.remove("active");

    setTimeout(()=>{

        page2.classList.add("active");

    },500);

};

// =========================
// Envelope Click
// =========================

envelope.onclick = ()=>{

    envelope.style.transform="scale(.7)";

    envelope.style.opacity="0";

    setTimeout(()=>{

        page2.classList.remove("active");

        page3.classList.add("active");

        typeWriter();

    },700);

};

// =========================
// Forgive Button
// =========================

forgive.onclick = ()=>{

    popup.classList.add("show");

    confetti({

        particleCount:200,

        spread:130,

        origin:{y:.6}

    });

};

// =========================
// Close Popup
// =========================

close.onclick = ()=>{

    popup.classList.remove("show");

};

// =========================
// Close Popup Outside
// =========================

popup.onclick = (e)=>{

    if(e.target===popup){

        popup.classList.remove("show");

    }

};

// =========================
// Floating Hearts
// =========================

function createHeart(){

    const heart=document.createElement("div");

    const icons=["❤️","💕","💖","💗","🌸","✨"];

    heart.innerHTML=icons[Math.floor(Math.random()*icons.length)];

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.bottom="-40px";

    heart.style.fontSize=(20+Math.random()*20)+"px";

    heart.style.pointerEvents="none";

    heart.style.zIndex="999";

    document.body.appendChild(heart);

    let y=0;

    const move=setInterval(()=>{

        y+=3;

        heart.style.bottom=y+"px";

        heart.style.transform=`rotate(${y}deg)`;

        heart.style.opacity=1-(y/900);

        if(y>900){

            clearInterval(move);

            heart.remove();

        }

    },20);

}

setInterval(createHeart,1200);