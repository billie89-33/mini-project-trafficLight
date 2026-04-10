function trafficLight() {
    const colorInput = document.getElementById("check").value;
    const resultBox = document.getElementById("result");

    let trafficLightText = "";


    if (colorInput === "") {
        trafficLightText = "ใส่ข้อความก่อนโว้ยยย!";
    }else if (colorInput === "เขียว") {
        trafficLightText = "ออกได้";
    } else if (colorInput === "เหลือง") {
        trafficLightText = "เตรียมหยุด";
    } else if (colorInput === "แดง") {
        trafficLightText = "หยุด";
    } else {
        trafficLightText = "สัญญาณไฟนี้ไม่มีคุณอยู่ที่ไหน";
    }

    resultBox.innerHTML = `${trafficLightText}`;
}