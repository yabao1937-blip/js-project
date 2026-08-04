export async function sendChatMessage(text) {
    const requestBody ={
      jsonrpc: '2.0',
      id:String(Date.now()),
      method:'SendMessage',
      params:{
        message:{
          messageId:"msg-" + Date.now(),
          role: 1,
          parts:[
                 {text}
          ]
        }
      }
    }
    const response = await fetch('http://127.0.0.1:9999/',{
      method:'POST',
      headers:{
        'Content-Type':'application/json;charset=utf-8',
        'A2A-Version':'1.0'
      },
      body:JSON.stringify(requestBody)
    })

    const data = await response.json()
    console.log('后端返回: ',data)

    const parts = data?.result?.message?.parts || []
    const replyText = parts.map(p => p.text || '').join('')  || '未收到回复'
    return replyText
}