export const baseUrlPy = "https://test.ilark.io"  // agent api
// export const baseUrlPy = "http://localhost:7982" 

const optionPy = {
  method: "POST",
  headers: { 'Content-Type': 'application/json' },
  baseURL: baseUrlPy
}

const getOptionPy = {
  method: "GET",
  headers: { 'Content-Type': 'application/json' },
  baseURL: baseUrlPy
}

export const postHttpPy = async (url, body, token) => {
  optionPy.headers.Authorization = 'Bearer ' + token
  let obj = {
      ...optionPy,
      body
  }
  return await useFetch(url, obj)
}

//查询余额
export const getHttpPy = async (url, token) => {
  getOptionPy.headers.Authorization = 'Bearer ' + token
  return await useFetch(url, getOptionPy)
}
