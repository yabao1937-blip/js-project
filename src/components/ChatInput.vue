<script setup>
import { ref, watch} from 'vue'

const props = defineProps({
    loading:{
        type:Boolean,
        default:false
    }
})

const emit = defineEmits(['send'])

const inputText = ref('')

function handleSend(){
    const text = inputText.value.trim()
    if(!text || props.loading) return

    emit('send',text)
    inputText.value = ''
}
</script>

<template>
    <div class="input-area">
        <input v-model="inputText" @keydown.enter="handleSend" 
        class="input" type="text" placeholder="请输入问题"/>
        <button class="send-btn" @click="handleSend" :disabled="loading">
            {{ loading ? '发送中...' : '发送' }}
        </button>
    </div>
</template>

<style scoped>
.input-area{
    display: flex;
    gap: 12px;
}
.input{
    flex:1;
    height: 44px;
    border:1px solid #d1d5db;
    border-radius: 10px;
    padding: 0 12px;
}
.send-btn{
    width: 100px;
    border: none;
    background: #4f46e5;
    color: white;
    border-radius: 10px;
}
</style>