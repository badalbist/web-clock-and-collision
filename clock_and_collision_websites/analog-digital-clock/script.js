function showClock() {
    let time = new Date();

    let h = time.getHours();
    let m = time.getMinutes();
    let s = time.getSeconds();

    let hourAngle = (h % 12) * 30 + m * 0.5;
    let minuteAngle = m * 6;
    let secondAngle = s * 6;

    document.getElementById("hour").style.transform =
        "translateX(-50%) rotate(" + hourAngle + "deg)";

    document.getElementById("minute").style.transform =
        "translateX(-50%) rotate(" + minuteAngle + "deg)";

    document.getElementById("second").style.transform =
        "translateX(-50%) rotate(" + secondAngle + "deg)";

    let digitalTime =
        String(h).padStart(2, "0") + ":" +
        String(m).padStart(2, "0") + ":" +
        String(s).padStart(2, "0");

    document.getElementById("digital").innerHTML = digitalTime;
}

setInterval(showClock, 1000);
showClock();
