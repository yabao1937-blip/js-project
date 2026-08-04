import { sendChatMessage } from './fetch'

export async function sendBotReply(targetMessage) {
  try {
    const replyText = await sendChatMessage(targetMessage.retryText)

    targetMessage.content = replyText
    targetMessage.status = 'success'
    targetMessage.type = 'text'
    targetMessage.retryText = ''
  } catch (error) {
    console.error(error)

    targetMessage.content = '请求失败，请点击重试'
    targetMessage.status = 'failed'
    targetMessage.type = 'text'
    targetMessage.retryText = text
  }
}
