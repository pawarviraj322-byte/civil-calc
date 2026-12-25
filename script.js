// Navigation (explicitly expose handlers for mobile browsers)
function showCalculator(name) {
    const home = document.getElementById("home");
    const target = document.getElementById(name);
    if (!home || !target) {
        console.error("Calculator section not found:", name);
        return;
    }
    document.querySelectorAll(".calculator").forEach(function (panel) {
        panel.style.display = "none";
    });
    home.style.display = "none";
    target.style.display = "block";
    target.scrollIntoView({ behavior: "auto", block: "start" });
    window.scrollTo(0, 0);
}
window.showCalculator = showCalculator;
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
column:["colWidth","colDepth","colHeight","colCount"],
excavation:["excLength","excWidth","excDepth"],
plaster:["plasterLength","plasterHeight","plasterSides","plasterThickness"],
paint:["paintLength","paintHeight","paintCoats","paintCoverage"],
tile:["floorLength","floorWidth","tileLength","tileWidth","tileWaste"],
road:["roadLength","roadWidth","roadThickness"],
footing:["footLength","footWidth","footDepth","footCount"],
staircase:["stairWidth","stepCount","stepRise","stepGoing","waistThickness"],
cost:["builtArea","rateSqm","extraCost"]
};

function clearNewTool(name) {
    (newToolFields[name] || []).forEach(function(id) {
        const field = document.getElementById(id);
        if (field) field.value = "";
    });
    const result = document.getElementById(name + "Result");
    if (result) result.innerHTML = "";
}

