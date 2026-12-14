export const baseURL = "https://api.ilark.io"
// export const baseURL = "http://localhost:6200"

//设置agent type
export const agentTypes = "agent-types"  
export const skillTypes = "skill-types"  

//设置图像模型
export const imageType = "image-types"

//实时积分余额
export const Balance = ref(0)

const option = {
  method: "POST",
  headers: { 'Content-Type': 'application/json' },
  baseURL 
}
const getOption = {
  method: "GET",
  headers: { 'Content-Type': 'application/json' },
  baseURL 
}

export const postHttp = async (url, body, token) => {
  option.headers.Authorization = 'Bearer ' + token
  let obj = {
      ...option,
      body
  }
  return await useFetch(url, obj)
}


export const getHttp = async (url, token) => {
  getOption.headers.Authorization = 'Bearer ' + token
  return await useFetch(url, getOption)
}


export const fetchUrlGet = async (url, token) =>{
  let dataObj = {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
  }}
  return await fetch(url, dataObj) 
}

export const fetchUrlPost = async (url, token, body) => {
  let dataObj = {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
      },
      body: body
  }
  return await fetch(url, dataObj)
}
  


