const { contextBridge } = require('electron')

contextBridge.exposeInMainWorld('acyrx', {
  platform: process.platform,
})
