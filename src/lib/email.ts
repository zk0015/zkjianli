export const emailCopiedEvent = 'resume:copied'

export type CopyKind = 'email' | 'wechat'

export interface CopyToastDetail {
  kind: CopyKind
  value: string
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
    textarea.style.top = '-9999px'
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

async function announceCopied(kind: CopyKind, value: string): Promise<void> {
  const copied = await copyToClipboard(value)
  window.dispatchEvent(
    new CustomEvent<CopyToastDetail>(emailCopiedEvent, {
      detail: { kind, value, copied },
    }),
  )
}

/**
 * 邮件入口的统一点击行为：保留 mailto 链接的默认动作（设备配置了邮件应用时会自动调起），
 * 同时复制邮箱地址并广播结果，由 EmailToast 给出可见反馈。
 */
export function announceEmailCopied(email: string): Promise<void> {
  return announceCopied('email', email)
}

/** 复制微信号并广播结果，由 EmailToast 给出可见反馈 */
export function announceWechatCopied(wechat: string): Promise<void> {
  return announceCopied('wechat', wechat)
}
