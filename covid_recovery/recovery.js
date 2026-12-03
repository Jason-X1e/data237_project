// "Crash & Comeback": how far was each sector from its pre-COVID peak, and how long did it stay underwater?
//  - Left: bar race of each sector's value relative to its Feb 19, 2020 level (re-sorted every day)
//  - Right: "time underwater" bars from the crash to the day each sector got back to even
// Both views share one date; the timeline is also a scrubber.
const endDate = new Date("2021-12-31");
// dates in the CSV are UTC midnight, so format in UTC (local time shifts them back a day)
const fmtDate = d3.utcFormat("%b %-d, %Y");
const fmtMonth = d3.utcFormat("%b %Y");
const pct = d3.format("+.0%");

let rows, dates, sectors, stats, color, idx = 0, hovered = null, timer = null;
let raceBars, raceNames, raceVals, underRows, nowLine, nowLabel;
let raceX, raceY, underX, underY;

const raceSvg = d3.select("#race-container").append("svg");
const underSvg = d3.select("#under-container").append("svg");

d3.csv("paths.csv", d3.autoType).then(function (raw) {
    rows = raw.filter((r) => r.date <= endDate);
    dates = rows.map((r) => r.date);
    sectors = raw.columns.filter((c) => c !== "date");
    color = d3.scaleOrdinal(d3.schemeTableau10.concat(["#555555"])).domain(sectors.slice().sort());

    // per-sector crash statistics
    stats = sectors.map((s) => {
        const vals = rows.map((r) => r[s] - 1);
        const iT = d3.minIndex(vals);
        const iR = vals.findIndex((v, i) => i > iT && v >= 0);
        return {
            sector: s, depth: vals[iT], trough: dates[iT],
            recovery: iR >= 0 ? dates[iR] : null,
            days: iR >= 0 ? iR - iT : null
        };
    });

    d3.select("#slider").attr("max", rows.length - 1);
    drawRace();
    drawUnder();

    d3.select("#slider").on("input", function () { stop(); setIndex(+this.value); });
    d3.select("#play").on("click", () => (timer ? stop() : play()));
    setIndex(0);
}).catch((err) => console.error(err));

function play() {
    if (idx >= rows.length - 1) idx = 0;
    d3.select("#play").text("Pause");
    timer = d3.interval(() => {
        if (idx >= rows.length - 1) { stop(); return; }
        setIndex(idx + 1, 40);
    }, 40);
}
function stop() {
    if (timer) { timer.stop(); timer = null; }
    d3.select("#play").text("Play");
}

// ---------- left: bar race ----------
function drawRace() {
    const w = 560, h = 440, m = { top: 50, right: 70, bottom: 45, left: 150 };
    raceSvg.attr("width", w).attr("height", h);
    raceX = d3.scaleLinear().domain([-0.8, 1.4]).range([m.left, w - m.right]);
    raceY = d3.scaleBand().domain(sectors).range([m.top, h - m.bottom]).padding(0.18);
    raceSvg.datum({ w, h, m });

    raceSvg.append("text").attr("class", "title").attr("x", 10).attr("y", 20)
        .text("Where is each sector vs. its pre-crash level?");
    raceSvg.append("text").attr("class", "sub").attr("x", 10).attr("y", 36)
        .text("Red = still underwater, green = above Feb 19, 2020");
    raceSvg.append("g").attr("class", "axis").attr("transform", `translate(0, ${h - m.bottom})`)
        .call(d3.axisBottom(raceX).ticks(8).tickFormat(d3.format("+.0%")));
    raceSvg.append("line").attr("x1", raceX(0)).attr("x2", raceX(0))
        .attr("y1", m.top - 4).attr("y2", h - m.bottom).attr("stroke", "#000").attr("stroke-width", 1.5);
    raceSvg.append("text").attr("class", "sub").attr("x", raceX(0)).attr("y", h - 10)
        .attr("text-anchor", "middle").text("back to even");

    const g = raceSvg.append("g");
    const groups = g.selectAll("g").data(sectors).join("g")
        .on("mouseover", (e, s) => { hovered = s; highlight(); })
        .on("mouseout", () => { hovered = null; highlight(); });
    raceBars = groups.append("rect").attr("height", raceY.bandwidth())
        .attr("x", raceX(0)).attr("width", 0).attr("y", (s) => raceY(s));
    raceNames = groups.append("text").attr("x", m.left - 8).attr("text-anchor", "end")
        .attr("y", (s) => raceY(s) + raceY.bandwidth() / 2 + 4).text((s) => s);
    raceVals = groups.append("text").attr("x", w - m.right + 8).attr("font-weight", "bold")
        .attr("y", (s) => raceY(s) + raceY.bandwidth() / 2 + 4);
}

