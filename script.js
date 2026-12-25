// Navigation
function showCalculator(name) {
    document.getElementById("home").style.display = "none";
    document.querySelectorAll(".calculator").forEach(function (panel) {
        panel.style.display = "none";
    });
    const target = document.getElementById(name);
    if (target) target.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
}
function goHome() {
    document.querySelectorAll(".calculator").forEach(function (panel) {
        panel.style.display = "none";
    });
    document.getElementById("home").style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Concrete Calculator
function calculateConcrete() {

    let l = Number(document.getElementById("length").value);
    let w = Number(document.getElementById("width").value);
    let d = Number(document.getElementById("depth").value);

    let result = document.getElementById("result");

    if (!l || !w || !d || l <= 0 || w <= 0 || d <= 0) {
        result.innerHTML = "Enter valid dimensions!";
        return;
    }

    let volume = l * w * d;

    result.innerHTML =
        "Wet Volume: " + volume.toFixed(3) + " m³<br>" +
        "Dry Volume: " + (volume * 1.54).toFixed(3) + " m³";
}

function clearFields() {

    document.getElementById("length").value = "";
    document.getElementById("width").value = "";
    document.getElementById("depth").value = "";

    document.getElementById("result").innerHTML = "";
}


// Cement Calculator
function calculateCement() {

    let volume = Number(document.getElementById("cvolume").value);

    let grade = document.getElementById("grade").value;

    let result = document.getElementById("cementResult");

    let ratios = {
        M10: [1, 3, 6],
        M15: [1, 2, 4],
        M20: [1, 1.5, 3]
    };

    if (!volume || volume <= 0) {
        result.innerHTML = "Enter valid volume!";
        return;
    }

    let dry = volume * 1.54;

    let ratio = ratios[grade];

    let total = ratio[0] + ratio[1] + ratio[2];

    let cement = dry * ratio[0] / total;

    let sand = dry * ratio[1] / total;

    let aggregate = dry * ratio[2] / total;

    let kg = cement * 1440;

    result.innerHTML =
        "Grade: " + grade + "<br>" +
        "Cement: " + kg.toFixed(2) + " kg<br>" +
        "Cement Bags: " + (kg / 50).toFixed(2) + "<br>" +
        "Sand: " + sand.toFixed(3) + " m³<br>" +
        "Aggregate: " + aggregate.toFixed(3) + " m³";
}

function clearCement() {

    document.getElementById("cvolume").value = "";

    document.getElementById("cementResult").innerHTML = "";
}


// Steel Weight Calculator
function calculateSteel() {

    let diameter = Number(document.getElementById("diameter").value);

    let length = Number(document.getElementById("barLength").value);

    let count = Number(document.getElementById("barCount").value);

    let result = document.getElementById("steelResult");

    if (!diameter || !length || !count ||
        diameter <= 0 || length <= 0 || count <= 0) {

        result.innerHTML = "Please enter valid values!";

        return;
    }

    // Steel weight formula
    let weightPerMetre = (diameter * diameter) / 162;

    let totalLength = length * count;

    let totalWeight = weightPerMetre * totalLength;

    result.innerHTML =
        "<h3>Steel Calculation Result</h3>" +
        "Bar Diameter: " + diameter + " mm<br>" +
        "Bar Length: " + length + " m<br>" +
        "Number of Bars: " + count + "<br><br>" +

        "Weight per metre: " +
        weightPerMetre.toFixed(3) + " kg/m<br>" +

        "Total Length: " +
        totalLength.toFixed(2) + " m<br>" +

        "Total Steel Weight: " +
        totalWeight.toFixed(2) + " kg<br>" +

        "Weight in Tonnes: " +
        (totalWeight / 1000).toFixed(4) + " tonnes";
}


function clearSteel() {

    document.getElementById("diameter").value = "";

    document.getElementById("barLength").value = "";

    document.getElementById("barCount").value = "";

    document.getElementById("steelResult").innerHTML = "";
}

function calculateBBS() {

    let mark = document.getElementById("barMark").value;
    let diameter = parseFloat(document.getElementById("bbsDiameter").value);
    let shape = document.getElementById("barShape").value;
    let A = parseFloat(document.getElementById("lengthA").value);
    let B = parseFloat(document.getElementById("lengthB").value) || 0;
    let count = parseInt(document.getElementById("bbsCount").value);

    if (!diameter || !A || !count || diameter <= 0 || A <= 0 || count <= 0) {
        alert("Please enter valid values!");
        return;
    }

    let cuttingLength = 0;

    if (shape === "straight") {
        cuttingLength = A;
    } 
    else if (shape === "lshape") {
        cuttingLength = A + B;
    } 
    else if (shape === "ushape") {
        cuttingLength = A + (2 * B);
    }

    let totalLength = cuttingLength * count;

    let unitWeight = (diameter * diameter) / 162;

    let totalWeight = totalLength * unitWeight;

    document.getElementById("bbsResult").innerHTML = `
        <h3>BBS Result</h3>
        Bar Mark: ${mark || "-"}<br>
        Cutting Length: ${cuttingLength.toFixed(3)} m<br>
        Number of Bars: ${count}<br>
        Total Length: ${totalLength.toFixed(3)} m<br>
        Unit Weight: ${unitWeight.toFixed(3)} kg/m<br>
        <h3>Total Steel Weight: ${totalWeight.toFixed(2)} kg</h3>
    `;

  saveBBSHistory({
    mark: mark,
    diameter: diameter,
    shape: shape,
    cuttingLength: cuttingLength,
    count: count,
    totalLength: totalLength,
    totalWeight: totalWeight,
    date: new Date().toLocaleString()
});
}

function clearBBS() {
    document.getElementById("barMark").value = "";
    document.getElementById("bbsDiameter").value = "";
    document.getElementById("barShape").value = "straight";
    document.getElementById("lengthA").value = "";
    document.getElementById("lengthB").value = "0";
    document.getElementById("bbsCount").value = "";
    document.getElementById("bbsResult").innerHTML = "";
}
function printBBS() {

    let result = document.getElementById("bbsResult").innerHTML;

    if (!result.trim()) {
        alert("Please calculate BBS first!");
        return;
    }

    let report = window.open("", "_blank");

    if (!report) {
        alert("Please allow pop-ups to print the report.");
        return;
    }

    report.document.write(`
        <html>
        <head>
            <title>BBS Report - Civil Calc</title>
            <style>
                body {
                    font-family: Arial;
                    padding: 25px;
                }
                h1 {
                    text-align: center;
                    color: #222;
                }
                .report {
                    border: 1px solid #333;
                    padding: 20px;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <h1>CIVIL CALC</h1>
            <h2>Bar Bending Schedule Report</h2>
            <div class="report">
                ${result}
            </div>
            <p>Generated by Civil Calc</p>
        </body>
        </html>
    `);

    report.document.close();

    report.onload = function() {
        report.print();
    };
}
function saveBBSHistory(data) {

    let history = JSON.parse(
        localStorage.getItem("bbsHistory") || "[]"
    );

    history.unshift(data);

    localStorage.setItem(
        "bbsHistory",
        JSON.stringify(history)
    );

    displayBBSHistory();
}


function displayBBSHistory() {

    let history = JSON.parse(
        localStorage.getItem("bbsHistory") || "[]"
    );

    let box = document.getElementById("bbsHistory");

    if (!box) return;

    if (history.length === 0) {
        box.innerHTML = "No previous calculations.";
        return;
    }

    box.innerHTML = history.map(item => `
        <div class="card">
            <b>${item.mark || "BBS"}</b><br>
            Diameter: ${item.diameter} mm<br>
            Bars: ${item.count}<br>
            Total Length: ${item.totalLength.toFixed(2)} m<br>
            Total Weight: ${item.totalWeight.toFixed(2)} kg<br>
            Date: ${item.date}
        </div>
    `).join("");
}

function saveBBSHistory(data) {

    let history = JSON.parse(
        localStorage.getItem("bbsHistory") || "[]"
    );

    history.unshift(data);

    localStorage.setItem(
        "bbsHistory",
        JSON.stringify(history)
    );

    displayBBSHistory();
}


function displayBBSHistory() {

    let history = JSON.parse(
        localStorage.getItem("bbsHistory") || "[]"
    );

    let box = document.getElementById("bbsHistory");

    if (!box) return;

    if (history.length === 0) {
        box.innerHTML = "No previous calculations.";
        return;
    }

    box.innerHTML = history.map(item => `
        <div class="card">
            <b>${item.mark || "BBS"}</b><br>
            Diameter: ${item.diameter} mm<br>
            Bars: ${item.count}<br>
            Total Length: ${item.totalLength.toFixed(2)} m<br>
            Total Weight: ${item.totalWeight.toFixed(2)} kg<br>
            Date: ${item.date}
        </div>
    `).join("");
}

displayBBSHistory();
function saveBBSHistory(data) {

    let history = JSON.parse(
        localStorage.getItem("bbsHistory") || "[]"
    );

    history.unshift(data);

    localStorage.setItem(
        "bbsHistory",
        JSON.stringify(history)
    );

    displayBBSHistory();
}


function displayBBSHistory() {

    let history = JSON.parse(
        localStorage.getItem("bbsHistory") || "[]"
    );

    let box = document.getElementById("bbsHistory");

    if (!box) return;

    if (history.length === 0) {
        box.innerHTML = "No previous calculations.";
        return;
    }

    box.innerHTML = history.map(item => `
        <div class="card">
            <b>${item.mark || "BBS"}</b><br>
            Diameter: ${item.diameter} mm<br>
            Bars: ${item.count}<br>
            Total Length: ${item.totalLength.toFixed(2)} m<br>
            Total Weight: ${item.totalWeight.toFixed(2)} kg<br>
            Date: ${item.date}
        </div>
    `).join("");
}

displayBBSHistory();

function saveBBSHistory(data) {

    let history = JSON.parse(
        localStorage.getItem("bbsHistory") || "[]"
    );

    history.unshift(data);

    localStorage.setItem(
        "bbsHistory",
        JSON.stringify(history)
    );

    displayBBSHistory();
}


function displayBBSHistory() {

    let history = JSON.parse(
        localStorage.getItem("bbsHistory") || "[]"
    );

    let box = document.getElementById("bbsHistory");

    if (!box) return;

    if (history.length === 0) {
        box.innerHTML = "No previous calculations.";
        return;
    }

    box.innerHTML = history.map(item => `
        <div class="card">
            <b>${item.mark || "BBS"}</b><br>
            Diameter: ${item.diameter} mm<br>
            Bars: ${item.count}<br>
            Total Length: ${item.totalLength.toFixed(2)} m<br>
            Total Weight: ${item.totalWeight.toFixed(2)} kg<br>
            Date: ${item.date}
        </div>
        `).join("");
}

displayBBSHistory();
function deleteBBSHistory() {

    if (confirm("Delete all BBS history?")) {

        localStorage.removeItem("bbsHistory");

        displayBBSHistory();

        alert("BBS History deleted!");
    }

}

function convertUnit() {

    let value = parseFloat(document.getElementById("unitValue").value);
    let from = document.getElementById("unitFrom").value;
    let to = document.getElementById("unitTo").value;

    if (isNaN(value)) {
        alert("Please enter a value");
        return;
    }

    const factors = {
        m: 1,
        mm: 0.001,
        ft: 0.3048,
        m2: 1,
        ft2: 0.09290304,
        m3: 1,
        ft3: 0.02831685
    };

    const groups = {
        m: "length",
        mm: "length",
        ft: "length",
        m2: "area",
        ft2: "area",
        m3: "volume",
        ft3: "volume"
    };

    if (groups[from] !== groups[to]) {
        alert("Please select compatible units!");
        return;
    }

    let result = value * factors[from] / factors[to];

    document.getElementById("unitResult").innerHTML =
        "Result: " + result.toFixed(4) + " " + to;
}
