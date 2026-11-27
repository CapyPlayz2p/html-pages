
const hamburger=document.getElementById("hamburger")
const hamburger_lines=["line1","line2","line3"]
const upgrade_menu=document.getElementById("upgrade-menu")
const button=document.getElementById("click")
const click_num_visuals=document.getElementById("click-num")
var clicks=0
var click_increment=1
var click_multiplier=1
const click_increment_visuals=document.getElementById("click-increment-visuals")

button.addEventListener("click", ()=>{
    clicks+=Math.floor(click_increment*click_multiplier)
    click_num_visuals.textContent=clicks
})

hamburger.addEventListener("click", ()=>{
    upgrade_menu.classList.toggle("activated")
    for (let i=0; i<=2; i++) {
        document.getElementById(hamburger_lines[i]).classList.toggle("activated")
    }
})

// upgrades code (very repetetive)

// More Clicks
var more_clicks1_price=10
document.getElementById("buy-more-clicks1").addEventListener("click", ()=>{
    if (clicks>=more_clicks1_price) {
        click_increment+=1
        clicks-=more_clicks1_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks1_price=Math.floor(more_clicks1_price*1.2)
        document.getElementById("more-clicks1-price").textContent=more_clicks1_price
        document.getElementById("more-clicks1-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks1-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks1-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click1_price=15
document.getElementById("buy-auto-click1").addEventListener("click", ()=>{
    if (clicks>=auto_click1_price) {
        auto_click_increment+=1
        clicks-=auto_click1_price
        click_num_visuals.textContent=clicks
        auto_click1_price=Math.floor(auto_click1_price*1.2)
        document.getElementById("auto-click1-price").textContent=auto_click1_price
        document.getElementById("auto-click1-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click1-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click1-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

var auto_click_increment=0

setInterval(()=>{
    clicks+=auto_click_increment
    click_num_visuals.textContent=clicks
}, 1000)

// More Clicks
var more_clicks2_price=50
document.getElementById("buy-more-clicks2").addEventListener("click", ()=>{
    if (clicks>=more_clicks2_price) {
        click_increment+=5
        clicks-=more_clicks2_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks2_price=Math.floor(more_clicks2_price*1.2)
        document.getElementById("more-clicks2-price").textContent=more_clicks2_price
        document.getElementById("more-clicks2-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks2-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks2-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier1_price=50
document.getElementById("buy-click-multiplier1").addEventListener("click", ()=>{
    if (clicks>=click_multiplier1_price) {
        click_multiplier+=0.25
        clicks-=click_multiplier1_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier1_price=Math.floor(click_multiplier1_price*1.2)
        document.getElementById("click-multiplier1-price").textContent=click_multiplier1_price
        document.getElementById("click-multiplier1-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier1-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier1-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks3_price=100
document.getElementById("buy-more-clicks3").addEventListener("click", ()=>{
    if (clicks>=more_clicks3_price) {
        click_increment+=10
        clicks-=more_clicks3_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks3_price=Math.floor(more_clicks3_price*1.2)
        document.getElementById("more-clicks3-price").textContent=more_clicks3_price
        document.getElementById("more-clicks3-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks3-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks3-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click2_price=150
document.getElementById("buy-auto-click2").addEventListener("click", ()=>{
    if (clicks>=auto_click2_price) {
        auto_click_increment+=10
        clicks-=auto_click2_price
        click_num_visuals.textContent=clicks
        auto_click2_price=Math.floor(auto_click2_price*1.2)
        document.getElementById("auto-click2-price").textContent=auto_click2_price
        document.getElementById("auto-click2-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click2-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click2-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks4_price=500
document.getElementById("buy-more-clicks4").addEventListener("click", ()=>{
    if (clicks>=more_clicks4_price) {
        click_increment+=50
        clicks-=more_clicks4_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks4_price=Math.floor(more_clicks4_price*1.2)
        document.getElementById("more-clicks4-price").textContent=more_clicks4_price
        document.getElementById("more-clicks4-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks4-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks4-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier2_price=500
document.getElementById("buy-click-multiplier2").addEventListener("click", ()=>{
    if (clicks>=click_multiplier2_price) {
        click_multiplier+=2.5
        clicks-=click_multiplier2_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier2_price=Math.floor(click_multiplier2_price*1.2)
        document.getElementById("click-multiplier2-price").textContent=click_multiplier2_price
        document.getElementById("click-multiplier2-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier2-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier2-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks5_price=1000
document.getElementById("buy-more-clicks5").addEventListener("click", ()=>{
    if (clicks>=more_clicks5_price) {
        click_increment+=100
        clicks-=more_clicks5_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks5_price=Math.floor(more_clicks5_price*1.2)
        document.getElementById("more-clicks5-price").textContent=more_clicks5_price
        document.getElementById("more-clicks5-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks5-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks5-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click3_price=1500
document.getElementById("buy-auto-click3").addEventListener("click", ()=>{
    if (clicks>=auto_click3_price) {
        auto_click_increment+=100
        clicks-=auto_click3_price
        click_num_visuals.textContent=clicks
        auto_click3_price=Math.floor(auto_click3_price*1.2)
        document.getElementById("auto-click3-price").textContent=auto_click3_price
        document.getElementById("auto-click3-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click3-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click3-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks6_price=5000
document.getElementById("buy-more-clicks6").addEventListener("click", ()=>{
    if (clicks>=more_clicks6_price) {
        click_increment+=500
        clicks-=more_clicks6_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks6_price=Math.floor(more_clicks6_price*1.2)
        document.getElementById("more-clicks6-price").textContent=more_clicks6_price
        document.getElementById("more-clicks6-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks6-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks6-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier3_price=5000
document.getElementById("buy-click-multiplier3").addEventListener("click", ()=>{
    if (clicks>=click_multiplier3_price) {
        click_multiplier+=25
        clicks-=click_multiplier3_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier3_price=Math.floor(click_multiplier3_price*1.2)
        document.getElementById("click-multiplier3-price").textContent=click_multiplier3_price
        document.getElementById("click-multiplier3-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier3-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier3-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks7_price=10000
document.getElementById("buy-more-clicks7").addEventListener("click", ()=>{
    if (clicks>=more_clicks7_price) {
        click_increment+=1000
        clicks-=more_clicks7_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks7_price=Math.floor(more_clicks7_price*1.2)
        document.getElementById("more-clicks7-price").textContent=more_clicks7_price
        document.getElementById("more-clicks7-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks7-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks7-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click4_price=15000
document.getElementById("buy-auto-click4").addEventListener("click", ()=>{
    if (clicks>=auto_click4_price) {
        auto_click_increment+=1000
        clicks-=auto_click4_price
        click_num_visuals.textContent=clicks
        auto_click4_price=Math.floor(auto_click4_price*1.2)
        document.getElementById("auto-click4-price").textContent=auto_click4_price
        document.getElementById("auto-click4-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click4-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click4-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks8_price=50000
document.getElementById("buy-more-clicks8").addEventListener("click", ()=>{
    if (clicks>=more_clicks8_price) {
        click_increment+=5000
        clicks-=more_clicks8_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks8_price=Math.floor(more_clicks8_price*1.2)
        document.getElementById("more-clicks8-price").textContent=more_clicks8_price
        document.getElementById("more-clicks8-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks8-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks8-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier4_price=50000
document.getElementById("buy-click-multiplier4").addEventListener("click", ()=>{
    if (clicks>=click_multiplier4_price) {
        click_multiplier+=250
        clicks-=click_multiplier4_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier4_price=Math.floor(click_multiplier4_price*1.2)
        document.getElementById("click-multiplier4-price").textContent=click_multiplier4_price
        document.getElementById("click-multiplier4-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier4-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier4-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks9_price=100000
document.getElementById("buy-more-clicks9").addEventListener("click", ()=>{
    if (clicks>=more_clicks9_price) {
        click_increment+=10000
        clicks-=more_clicks9_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks9_price=Math.floor(more_clicks9_price*1.2)
        document.getElementById("more-clicks9-price").textContent=more_clicks9_price
        document.getElementById("more-clicks9-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks9-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks9-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click5_price=150000
document.getElementById("buy-auto-click5").addEventListener("click", ()=>{
    if (clicks>=auto_click5_price) {
        auto_click_increment+=10000
        clicks-=auto_click5_price
        click_num_visuals.textContent=clicks
        auto_click5_price=Math.floor(auto_click5_price*1.2)
        document.getElementById("auto-click5-price").textContent=auto_click5_price
        document.getElementById("auto-click5-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click5-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click5-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks10_price=500000
document.getElementById("buy-more-clicks10").addEventListener("click", ()=>{
    if (clicks>=more_clicks10_price) {
        click_increment+=50000
        clicks-=more_clicks10_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks10_price=Math.floor(more_clicks10_price*1.2)
        document.getElementById("more-clicks10-price").textContent=more_clicks10_price
        document.getElementById("more-clicks10-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks10-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks10-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier5_price=500000
document.getElementById("buy-click-multiplier5").addEventListener("click", ()=>{
    if (clicks>=click_multiplier5_price) {
        click_multiplier+=2500
        clicks-=click_multiplier5_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier5_price=Math.floor(click_multiplier5_price*1.2)
        document.getElementById("click-multiplier5-price").textContent=click_multiplier5_price
        document.getElementById("click-multiplier5-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier5-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier5-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks11_price=1000000
document.getElementById("buy-more-clicks11").addEventListener("click", ()=>{
    if (clicks>=more_clicks11_price) {
        click_increment+=100000
        clicks-=more_clicks11_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks11_price=Math.floor(more_clicks11_price*1.2)
        document.getElementById("more-clicks11-price").textContent=more_clicks11_price
        document.getElementById("more-clicks11-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks11-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks11-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click6_price=1500000
document.getElementById("buy-auto-click6").addEventListener("click", ()=>{
    if (clicks>=auto_click6_price) {
        auto_click_increment+=100000
        clicks-=auto_click6_price
        click_num_visuals.textContent=clicks
        auto_click6_price=Math.floor(auto_click6_price*1.2)
        document.getElementById("auto-click6-price").textContent=auto_click6_price
        document.getElementById("auto-click6-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click6-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click6-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks12_price=5000000
document.getElementById("buy-more-clicks12").addEventListener("click", ()=>{
    if (clicks>=more_clicks12_price) {
        click_increment+=500000
        clicks-=more_clicks12_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks12_price=Math.floor(more_clicks12_price*1.2)
        document.getElementById("more-clicks12-price").textContent=more_clicks12_price
        document.getElementById("more-clicks12-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks12-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks12-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier6_price=5000000
document.getElementById("buy-click-multiplier6").addEventListener("click", ()=>{
    if (clicks>=click_multiplier6_price) {
        click_multiplier+=25000
        clicks-=click_multiplier6_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier6_price=Math.floor(click_multiplier6_price*1.2)
        document.getElementById("click-multiplier6-price").textContent=click_multiplier6_price
        document.getElementById("click-multiplier6-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier6-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier6-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks13_price=10000000
document.getElementById("buy-more-clicks13").addEventListener("click", ()=>{
    if (clicks>=more_clicks13_price) {
        click_increment+=1000000
        clicks-=more_clicks13_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks13_price=Math.floor(more_clicks13_price*1.2)
        document.getElementById("more-clicks13-price").textContent=more_clicks13_price
        document.getElementById("more-clicks13-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks13-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks13-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click7_price=15000000
document.getElementById("buy-auto-click7").addEventListener("click", ()=>{
    if (clicks>=auto_click7_price) {
        auto_click_increment+=1000000
        clicks-=auto_click7_price
        click_num_visuals.textContent=clicks
        auto_click7_price=Math.floor(auto_click7_price*1.2)
        document.getElementById("auto-click7-price").textContent=auto_click7_price
        document.getElementById("auto-click7-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click7-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click7-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks14_price=50000000
document.getElementById("buy-more-clicks14").addEventListener("click", ()=>{
    if (clicks>=more_clicks14_price) {
        click_increment+=5000000
        clicks-=more_clicks14_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks14_price=Math.floor(more_clicks14_price*1.2)
        document.getElementById("more-clicks14-price").textContent=more_clicks14_price
        document.getElementById("more-clicks14-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks14-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks14-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier7_price=50000000
document.getElementById("buy-click-multiplier7").addEventListener("click", ()=>{
    if (clicks>=click_multiplier7_price) {
        click_multiplier+=250000
        clicks-=click_multiplier7_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier7_price=Math.floor(click_multiplier7_price*1.2)
        document.getElementById("click-multiplier7-price").textContent=click_multiplier7_price
        document.getElementById("click-multiplier7-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier7-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier7-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks15_price=100000000
document.getElementById("buy-more-clicks15").addEventListener("click", ()=>{
    if (clicks>=more_clicks15_price) {
        click_increment+=10000000
        clicks-=more_clicks15_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks15_price=Math.floor(more_clicks15_price*1.2)
        document.getElementById("more-clicks15-price").textContent=more_clicks15_price
        document.getElementById("more-clicks15-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks15-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks15-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click8_price=150000000
document.getElementById("buy-auto-click8").addEventListener("click", ()=>{
    if (clicks>=auto_click8_price) {
        auto_click_increment+=10000000
        clicks-=auto_click8_price
        click_num_visuals.textContent=clicks
        auto_click8_price=Math.floor(auto_click8_price*1.2)
        document.getElementById("auto-click8-price").textContent=auto_click8_price
        document.getElementById("auto-click8-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click8-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click8-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks16_price=500000000
document.getElementById("buy-more-clicks16").addEventListener("click", ()=>{
    if (clicks>=more_clicks16_price) {
        click_increment+=50000000
        clicks-=more_clicks16_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks16_price=Math.floor(more_clicks16_price*1.2)
        document.getElementById("more-clicks16-price").textContent=more_clicks16_price
        document.getElementById("more-clicks16-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks16-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks16-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier8_price=500000000
document.getElementById("buy-click-multiplier8").addEventListener("click", ()=>{
    if (clicks>=click_multiplier8_price) {
        click_multiplier+=2500000
        clicks-=click_multiplier8_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier8_price=Math.floor(click_multiplier8_price*1.2)
        document.getElementById("click-multiplier8-price").textContent=click_multiplier8_price
        document.getElementById("click-multiplier8-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier8-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier8-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks17_price=1000000000
document.getElementById("buy-more-clicks17").addEventListener("click", ()=>{
    if (clicks>=more_clicks17_price) {
        click_increment+=100000000
        clicks-=more_clicks17_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks17_price=Math.floor(more_clicks17_price*1.2)
        document.getElementById("more-clicks17-price").textContent=more_clicks17_price
        document.getElementById("more-clicks17-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks17-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks17-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click9_price=1500000000
document.getElementById("buy-auto-click9").addEventListener("click", ()=>{
    if (clicks>=auto_click9_price) {
        auto_click_increment+=100000000
        clicks-=auto_click9_price
        click_num_visuals.textContent=clicks
        auto_click9_price=Math.floor(auto_click9_price*1.2)
        document.getElementById("auto-click9-price").textContent=auto_click9_price
        document.getElementById("auto-click9-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click9-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click9-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks18_price=5000000000
document.getElementById("buy-more-clicks18").addEventListener("click", ()=>{
    if (clicks>=more_clicks18_price) {
        click_increment+=500000000
        clicks-=more_clicks18_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks18_price=Math.floor(more_clicks18_price*1.2)
        document.getElementById("more-clicks18-price").textContent=more_clicks18_price
        document.getElementById("more-clicks18-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks18-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks18-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier9_price=5000000000
document.getElementById("buy-click-multiplier9").addEventListener("click", ()=>{
    if (clicks>=click_multiplier9_price) {
        click_multiplier+=25000000
        clicks-=click_multiplier9_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier9_price=Math.floor(click_multiplier9_price*1.2)
        document.getElementById("click-multiplier9-price").textContent=click_multiplier9_price
        document.getElementById("click-multiplier9-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier9-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier9-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks19_price=10000000000
document.getElementById("buy-more-clicks19").addEventListener("click", ()=>{
    if (clicks>=more_clicks19_price) {
        click_increment+=1000000000
        clicks-=more_clicks19_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks19_price=Math.floor(more_clicks19_price*1.2)
        document.getElementById("more-clicks19-price").textContent=more_clicks19_price
        document.getElementById("more-clicks19-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks19-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks19-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// Auto Click
var auto_click10_price=15000000000
document.getElementById("buy-auto-click10").addEventListener("click", ()=>{
    if (clicks>=auto_click10_price) {
        auto_click_increment+=1000000000
        clicks-=auto_click10_price
        click_num_visuals.textContent=clicks
        auto_click10_price=Math.floor(auto_click10_price*1.2)
        document.getElementById("auto-click10-price").textContent=auto_click10_price
        document.getElementById("auto-click10-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("auto-click10-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("auto-click10-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// More Clicks
var more_clicks20_price=50000000000
document.getElementById("buy-more-clicks20").addEventListener("click", ()=>{
    if (clicks>=more_clicks20_price) {
        click_increment+=5000000000
        clicks-=more_clicks20_price
        click_num_visuals.textContent=clicks
        click_increment_visuals.textContent=click_increment
        more_clicks20_price=Math.floor(more_clicks20_price*1.2)
        document.getElementById("more-clicks20-price").textContent=more_clicks20_price
        document.getElementById("more-clicks20-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("more-clicks20-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("more-clicks20-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})

// click multi
var click_multiplier10_price=50000000000
document.getElementById("buy-click-multiplier10").addEventListener("click", ()=>{
    if (clicks>=click_multiplier10_price) {
        click_multiplier+=250000000
        clicks-=click_multiplier10_price
        click_num_visuals.textContent=clicks
        document.getElementById("click-multiplier").textContent=click_multiplier
        click_multiplier10_price=Math.floor(click_multiplier10_price*1.2)
        document.getElementById("click-multiplier10-price").textContent=click_multiplier10_price
        document.getElementById("click-multiplier10-not-enough").classList.remove("not-enough-clicks")
    } else {
        document.getElementById("click-multiplier10-not-enough").classList.add("not-enough-clicks")
        setTimeout(()=>{document.getElementById("click-multiplier10-not-enough").classList.remove("not-enough-clicks")}, 3000)
    }
})