function calculateNewTool(name) {
    const ids = newToolFields[name];
    const out = document.getElementById(name + "Result");
    if (!ids || !out) return;
    const values = ids.map(function(id) {
        const field = document.getElementById(id);
        return field && field.value.trim() !== "" ? Number(field.value) : NaN;
    });
    const validPositive = function(value) { return Number.isFinite(value) && value > 0; };
    const allPositive = function() { return values.every(validPositive); };
    const fmt = function(value) { return value.toLocaleString("en-IN", {maximumFractionDigits: 3}); };
    let lines = [];

    if (name === "brick" && allPositive()) {
        const [l,h,t,a,b,c] = values;
        const wallVolume = l*h*t;
        const unitVolume = ((a+10)*(b+10)*(c+10))/1000000000;
        const count = Math.ceil(wallVolume/unitVolume);
        lines = ["Wall volume: "+fmt(wallVolume)+" m³", "Estimated units: "+fmt(count), "With 5% allowance: "+fmt(Math.ceil(count*1.05))];
    } else if (name === "column" && allPositive() && Number.isInteger(values[3])) {
        const [w,d,h,count] = values;
        const volume = w*d*h*count;
        lines = ["Total concrete: "+fmt(volume)+" m³", "Dry volume guide (×1.54): "+fmt(volume*1.54)+" m³"];
    } else if (name === "excavation" && allPositive()) {
        const [l,w,d] = values, volume=l*w*d;
        lines = ["Excavation volume: "+fmt(volume)+" m³", "With 10% allowance: "+fmt(volume*1.1)+" m³"];
    } else if (name === "plaster" && allPositive() && Number.isInteger(values[2])) {
        const [l,h,sides,thickness] = values, area=l*h*sides, wet=area*thickness/1000;
        lines = ["Plaster area: "+fmt(area)+" m²", "Wet mortar volume: "+fmt(wet)+" m³", "Dry mortar guide (×1.33): "+fmt(wet*1.33)+" m³"];
    } else if (name === "paint" && allPositive() && Number.isInteger(values[2])) {
        const [l,h,coats,coverage] = values, area=l*h;
        lines = ["Paintable area: "+fmt(area)+" m²", "Total coat area: "+fmt(area*coats)+" m²", "Estimated paint: "+fmt(area*coats/coverage)+" litres"];
    } else if (name === "tile" && values.slice(0,4).every(validPositive) && Number.isFinite(values[4]) && values[4]>=0) {
        const [l,w,tl,tw,waste] = values, area=l*w, tileArea=tl*tw/1000000;
        lines = ["Floor area: "+fmt(area)+" m²", "Tiles including "+waste+"% wastage: "+fmt(Math.ceil(area/tileArea*(1+waste/100)))+" nos"];
    } else if (name === "road" && allPositive()) {
        const [l,w,thickness] = values;
        lines = ["Road area: "+fmt(l*w)+" m²", "Layer volume: "+fmt(l*w*thickness/1000)+" m³"];
    } else if (name === "footing" && allPositive() && Number.isInteger(values[3])) {
        const [l,w,d,count] = values, one=l*w*d, total=one*count;
        lines = ["Volume per footing: "+fmt(one)+" m³", "Total concrete: "+fmt(total)+" m³"];
    } else if (name === "staircase" && allPositive() && Number.isInteger(values[1])) {
        const [width,count,riseMm,goingMm,thicknessMm] = values;
        const rise=riseMm/1000, going=goingMm/1000, thickness=thicknessMm/1000;
        const waist=width*Math.sqrt((count*going)**2+(count*rise)**2)*thickness;
        const steps=width*0.5*rise*going*count;
        lines = ["Waist slab volume: "+fmt(waist)+" m³", "Step volume: "+fmt(steps)+" m³", "Total concrete: "+fmt(waist+steps)+" m³"];
    } else if (name === "cost" && validPositive(values[0]) && validPositive(values[1]) && Number.isFinite(values[2]) && values[2]>=0) {
        const [area,rate,extra] = values, base=area*rate;
        lines = ["Base estimate: ₹"+fmt(base), "Additional cost: ₹"+fmt(extra), "Estimated total: ₹"+fmt(base+extra)];
    }

    out.innerHTML = lines.length ? lines.join("<br>") : "Please fill every field with a valid positive value. Wastage and additional cost may be zero.";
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


// Homepage calculator search and category filters
let activeToolCategory = "all";
function filterTools() {
    const input = document.getElementById("toolSearch");
    const grid = document.getElementById("toolsGrid");
    if (!input || !grid) return;
    const query = input.value.trim().toLowerCase();
    const cards = Array.from(grid.querySelectorAll(".card"));
    let visible = 0;
    cards.forEach(function(card) {
        const matchesText = card.textContent.toLowerCase().includes(query);
        const matchesCategory = activeToolCategory === "all" || card.dataset.category === activeToolCategory;
        const show = matchesText && matchesCategory;
        card.hidden = !show;
        if (show) visible++;
    });
    const status = document.getElementById("toolSearchStatus");
    if (status) status.textContent = "Showing " + visible + " of " + cards.length + " calculators";
}
function setToolFilter(category, button) {
    activeToolCategory = category;
    document.querySelectorAll(".filter-chip").forEach(function(chip) {
        chip.classList.toggle("active", chip === button);
        chip.setAttribute("aria-pressed", chip === button ? "true" : "false");
    });
    filterTools();
}

function calculateArea(){
 const l=Number(document.getElementById("areaLength").value), w=Number(document.getElementById("areaWidth").value);
 const raw=document.getElementById("areaCount").value, count=raw===""?1:Number(raw), out=document.getElementById("areaResult");
 if(!(l>0&&w>0&&Number.isInteger(count)&&count>0)){out.textContent="Enter a valid length, width and whole-number quantity.";return;}
 const area=l*w*count, fmt=n=>n.toLocaleString("en-IN",{maximumFractionDigits:3});
 out.innerHTML="Area per section: "+fmt(l*w)+" m²<br>Total area: <strong>"+fmt(area)+" m²</strong><br>Square feet: "+(area*10.7639).toLocaleString("en-IN",{maximumFractionDigits:2})+" ft²";
}
function clearArea(){["areaLength","areaWidth"].forEach(id=>document.getElementById(id).value="");document.getElementById("areaCount").value="1";document.getElementById("areaResult").innerHTML="";}
function escapeReportText(value){return String(value).replace(/[&<>"]/g,function(ch){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch];});}
function downloadCalculatorPdf(section){
 const title=section.querySelector("h2")?section.querySelector("h2").textContent:"Civil Calc Report";
 const fields=Array.from(section.querySelectorAll("input,select")).map(function(el){
  const lab=section.querySelector('label[for="'+el.id+'"]');
  return el.value.trim()?'<tr><th>'+escapeReportText(lab?lab.textContent:el.id)+'</th><td>'+escapeReportText(el.value)+'</td></tr>':"";
 }).join("");
 const result=section.querySelector(".result-box");
 const resultHtml=result&&result.innerText.trim()?result.innerHTML:"No result yet. Calculate first, then create the report.";
 const win=window.open("","_blank");
 if(!win){alert("Please allow pop-ups to create your PDF report.");return;}
 const page='<!doctype html><html><head><title>'+escapeReportText(title)+'</title><style>body{font-family:Arial;padding:30px;color:#172b40}h1{color:#10243a}table{border-collapse:collapse;width:100%;margin:20px 0}th,td{text-align:left;border:1px solid #d9e2ea;padding:10px}th{background:#f1f5f9;width:45%}.result{padding:15px;border:1px solid #cfe5d8;background:#f1faf5;line-height:1.8}small{color:#718096}</style></head><body><h1>CIVIL CALC</h1><h2>'+escapeReportText(title)+'</h2><p><small>Generated: '+new Date().toLocaleString()+'</small></p><h3>Entered measurements</h3><table>'+fields+'</table><h3>Calculation result</h3><div class="result">'+resultHtml+'</div><p><small>Indicative calculation. Verify measurements and project specifications.</small></p><script>window.onload=function(){window.print();};<\/script></body></html>';
 win.document.open();win.document.write(page);win.document.close();
}
function addPdfButtons(){
 document.querySelectorAll(".calculator").forEach(function(section){
  if(section.querySelector(".pdf-button"))return;
  const btn=document.createElement("button");btn.type="button";btn.className="pdf-button";btn.textContent="Download PDF report";
  btn.addEventListener("click",function(){downloadCalculatorPdf(section);});
  const heading=section.querySelector(".calc-heading");
  if(heading)heading.insertAdjacentElement("afterend",btn);else section.insertBefore(btn,section.firstChild.nextSibling);
 });
}
addPdfButtons();


// Project dashboard: stored locally on this device.
function saveProjectDashboard(){
 const name=document.getElementById("projectName").value.trim();
 const budget=Number(document.getElementById("projectBudget").value);
 const spent=Number(document.getElementById("projectSpent").value);
 const progress=Number(document.getElementById("projectProgress").value);
 const out=document.getElementById("dashboardResult");
 if(!name||!Number.isFinite(budget)||budget<=0||!Number.isFinite(spent)||spent<0||!Number.isInteger(progress)||progress<0||progress>100){out.textContent="Enter a project name, a positive budget, spending (0 or more), and progress from 0 to 100.";return;}
 const data={name,budget,spent,progress};
 localStorage.setItem("civilProjectDashboard",JSON.stringify(data));
 renderProjectDashboard(data);
}
function renderProjectDashboard(data){
 const fmt=n=>"₹"+n.toLocaleString("en-IN",{maximumFractionDigits:2});
 const balance=data.budget-data.spent;
 document.getElementById("dashboardResult").innerHTML="<strong>"+escapeReportText(data.name)+"</strong><br>Budget: "+fmt(data.budget)+"<br>Spent: "+fmt(data.spent)+"<br>Remaining: "+fmt(balance)+"<br>Work progress: "+data.progress+"%"+(balance<0?"<br><strong>⚠️ Spending is over budget.</strong>":"");
}
function loadProjectDashboard(){
 try{const data=JSON.parse(localStorage.getItem("civilProjectDashboard")||"null");if(!data)return;
 document.getElementById("projectName").value=data.name;document.getElementById("projectBudget").value=data.budget;document.getElementById("projectSpent").value=data.spent;document.getElementById("projectProgress").value=data.progress;renderProjectDashboard(data);}catch(e){}
}
function clearProjectDashboard(){
 if(!confirm("Clear the saved project details on this device?"))return;
 localStorage.removeItem("civilProjectDashboard");
 ["projectName","projectBudget","projectSpent","projectProgress"].forEach(id=>document.getElementById(id).value="");
 document.getElementById("dashboardResult").innerHTML="";
}
loadProjectDashboard();

// Material cost estimator using user-entered local rates.
function calculateMaterialRates(){
 const pairs=[["Cement","rateCementQty","rateCementPrice","bags"],["River sand","rateSandQty","rateSandPrice","100 CFT"],["Aggregate","rateAggregateQty","rateAggregatePrice","CFT"],["Steel","rateSteelQty","rateSteelPrice","kg"]];
 let total=0,rows=[];
 for(const [name,qid,pid,unit] of pairs){
  const q=Number(document.getElementById(qid).value||0),p=Number(document.getElementById(pid).value);
  if(!Number.isFinite(q)||q<0||!Number.isFinite(p)||p<0){document.getElementById("ratesResult").textContent="Enter valid quantities and rates (zero is allowed).";return;}
  const amount=q*p;total+=amount;rows.push(name+": "+q+" "+unit+" × ₹"+p.toLocaleString("en-IN")+" = ₹"+amount.toLocaleString("en-IN",{maximumFractionDigits:2}));
 }
 document.getElementById("ratesResult").innerHTML=rows.join("<br>")+"<br><strong>Estimated material total: ₹"+total.toLocaleString("en-IN",{maximumFractionDigits:2})+"</strong>";
}
function clearMaterialRates(){
 ["rateCementQty","rateCementPrice","rateSandQty","rateSandPrice","rateAggregateQty","rateAggregatePrice","rateSteelQty","rateSteelPrice"].forEach(id=>document.getElementById(id).value="");
 document.getElementById("ratesResult").innerHTML="";
}

// Searchable civil engineering formula reference.
const civilFormulaData=[
 ["Rectangle area","Area = Length × Width","m²"],
 ["Triangle area","Area = ½ × Base × Height","m²"],
 ["Circle area","Area = π × Radius²","m²"],
 ["Cuboid volume","Volume = Length × Width × Height","m³"],
 ["Concrete dry volume guide","Dry volume ≈ Wet volume × 1.54","m³ (approximate)"],
 ["Steel unit weight","Weight per metre ≈ Diameter² ÷ 162","kg/m; diameter in mm"],
 ["Steel total weight","Total weight = Unit weight × Total bar length","kg"],
 ["Wall plaster area","Area = Wall length × Wall height × Number of sides","m²"],
 ["Road layer volume","Volume = Road length × Road width × Layer thickness","m³; thickness in metres"],
 ["Cement bags","Bags ≈ Cement volume × 1440 ÷ 50","50 kg bags; approximate"]
];
function renderFormulaList(query=""){
 const box=document.getElementById("formulaList");if(!box)return;
 const q=query.toLowerCase();
 const matches=civilFormulaData.filter(x=>x.join(" ").toLowerCase().includes(q));
 box.innerHTML=matches.length?matches.map(x=>'<div class="formula-item"><strong>'+escapeReportText(x[0])+'</strong><br>'+escapeReportText(x[1])+'<small>'+escapeReportText(x[2])+'</small></div>').join(""):"No matching formulas found.";
}
function filterFormulaList(){renderFormulaList(document.getElementById("formulaSearch").value);}
renderFormulaList();

// Land conversion base unit is square feet. 1 guntha = 1,089 sq ft.
function convertLandArea(){
 const value=Number(document.getElementById("landValue").value),unit=document.getElementById("landUnit").value,out=document.getElementById("landResult");
 const toSqFt={sqft:1,guntha:1089,acre:43560,hectare:107639.104167,sqm:10.7639104167};
 if(!Number.isFinite(value)||value<=0){out.textContent="Enter a positive land area.";return;}
 const sqft=value*toSqFt[unit],fmt=n=>n.toLocaleString("en-IN",{maximumFractionDigits:4});
 out.innerHTML="<strong>Converted land area</strong><br>"+fmt(sqft)+" sq ft<br>"+fmt(sqft/1089)+" guntha<br>"+fmt(sqft/43560)+" acre<br>"+fmt(sqft/107639.104167)+" hectare<br>"+fmt(sqft/10.7639104167)+" m²";
}

const civilQuiz=[
{q:"What is the unit of concrete volume?",o:["m²","m³","kg","mm"],a:1,e:"Volume is measured in cubic metres (m³)."},
{q:"Approximate steel bar unit-weight formula?",o:["D² ÷ 162","D × 162","162 ÷ D","D² × 162"],a:0,e:"A common site estimate is diameter² ÷ 162 kg/m, diameter in mm."},
{q:"How much does a standard cement bag weigh?",o:["25 kg","40 kg","50 kg","60 kg"],a:2,e:"A standard cement bag is commonly 50 kg."},
{q:"Which tool checks whether a surface is horizontal?",o:["Plumb bob","Spirit level","Screw gauge","Compass"],a:1,e:"A spirit level checks whether a surface is level."},
{q:"What does BBS stand for?",o:["Building Base Survey","Bar Bending Schedule","Beam Balance Sheet","Basic Building Standard"],a:1,e:"BBS means Bar Bending Schedule."},
{q:"1 guntha is commonly equal to how many square feet?",o:["900","1,000","1,089","1,200"],a:2,e:"A commonly used conversion is 1 guntha = 1,089 sq ft."},
{q:"Which test checks fresh concrete workability?",o:["Slump test","Impact test","Bend test","Soundness test"],a:0,e:"The slump test is commonly used to assess fresh concrete consistency."},
{q:"What is the area of a rectangle?",o:["Length + width","2 × length × width","Length × width","Length ÷ width"],a:2,e:"Rectangle area = length × width."}
];
let quizIndex=0,quizPoints=0,quizAnswered=false;
function renderQuiz(){
 const item=civilQuiz[quizIndex];if(!item)return;
 document.getElementById("quizProgress").textContent="Question "+(quizIndex+1)+" of "+civilQuiz.length;
 document.getElementById("quizScore").textContent="⭐ "+quizPoints+" points";
 document.getElementById("quizProgressBar").style.width=(quizIndex/civilQuiz.length*100)+"%";
 document.getElementById("quizQuestion").textContent=item.q;
 document.getElementById("quizFeedback").textContent="";
 document.getElementById("quizNext").disabled=true;
 document.getElementById("quizNext").textContent=quizIndex===civilQuiz.length-1?"See my score →":"Next question →";
 quizAnswered=false;
 document.getElementById("quizOptions").innerHTML=item.o.map((option,i)=>'<button type="button" class="quiz-option" onclick="answerQuiz('+i+')">'+String.fromCharCode(65+i)+'. '+option+'</button>').join("");
}
function answerQuiz(choice){
 if(quizAnswered)return;quizAnswered=true;const item=civilQuiz[quizIndex],buttons=document.querySelectorAll(".quiz-option");
 buttons.forEach((b,i)=>{b.disabled=true;if(i===item.a)b.classList.add("correct");if(i===choice&&choice!==item.a)b.classList.add("wrong");});
 if(choice===item.a){quizPoints+=10;document.getElementById("quizFeedback").textContent="✅ Correct! +10 points. "+item.e;}
 else document.getElementById("quizFeedback").textContent="❌ Not quite. "+item.e;
 document.getElementById("quizScore").textContent="⭐ "+quizPoints+" points";
 document.getElementById("quizNext").disabled=false;
 document.getElementById("quizProgressBar").style.width=((quizIndex+1)/civilQuiz.length*100)+"%";
}
function nextQuizQuestion(){
 if(!quizAnswered)return;
 if(quizIndex<civilQuiz.length-1){quizIndex++;renderQuiz();}
 else{document.getElementById("quizQuestion").textContent="Quiz completed!";document.getElementById("quizOptions").innerHTML="";document.getElementById("quizFeedback").textContent="🏆 You scored "+quizPoints+" out of "+civilQuiz.length*10+" points. Great work!";document.getElementById("quizNext").disabled=true;document.getElementById("quizProgress").textContent="Completed";document.getElementById("quizProgressBar").style.width="100%";}
}
function restartQuiz(){quizIndex=0;quizPoints=0;renderQuiz();}
renderQuiz();
