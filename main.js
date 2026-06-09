const { app, BrowserWindow } = require('electron')

let win

function createWindow(){

win = new BrowserWindow({

width:600,
height:300,

resizable:false,
alwaysOnTop:true,

webPreferences:{
nodeIntegration:true,
contextIsolation:false
}

})

win.loadFile("time.html")

// 任务栏显示倒计时
setInterval(async ()=>{

if(!win) return

try{

let time = await win.webContents.executeJavaScript(`

(()=>{
let h=document.getElementById("d0").innerText + document.getElementById("d1").innerText
let m=document.getElementById("d2").innerText + document.getElementById("d3").innerText
let s=document.getElementById("d4").innerText + document.getElementById("d5").innerText
return h+":"+m+":"+s
})()

`)

win.setTitle("⏱ "+time)

}catch(e){}

},1000)

}

app.whenReady().then(createWindow)