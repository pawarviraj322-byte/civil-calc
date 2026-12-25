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

const newToolFields = {
brick:["wallLength","wallHeight","wallThickness","unitLength","unitHeight","unitDepth"],
column:["colWidth","colDepth","colHeight","colCount"], excavation:["excLength","excWidth","excDepth"],
plaster:["plasterLength","plasterHeight","plasterSides","plasterThickness"],
paint:["paintLength","paintHeight","paintCoats","paintCoverage"],
tile:["floorLength","floorWidth","tileLength","tileWidth","tileWaste"],
road:["roadLength","roadWidth","roadThickness"],
footing:["footLength","footWidth","footDepth","footCount"],
staircase:["stairWidth","stepCount","stepRise","stepGoing","waistThickness"],
cost:["builtArea","rateSqm","extraCost"]};
function clearNewTool(name){(newToolFields[name]||[]).forEach(id=>document.getElementById(id).value="");document.getElementById(name+"Result").innerHTML="";}
function calculateNewTool(name){
const v=id=>Number(document.getElementById(id).value), good=(...a)=>a.every(x=>Number.isFinite(x)&&x>0);
const out=document.getElementById(name+"Result");let x=[],n=0;
switch(name){
case "brick":{let [l,h,t,a,b,c]=newToolFields.brick.map(v);if(!good(l,h,t,a,b,c))break;let vol=l*h*t,unit=((a+10)*(b+10)*(c+10))/1e9;n=Math.ceil(vol/unit);x=["Wall volume: "+vol.toFixed(3)+" m³","Estimated units: "+n.toLocaleString(),"With 5% allowance: "+Math.ceil(n*1.05).toLocaleString()];break;}
case "column":{let [w,d,h,c]=newToolFields.column.map(v);if(!good(w,d,h,c)||!Number.isInteger(c))break;n=w*d*h*c;x=["Total concrete: "+n.toFixed(3)+" m³","Dry volume guide (×1.54): "+(n*1.54).toFixed(3)+" m³"];break;}
case "excavation":{let [l,w,d]=newToolFields.excavation.map(v);if(!good(l,w,d))break;n=l*w*d;x=["Excavation volume: "+n.toFixed(3)+" m³","With 10% allowance: "+(n*1.1).toFixed(3)+" m³"];break;}
case "plaster":{let [l,h,s,t]=newToolFields.plaster.map(v);if(!good(l,h,s,t)||!Number.isInteger(s))break;let area=l*h*s;n=area*t/1000;x=["Plaster area: "+area.toFixed(2)+" m²","Wet mortar volume: "+n.toFixed(3)+" m³","Dry mortar guide (×1.33): "+(n*1.33).toFixed(3)+" m³"];break;}
case "paint":{let [l,h,c,cov]=newToolFields.paint.map(v);if(!good(l,h,c,cov)||!Number.isInteger(c))break;n=l*h*c/cov;x=["Paintable area: "+(l*h).toFixed(2)+" m²","Coats: "+c,"Estimated paint: "+n.toFixed(2)+" litres"];break;}
case "tile":{let [l,w,a,b,p]=newToolFields.tile.map(v);if(!good(l,w,a,b)||!Number.isFinite(p)||p<0)break;n=Math.ceil(l*w/((a/1000)*(b/1000))*(1+p/100));x=["Floor area: "+(l*w).toFixed(2)+" m²","Tiles including wastage: "+n.toLocaleString()+" nos"];break;}
case "road":{let [l,w,t]=newToolFields.road.map(v);if(!good(l,w,t))break;n=l*w*t/1000;x=["Road layer volume: "+n.toFixed(3)+" m³","Road area: "+(l*w).toFixed(2)+" m²"];break;}
case "footing":{let [l,w,d,c]=newToolFields.footing.map(v);if(!good(l,w,d,c)||!Number.isInteger(c))break;n=l*w*d*c;x=["Volume per footing: "+(l*w*d).toFixed(3)+" m³","Total concrete: "+n.toFixed(3)+" m³"];break;}
case "staircase":{let [w,c,r,g,t]=newToolFields.staircase.map(v);if(!good(w,c,r,g,t)||!Number.isInteger(c))break;r/=1000;g/=1000;t/=1000;let waist=w*Math.sqrt((c*g)**2+(c*r)**2)*t,steps=w*.5*r*g*c;n=waist+steps;x=["Waist slab volume: "+waist.toFixed(3)+" m³","Step volume: "+steps.toFixed(3)+" m³","Total concrete: "+n.toFixed(3)+" m³"];break;}
case "cost":{let [a,r,e]=newToolFields.cost.map(v);if(!good(a,r)||!Number.isFinite(e)||e<0)break;n=a*r+e;x=["Base estimate: ₹"+(a*r).toLocaleString("en-IN"),"Additional cost: ₹"+e.toLocaleString("en-IN"),"Estimated total: ₹"+n.toLocaleString("en-IN")];break;}
}
out.innerHTML=x.length?x.join("<br>"):"Please enter valid values in all fields.";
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
