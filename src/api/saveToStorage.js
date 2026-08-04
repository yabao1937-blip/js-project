import {ref,watch} from 'vue'

export function toStorage(key,defaultValue){
    const getStorageValue = () =>{
        const saved = localStorage.getItem(key)
        if (saved){
            try{
                return JSON.parse(saved)
            }catch(e){
                console.error(`读取 ${key} 失败：`,e)
                return defaultValue
            }
        }
        return defaultValue
    }

    const data =ref(getStorageValue())

    watch(
        data,
        (newValue) =>{
            localStorage.setItem(key,JSON.stringify(newValue))
        },
        {deep:true}
    )

    const clear = () =>{
        data.value = defaultValue
        localStorage.removeItem(key)
    }

    return {data,clear}
}