export const sleep = async() => {
  return new Promise(resolve => {
      // console.log(1, "start")
      setTimeout(resolve, 500)  //0.5秒
      // console.log(2, "end")
  })
}

export const generateUniqueId = () => {
    const timestamp = Date.now()
    const randomNumber = Math.random()
    const hexadecimalString = randomNumber.toString(16)
    return `id-${timestamp}-${hexadecimalString}`
}

export const formatData = (value, digit = 2) => {
  const str =
      digit != null && digit >= 0
          ? Number(value)
              .toFixed(digit)
              .toString()
          : value.toString()
  let integer = str
  let fraction = ''
  if (str.includes('.')) {
    integer = str.split('.')[0]
    fraction = '.' + str.split('.')[1]
  }
  return integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + fraction
}

export const TimesToLocal = (date) => {
  let date1 = new Date(date)
  return date1.toLocaleDateString().replace(/\//g, "-") + " " + date1.toLocaleTimeString()
}

/**
 * 从 invoke 返回的状态对象中提取最后一条助手消息文本
 * @param {Record<string, any>} result
 * @returns {string}
 */
export const extractFinalText = (result) => {
  const messages = result || []
  if (messages.length === 0) {
    return ""
  }
  // console.log(6596, "extract text:", messages)

  const lastMsg = messages[messages.length - 1]
  let content = lastMsg.text ?? ""
  // console.log(666, "extract text:", content)


  if (typeof content === "string") {
    return content
  }

  if (Array.isArray(content)) {
    const parts = []
    for (const block of content) {
      if (typeof block === "string") {
        parts.push(block)
      } else if (typeof block === "object" && block !== null && block.type === "text") {
        parts.push(block.text ?? "")
      }
    }
    return parts.join("")
  }

  return String(content)
}
