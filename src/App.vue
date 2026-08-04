<script setup>
import { ref, watch } from 'vue'

import MessageList from './components/MessageList.vue'
import ChatInput from './components/ChatInput.vue'

import {sendChatMessage} from './api/fetch'
import {toStorage} from './api/saveToStorage'
import {sendBotReply} from './api/retry'


const loading = ref(false)
const { data:messages,clear:clearMessages} = toStorage('messages',[])


async function messageRetry(message) {
  if (!message?.retryText || loading.value) return

  message.content ='思考中...'
  message.status = 'loading'

  loading.value =true

  try{
    await sendBotReply(message)
  }finally{
    loading.value =false
  }
  
}

async function handleSend(text) {
  if(!text || loading.value) return

  //把用户消息放入列表
  messages.value.push({
    id:String(Date.now()) + Math.random().toString(16).slice(2),
    role:'user',
    content:text,
    type:'text',
    status: 'success',
    createdAt:new Date().toISOString()
  })

  //"加载中"
  const loadingMessage = {
    id:String(Date.now()) + Math.random().toString(16).slice(2),
    role:'bot',
    content:'思考中...',
    type:'text',
    status:'loading',
    createdAt:new Date().toISOString(),
    retryText:''
  }
  messages.value.push(loadingMessage)

  loading.value =true

  try{
    const replyText = await sendChatMessage(text)
    console.log("replyText:",replyText)
    //把"思考中替换为 回答
    const index = messages.value.findIndex(m => m.id === loadingMessage.id)
    if(index !== -1) {
      messages.value[index].content = replyText
      messages.value[index].status = 'success'
    }
  }catch(error){
    console.error(error)

    const index = messages.value.findIndex(m => m.id === loadingMessage.id)
    if(index !== -1){
      messages.value[index].content = '请求失败,请稍后重试'
      messages.value[index].status = 'failed'
      messages.value[index].retryText=text
    }
  }finally{
    loading.value = false
  }
}
</script>

<template>
  <div class="page">
    <div class="chat-card">
      <div class="header">
        <h2 class="tilte">Orca Chat</h2>
        <button class="clear-btn" @click="clearMessages">🗑️清空记录</button>
      </div>
      <MessageList :messages="messages" :loading="loading" @retry ="messageRetry"/>
      <ChatInput :loading="loading" @send="handleSend" />
    </div>
  </div>
</template>

<style scoped>
.page{
  min-height: 100vh;
  background: #f5f7fb;
  display: flex;
  justify-content: center;
  align-items: center;
}
.chat-card{
  width: 700px;
  height: 800px;
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
}
.header{
  display: flex;
  flex-direction: column;
}
.clear-btn{
  width: 100px;
  margin-left: auto;
}
.title{
  text-align: center;
}
</style>
