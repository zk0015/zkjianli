export const emailCopiedEvent = 'resume:email-copied'

export interface EmailCopiedDetail {
  email: string
  copied: boolean
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // 部分内置浏览器或旧环境没有 Clipboard API 或会拒绝写入，下面用传统方式再试一次
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '0'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    textarea.setSelectionRange(0, text.length)
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

/**
 * 邮件入口的统一点击行为：保留 mailto 链接的默认动作（设备配置了邮件应用时会自动调起），
 * 同时复制邮箱地址并广播结果，由 EmailToast 给出可见反馈。
 * 这样在未配置邮件应用、或内置浏览器拦截 mailto 的情况下，用户也能直接粘贴邮箱地址发送。
 */
export async function announceEmailCopied(email: string): Promise<void> {
  const copied = await copyToClipboard(email)
  window.dispatchEvent(
    new CustomEvent<EmailCopiedDetail>(emailCopiedEvent, {
      detail: { email, copied },
    }),
  )
}