// ---------- right: time underwater ----------
function drawUnder() {
    const w = 700, h = 440, m = { top: 70, right: 20, bottom: 45, left: 150 };
    underSvg.attr("width", w).attr("height", h);
    // domain runs past the data so the end-of-bar labels have room
    underX = d3.scaleUtc().domain([dates[0], new Date("2022-05-01")]).range([m.left, w - m.right]);
    const order = stats.slice().sort((a, b) => d3.ascending(a.days ?? 1e9, b.days ?? 1e9));
    underY = d3.scaleBand().domain(order.map((d) => d.sector)).range([m.top, h - m.bottom]).padding(0.18);
    const depthColor = d3.scaleSequential(d3.interpolateReds).domain([0.1, 0.7]);

    underSvg.append("text").attr("class", "title").attr("x", 10).attr("y", 20)
        .text("How long did each sector stay underwater?");
    underSvg.append("text").attr("class", "sub").attr("x", 10).attr("y", 36)
        .text("Bar = crash to back-to-even (darker = deeper crash). Click or drag to move through time.");
    underSvg.append("g").attr("class", "axis").attr("transform", `translate(0, ${h - m.bottom})`)
        .call(d3.axisBottom(underX).ticks(d3.utcMonth.every(3)).tickFormat(d3.utcFormat("%b %y")));

    // market bottom marker: dashed line with its label in the header band, clear of the bars
    const bottom = new Date("2020-03-23");
    underSvg.append("line").attr("x1", underX(bottom)).attr("x2", underX(bottom))
        .attr("y1", m.top - 14).attr("y2", h - m.bottom).attr("stroke", "#777").attr("stroke-dasharray", "3 3");
    underSvg.append("text").attr("x", underX(bottom) + 5).attr("y", m.top - 18)
        .attr("fill", "#555").style("font-size", "11px").text("Mar 23: market bottom");

    underRows = underSvg.append("g").selectAll("g").data(order).join("g")
        .on("mouseover", (e, d) => { hovered = d.sector; highlight(); })
        .on("mouseout", () => { hovered = null; highlight(); });
    underRows.append("rect").attr("x", underX(dates[0])).attr("y", (d) => underY(d.sector))
        .attr("width", (d) => underX(d.recovery ?? endDate) - underX(dates[0]))
        .attr("height", underY.bandwidth()).attr("fill", (d) => depthColor(-d.depth));
    // sector names in a left column so they never collide with short bars
    underRows.append("text").attr("x", m.left - 8).attr("text-anchor", "end")
        .attr("y", (d) => underY(d.sector) + underY.bandwidth() / 2 + 4).text((d) => d.sector);
    underRows.append("text")
        .attr("x", (d) => underX(d.recovery ?? endDate) + 6)
        .attr("y", (d) => underY(d.sector) + underY.bandwidth() / 2 + 4)
        .text((d) => `${d3.format(".0%")(d.depth)} crash · even ${d.recovery ? fmtMonth(d.recovery) : "not by 2021"}`);

    // "now" line, also the scrubber
    nowLine = underSvg.append("line").attr("y1", m.top - 6).attr("y2", h - m.bottom)
        .attr("stroke", "#000").attr("stroke-width", 2);
    nowLabel = underSvg.append("text").attr("y", h - 8).attr("text-anchor", "middle").style("font-weight", "bold");
    underSvg.append("rect").attr("x", m.left).attr("y", m.top - 6).attr("width", w - m.left - m.right)
        .attr("height", h - m.bottom - m.top + 6).attr("fill", "transparent").style("cursor", "ew-resize")
        .call(d3.drag().on("start drag", (event) => {
            stop();
            const d = underX.invert(Math.max(underX.range()[0], Math.min(underX.range()[1], event.x)));
            setIndex(Math.min(rows.length - 1, Math.max(0, d3.bisectCenter(dates, d))));
        }));
}

// ---------- shared date ----------
function setIndex(i, dur = 0) {
    idx = i;
    const r = rows[i];
    const vals = sectors.map((s) => ({ s, v: r[s] - 1 })).sort((a, b) => b.v - a.v);
    raceY.domain(vals.map((d) => d.s));
    const byS = new Map(vals.map((d) => [d.s, d.v]));

    raceBars.transition().duration(dur).ease(d3.easeLinear)
        .attr("y", (s) => raceY(s))
        .attr("x", (s) => raceX(Math.min(0, byS.get(s))))
        .attr("width", (s) => Math.abs(raceX(byS.get(s)) - raceX(0)))
        .attr("fill", (s) => (byS.get(s) < 0 ? "#d1495b" : "#2a9d8f"));
    raceNames.transition().duration(dur).ease(d3.easeLinear)
        .attr("y", (s) => raceY(s) + raceY.bandwidth() / 2 + 4);
    raceVals.transition().duration(dur).ease(d3.easeLinear)
        .attr("y", (s) => raceY(s) + raceY.bandwidth() / 2 + 4);
    raceVals.text((s) => pct(byS.get(s))).attr("fill", (s) => (byS.get(s) < 0 ? "#d1495b" : "#2a9d8f"));

    nowLine.attr("x1", underX(r.date)).attr("x2", underX(r.date));
    nowLabel.attr("x", Math.max(190, Math.min(660, underX(r.date)))).text(fmtDate(r.date));

    d3.select("#slider").property("value", i);
    d3.select("#datelabel").text(fmtDate(r.date));
    const back = i === 0 ? 0 : vals.filter((d) => d.v >= 0).length;
    d3.select("#summary").text(`${back} of ${sectors.length} sectors back above their Feb 19, 2020 level`);
    highlight();
}

function highlight() {
    const op = (s) => (hovered === null || s === hovered ? 1 : 0.2);
    raceBars.attr("opacity", op);
    raceNames.attr("opacity", op);
    raceVals.attr("opacity", op);
    underRows.attr("opacity", (d) => op(d.sector));
}
