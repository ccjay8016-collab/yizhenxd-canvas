const {app,BrowserWindow,shell,Menu}=require('electron');
let win;
function create(){
  win=new BrowserWindow({width:1440,height:900,minWidth:900,minHeight:600,
    title:'一帧欣动 · 无限画布',backgroundColor:'#18191C',
    icon:__dirname+'/icon.png',
    webPreferences:{nodeIntegration:false,contextIsolation:true}});
  Menu.setApplicationMenu(null);
  win.loadURL('https://www.yizhenxd.cn/studio.html');
  win.webContents.setWindowOpenHandler(({url})=>{
    if(url.startsWith('https://www.yizhenxd.cn')){win.loadURL(url);return{action:'deny'}}
    shell.openExternal(url);return{action:'deny'}});
}
app.whenReady().then(create);
app.on('window-all-closed',()=>app.quit());
