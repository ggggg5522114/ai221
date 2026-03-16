function analyze(){

let title=document.getElementById("title").value
let text=document.getElementById("text").value

if(text==""){
alert("اكتب النص العلمي")
return
}

let analysis="هذا النص يحتوي على معلومات علمية تحتاج إلى تحليل وفهم الفكرة الأساسية."

let explanation="بشكل مبسط: النص يشرح مفهوم علمي يمكن فهمه بتقسيمه إلى تعريف الفكرة وكيف تعمل."

let entry={
title:title,
text:text,
analysis:analysis,
explanation:explanation
}

save(entry)

show(entry)

}

function save(entry){

let data=JSON.parse(localStorage.getItem("data")||"[]")

data.push(entry)

localStorage.setItem("data",JSON.stringify(data))

}

function show(entry){

let result=document.getElementById("result")

result.innerHTML=`

<h3>${entry.title}</h3>

<p><b>التحليل</b></p>
<p>${entry.analysis}</p>

<p><b>الشرح المبسط</b></p>
<p>${entry.explanation}</p>

`

loadHistory()

}

function loadHistory(){

let history=document.getElementById("history")

let data=JSON.parse(localStorage.getItem("data")||"[]")

history.innerHTML=""

data.forEach(e=>{

history.innerHTML+=`

<div class="entry">

<h3>${e.title}</h3>

<p>${e.text}</p>

</div>

`

})

}

loadHistory()
