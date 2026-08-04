<script setup>
import {ref,watch,nextTick} from 'vue'
import MessageItem from './MessageItem.vue';

const props =defineProps({
    messages:{
        type:Array,
        default:() => []
    }
})

const chatContainer = ref(null)

function scrollToBottom(){
    nextTick(()=>{
        if(chatContainer.value){
            chatContainer.value.scrollTo({
                top:chatContainer.value.scrollHeight,
                behavior:'smooth'
            })
        }
    })
}

watch(
    () => props.messages.length,
    () =>{
          scrollToBottom()
    }
)

</script>

<template>
    <div ref="chatContainer" class="message-list">
        <div v-if="messages.length === 0" class="empty">暂无消息</div>

        <MessageItem v-for="msg in messages" :key="msg.id" :message="msg"/>
    </div>
</template>

<style scoped>
.message-list{
    flex:1;
    overflow-y: auto;
    padding: 12px;
    background: #f8fafc;
    border-radius: 12px;
}
.empty{
    text-align: center;
    color: #999;
    margin-top: 20px;
}
</style>

