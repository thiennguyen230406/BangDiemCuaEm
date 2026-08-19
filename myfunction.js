function calculate() {
    let hk1 = parseFloat(document.getElementById('sem1').value);
    let hk2 = parseFloat(document.getElementById('sem2').value);
    let year = parseInt(document.getElementById('year').value);

    if (isNaN(hk1) || isNaN(hk2)) {
        alert("Vui lòng nhập điểm hợp lệ cho cả hai học kỳ!");
        return;
    }

    let avg = 0;

    if (year === 1) {
        avg = (hk1 + hk2) / 2;
    } else if (year === 2) {
        avg = (hk1 + (hk2 * 2)) / 3;
    }

    document.getElementById('summary').value = avg;

    let xepLoai = "";
    let mausac = "";
    if (avg >= 9.0) {
        xepLoai = "Hoc sinh suất sắc";
        mausac = "green";
    } else if (avg >= 8.0) {
        xepLoai = "Hoc sinh giỏi";
        mausac = "blue";
    } else if (avg >= 5.0) {
        xepLoai = "Hoc sinh khá";
        mausac = "orange";
    } else {
        xepLoai = "Hoc sinh yếu";
        mausac = "red";
    }

    document.getElementById('result').innerText = xepLoai;
    document.getElementById('result').style.color = mausac;
}

function cancel() {
    document.getElementById('sem1').value = '';
    document.getElementById('sem2').value = '';
    document.getElementById('year').value = '1';
    document.getElementById('summary').value = '';
    document.getElementById('result').innerText = '';
}
