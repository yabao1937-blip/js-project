<script setup>
const props = defineProps({
    message:{
        type:Object,
        required:true
    },
    loading:{
        type:Boolean,
        default:false
    }
})

const emit = defineEmits(['retry'])

function RetryMessage(){
    emit('retry',props.message)
}
</script>

<template>
    <div class="message-item" :class="message.role">
        <div class="bubble">
            <div class = "content">
                {{ message.content }}
            </div>
            <button v-if="message.role === 'bot' 
            "class ="retry" @click="RetryMessage" :disabled="loading">重试</button>
        </div>
    </div>
</template>

<style scoped>
.message-item{
    display: flex;
    margin-bottom: 12px;
}
.message-item.user{
    justify-content: flex-end;
}
.message-item.bot{
    justify-content: flex-start;
}
.bubble{
    display: flex;
    flex-direction: column;
    max-width: 70%;
    padding: 10px 14px;
    border-radius: 12px;
}
.retry{
    width: 50px;
    border: none;
    opacity: 0;
    transition: opacity 0.2s ease;
}
.bubble:hover .retry{
    opacity: 1;
}
.message-item.uese .bubble{
    background: #4f46e5;
    color: #fff;
}
.message-item.bot .bubble{
    background: #e5e7eb;
    color: #111827;
}
</style>